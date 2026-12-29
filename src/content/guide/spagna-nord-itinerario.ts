import type { Guida } from './types'

/**
 * Guida PDF «Spagna del Nord in 8 giorni». Il racconto viene da
 * src/content/viaggi/65-spagna-nord-itinerario.md: viaggio fatto da Rick con
 * amici, in auto; il markdown non ha ancora aneddoti personali, quindi la prima
 * persona resta solo per i fatti del percorso che il testo già racconta.
 *
 * Ingresso, consolati e numeri verificati il 2/12/2026 su Viaggiare Sicuri
 * (scheda Spagna) e sulla rete consolare del Consolato Generale di Madrid.
 * Prezzi e orari dalle schede del sito (src/content/destinazioni/spagna.ts,
 * novembre 2026), con il Guggenheim ricontrollato sul sito ufficiale.
 * La guida Andalusia (andalusia-itinerario.ts) non esporta sezioni di Paese:
 * documenti, emergenze e frasario sono scritti qui per il nord.
 *
 * Distanze e tempi: OSRM su dati OpenStreetMap, traffico libero.
 * Coordinate: OpenStreetMap e schede del sito.
 */

export const guidaSpagnaNordItinerario: Guida = {
  slug: 'spagna-nord-itinerario',
  tripSlug: 'spagna-nord-itinerario',
  paese: 'Spagna',
  titolo: 'Spagna del Nord',
  sottotitolo: 'Otto giorni in auto lungo la costa atlantica: San Sebastián, Bilbao, Santillana e Santander, la Costa Verde delle Asturie e Santiago de Compostela. Strade, biglietti e numeri utili.',
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    "Una Spagna verde, fresca e piovosa: i Paesi Baschi, la Cantabria, le Asturie e la Galizia, dove finiscono i Cammini di Santiago. Il viaggio l'abbiamo fatto in auto, con amici, a fine settembre 2022, da Bilbao a Santiago, circa 750 km di costa, seguendo più o meno il Camino del Norte, la variante costiera del Cammino.",
    "Il filo è la costa e il cibo: i pintxos di San Sebastián e Bilbao, la sidra delle Asturie, il pulpo á feira in Galizia. Qui ci sono le tratte con chilometri e tempi, gli indirizzi, gli orari e i biglietti dei posti, le regole per l'auto e i numeri da tenere in tasca.",
    "Le informazioni sono state ricontrollate a dicembre 2026. Si atterra a Bilbao e si riparte da Santiago: il noleggio di sola andata va preventivato con il supplemento.",
  ],
  cosaInPiu: [
    'Una scheda per ogni giorno con tratte, chilometri, tempi e coordinate GPS',
    'Bus dall\'aeroporto di Bilbao, noleggio di sola andata, autostrade a pedaggio e gilet',
    'Guggenheim 15 €, chiuso quasi tutti i lunedì; Altamira chiusa il lunedì',
    'Playa de las Catedrales: bassa marea e prenotazione gratuita in alta stagione',
    'Consolato Generale di Madrid e consolati onorari di Bilbao e Oviedo, ospedali lungo il giro',
    'Budget, valigia, frasario spagnolo con le parole basche e galiziane dei cartelli',
  ],
  tappe: [
    { nome: 'Aeroporto di Bilbao (BIO)', gps: [43.3011, -2.9106], giorno: 'G1', etichetta: 'sopra' },
    { nome: 'San Sebastián', gps: [43.32333, -1.985], giorno: 'G1-2', etichetta: 'destra' },
    { nome: 'Zumaia', gps: [43.299, -2.259], giorno: 'G3', etichetta: 'sotto' },
    { nome: 'Bilbao', gps: [43.25722, -2.9237], giorno: 'G3-4', etichetta: 'sotto' },
    { nome: 'Santillana del Mar', gps: [43.3897, -4.1063], giorno: 'G5', etichetta: 'sotto' },
    { nome: 'Santander', gps: [43.4623, -3.81], giorno: 'G5', etichetta: 'sopra' },
    { nome: 'Llanes', gps: [43.42, -4.755], giorno: 'G6', etichetta: 'sotto' },
    { nome: 'Gijón', gps: [43.5462, -5.663], giorno: 'G6', etichetta: 'sopra' },
    { nome: 'Cudillero', gps: [43.563, -6.146], giorno: 'G7', etichetta: 'sopra' },
    { nome: 'Playa de las Catedrales', gps: [43.553, -7.157], giorno: 'G7', etichetta: 'sopra' },
    { nome: 'Santiago de Compostela', gps: [42.88056, -8.54444], giorno: 'G7-8', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'San Sebastián: Parte Vieja, Concha e Igueldo',
      paginaSito: '/destinazioni/spagna/san-sebastian',
      racconto:
        "Siamo atterrati a Bilbao e in poco più di un'ora siamo arrivati a San Sebastián. Il primo pomeriggio la Parte Vieja, tra il porto, il fiume Urumea e il Monte Urgull: la Basilica di Santa María, la Plaza de la Constitución con i balconi numerati delle vecchie corride, e chi ha gambe sale sull'Urgull. La sera il primo giro di pintxos: un bar, una specialità, un bicchiere, poi si cambia. Il secondo giorno la Concha a piedi fino a Ondarreta con la luce bassa, la funicolare dell'Igueldo e il Peine del Viento di Chillida. Il pomeriggio libero, oppure Getaria e Zarautz per il pesce alla brace e il txakoli.",
      tratte: [
        { da: 'Aeroporto di Bilbao (BIO)', a: 'San Sebastián', km: 100, minuti: 75, mezzo: 'bus diretto o auto', nelMioViaggio: 'circa 1 ora e 20' },
        { da: 'San Sebastián', a: 'Getaria', km: 25, minuti: 25, nelMioViaggio: 'circa mezz\'ora, anche in bus' },
      ],
      luoghi: [
        { nome: 'Parte Vieja e Plaza de la Constitución', indirizzo: 'Parte Vieja, Donostia-San Sebastián', biglietto: 'Gratuito; pintxos da circa 2-4 € l\'uno', gps: [43.32361, -1.98489], nota: 'I bar si riempiono tra le 20 e le 22. Si chiede il pintxo caldo della casa, che si ordina al momento.', fonti: ['osm'] },
        { nome: 'Monte Urgull', indirizzo: 'Salita dal porto o dalla Parte Vieja', biglietto: 'Gratuito', gps: [43.32472, -1.98889], nota: 'Salita di 20-30 minuti fino al Sacro Cuore.', fonti: ['osm'] },
        { nome: 'Museo San Telmo', indirizzo: 'Plaza Zuloaga 1, Donostia', orari: 'Mar-dom 10-19 da novembre a marzo, 10-20 da aprile a ottobre; chiuso il lunedì, 1 e 20 gennaio, 25 dicembre', biglietto: '10 €, ridotto 4 €; gratuito il martedì', web: 'santelmomuseoa.eus', gps: [43.32477, -1.9853], nota: 'Il rifugio per i giorni di pioggia.', fonti: ['santelmo', 'osm'] },
        { nome: 'Funicolare e Monte Igueldo', indirizzo: 'Plaza del Funicular 4, Donostia', orari: 'Calendario giorno per giorno sul sito; orari ridotti fuori stagione', biglietto: 'Andata e ritorno 5,50 €, sola andata 4 €', web: 'monteigueldo.es', gps: [43.3207, -2.0093], fonti: ['igueldo', 'osm'] },
        { nome: 'Peine del Viento', indirizzo: 'In fondo alla spiaggia di Ondarreta', biglietto: 'Gratuito', gps: [43.32177, -2.00567], nota: 'Con il mare mosso l\'acqua esce dai fori del pavimento: si sta lontano dalla piattaforma bassa.', fonti: ['osm'] },
        { nome: 'Playa de la Concha', indirizzo: 'Paseo de la Concha', biglietto: 'Gratuito', gps: [43.3177, -1.98637], nota: 'Con l\'alta marea la spiaggia si riduce a una striscia: gli orari delle maree sono esposti in città.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: "San Sebastián, due notti: la Parte Vieja è nel mezzo dei bar ma rumorosa la sera, Gros è più tranquillo. L'auto in garage: in città parcheggiare costa.",
      nota: 'Il pintxo si prende con le mani, si mangia in piedi al banco e si paga alla fine dicendo all\'oste cosa si è preso. Uno o due pezzi per bar: caricare il piatto come a un buffet non si usa.',
      costiNoti: ['Bus aeroporto di Bilbao-San Sebastián circa 14-17 €', 'Funicolare dell\'Igueldo 5,50 € andata e ritorno', 'Giro di 4-5 pintxos con altrettanti bicchieri circa 25-35 €'],
    },
    {
      numero: 3,
      titolo: 'Dalla costa basca a Bilbao: Zumaia e il Casco Viejo',
      paginaSito: '/destinazioni/spagna/bilbao',
      racconto:
        "In autostrada sono poco più di un'ora e un quarto. Chi ha tempo segue la costa fino a Zumaia, dove la spiaggia di Itzurun è chiusa dalle scogliere a strati del flysch: la deviazione allunga di un paio d'ore. A Bilbao il pomeriggio l'abbiamo passato nel Casco Viejo, le Siete Calles medievali con la Cattedrale di Santiago, il Mercado de la Ribera sul fiume e la sera la Plaza Nueva, la piazza porticata piena di bar.",
      tratte: [
        { da: 'San Sebastián', a: 'Zumaia', km: 35, minuti: 34 },
        { da: 'Zumaia', a: 'Bilbao, Casco Viejo', km: 75, minuti: 59 },
        { da: 'San Sebastián', a: 'Bilbao (solo autostrada)', km: 99, minuti: 76, nelMioViaggio: 'circa 1 ora e 20 in autostrada a pedaggio' },
      ],
      luoghi: [
        { nome: 'Spiaggia di Itzurun e flysch', indirizzo: 'Zumaia, Gipuzkoa', biglietto: 'Gratuito', gps: [43.299, -2.259], nota: 'Le lastre di roccia si vedono meglio con la bassa marea.', fonti: ['osm'] },
        { nome: 'Mercado de la Ribera', indirizzo: 'Erribera Kalea, Casco Viejo, Bilbao', orari: 'Banchi chiusi la domenica', biglietto: 'Ingresso libero', gps: [43.25552, -2.92299], nota: 'Pesce al piano terra e una zona di pintxos.', fonti: ['osm'] },
        { nome: 'Plaza Nueva', indirizzo: 'Casco Viejo, Bilbao', biglietto: 'Gratuito', gps: [43.25901, -2.92497], nota: 'La domenica mattina sotto i portici c\'è il mercatino di francobolli e monete.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Bilbao, due notti, nel Casco Viejo o nell\'Ensanche. Nel Casco Viejo l\'auto va in un parcheggio custodito.',
    },
    {
      numero: 4,
      titolo: 'Bilbao: il Guggenheim, l\'Ensanche e il Puente de Vizcaya',
      paginaSito: '/destinazioni/spagna/bilbao',
      racconto:
        "La mattina il Guggenheim di Frank Gehry sul Nervión: prima il giro esterno con Puppy, il cane di fiori di Jeff Koons, e Maman, il ragno di Louise Bourgeois; dentro le sculture d'acciaio di Richard Serra e le mostre, due o tre ore. Il pomeriggio l'Ensanche, la Bilbao dell'Ottocento con la Gran Vía e Plaza Moyúa, e l'Azkuna Zentroa, l'ex magazzino del vino con le colonne tutte diverse. In metro si arriva a Portugalete per il Puente de Vizcaya, il ponte trasbordatore del 1893, patrimonio UNESCO.",
      tratte: [{ da: 'Bilbao, centro', a: 'Puente de Vizcaya (Portugalete)', km: 14, minuti: 22, mezzo: 'metro linea 2 o auto', nelMioViaggio: 'circa 20 minuti di metro' }],
      luoghi: [
        { nome: 'Museo Guggenheim Bilbao', indirizzo: 'Abandoibarra Etorbidea 2, Bilbao', orari: 'Mar-dom 10-19. Chiuso il lunedì tranne alcune date (lunedì dal 15 giugno al 7 settembre, 7 e 28 dicembre); chiuso il 25 dicembre e il 1° gennaio', biglietto: '15 € adulti, 7,50 € studenti 18-26 anni e over 65, gratis sotto i 18 anni. Combinato con il Museo de Bellas Artes 20 €', web: 'guggenheim-bilbao.eus', gps: [43.26883, -2.934], nota: 'L\'esterno e la passeggiata sulla ría sono liberi.', fonti: ['guggenheim', 'osm'] },
        { nome: 'Azkuna Zentroa (Alhóndiga)', indirizzo: 'Plaza Arriquíbar 4, Bilbao', biglietto: 'Atrio libero', gps: [43.25969, -2.93712], fonti: ['osm'] },
        { nome: 'Puente de Vizcaya', indirizzo: 'Portugalete e Getxo, sulle due rive', orari: 'Navicella con corse continue; passerella 10-20 da Pasqua a ottobre, 10-14 e 16-19 da novembre a Pasqua', biglietto: 'Navicella 0,60 €; passerella 11 € andata e ritorno', web: 'puente-colgante.com', gps: [43.32306, -3.0169], nota: 'A fine 2026 l\'ascensore della passerella funzionava con orario ridotto per un guasto: controllare sul sito.', fonti: ['puente', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Seconda notte a Bilbao.',
      nota: 'Il Guggenheim chiude quasi tutti i lunedì: se il quarto giorno cade di lunedì, si scambia con il pomeriggio del terzo. La metro di Bilbao è il modo più semplice per muoversi.',
      costiNoti: ['Guggenheim 15 €', 'Puente de Vizcaya: navicella 0,60 €, passerella 11 €'],
    },
    {
      numero: 5,
      titolo: 'Cantabria: Santillana del Mar, Altamira e Santander',
      racconto:
        "Prima Santillana del Mar, la mattina, quando le due strade lastricate sono ancora tranquille: in fondo la Collegiata di Santa Juliana, romanica, con il chiostro dai capitelli scolpiti. A due chilometri il museo di Altamira: la grotta originale è chiusa per tutela, si visita la Neocueva, la replica del soffitto dei bisonti fatta con le tecniche del Paleolitico. Il pomeriggio Santander: la penisola della Magdalena con il palazzo d'estate dei re, le spiagge del Sardinero e il Centro Botín di Renzo Piano sul porto.",
      tratte: [
        { da: 'Bilbao', a: 'Santillana del Mar', km: 124, minuti: 95, nelMioViaggio: 'Bilbao-Santander circa 1 ora e 30-2 ore' },
        { da: 'Santillana del Mar', a: 'Santander', km: 31, minuti: 29 },
      ],
      luoghi: [
        { nome: 'Museo di Altamira e Neocueva', indirizzo: 'Avenida Marcelino Sanz de Sautuola s/n, 39330 Santillana del Mar', orari: 'Chiuso il lunedì. Da maggio a ottobre mar-sab 9:30-20, da novembre ad aprile mar-sab 9:30-18; domenica e festivi 9:30-15', biglietto: '3 €, ridotto 1,50 €; gratuito per alcune categorie e in alcune date', web: 'cultura.gob.es/mnaltamira', gps: [43.3778, -4.1197], nota: 'I posti nella Neocueva sono limitati: si prenota online.', fonti: ['altamira', 'osm'] },
        { nome: 'Collegiata di Santa Juliana', indirizzo: 'Plaza de Abad Francisco Navarro, Santillana del Mar', gps: [43.3913, -4.1076], nota: 'Il paese è chiuso alle auto: parcheggio all\'ingresso.', fonti: ['osm'] },
        { nome: 'Penisola della Magdalena', indirizzo: 'Avenida de la Reina Victoria, Santander', biglietto: 'Parco gratuito', gps: [43.4685, -3.7665], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Santander, vicino al Sardinero o in centro.',
      nota: 'Se il quinto giorno cade di lunedì Altamira è chiusa: si vede prima Santander e si lascia il museo al mattino dopo.',
      costiNoti: ['Museo di Altamira 3 €'],
    },
    {
      numero: 6,
      titolo: 'Dalla Cantabria alla Costa Verde: Comillas, Llanes e Gijón',
      racconto:
        "Abbiamo proseguito lungo la costa della Cantabria verso le Asturie, sull'autostrada del Cantabrico con le uscite verso il mare: Comillas con il Capricho di Gaudí e San Vicente de la Barquera, ancora in Cantabria, sono soste brevi. Passato il confine, la Costa Verde asturiana comincia a Llanes: il Paseo de San Pedro, il sentiero erboso sulla scogliera, e al porto i Cubos de la Memoria, i blocchi del frangiflutti dipinti da Agustín Ibarrola. Poi Gijón: il quartiere di pescatori di Cimadevilla sul promontorio, l'Elogio del Horizonte di Chillida in cima e la spiaggia di San Lorenzo. La sera la sidra, versata dall'alto dal cameriere, si beve subito.",
      tratte: [
        { da: 'Santander', a: 'Comillas', km: 54, minuti: 43 },
        { da: 'Comillas', a: 'San Vicente de la Barquera', km: 11, minuti: 13 },
        { da: 'San Vicente de la Barquera', a: 'Llanes', km: 35, minuti: 28, nelMioViaggio: 'Santander-Llanes circa 1 ora e 15-1 ora e 30' },
        { da: 'Llanes', a: 'Gijón', km: 90, minuti: 68, nelMioViaggio: 'circa 1 ora e 15' },
      ],
      luoghi: [
        { nome: 'Cubos de la Memoria e Paseo de San Pedro', indirizzo: 'Porto di Llanes', biglietto: 'Gratuito', gps: [43.4205, -4.7509], fonti: ['osm'] },
        { nome: 'Cimadevilla ed Elogio del Horizonte', indirizzo: 'Cerro de Santa Catalina, Gijón', biglietto: 'Gratuito', gps: [43.5462, -5.663], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Gijón, in centro o vicino a San Lorenzo (oppure Llanes, più piccolo).',
      nota: 'Deviazione possibile ai Picos de Europa: la strada per i laghi di Covadonga nei periodi di punta è chiusa alle auto private e si sale con la navetta.',
    },
    {
      numero: 7,
      titolo: 'Dalle Asturie alla Galizia: Cudillero, Playa de las Catedrales e Santiago',
      paginaSito: '/destinazioni/spagna/santiago-compostela-camino-del-norte',
      racconto:
        "Il trasferimento più lungo, da spezzare. Cudillero, con le case colorate a gradoni sul porto, è una sosta di un'ora. Poco dopo il confine galiziano la Playa de las Catedrales, con gli archi di roccia che si vedono solo con la bassa marea. Chi vuole camminare un tratto del Camino del Norte può farlo qui: un giorno a piedi è un assaggio, la Compostela chiede gli ultimi 100 km. Si arriva a Santiago in serata, e il primo giro è nel centro illuminato fino alla piazza della Cattedrale.",
      tratte: [
        { da: 'Gijón', a: 'Cudillero', km: 56, minuti: 42 },
        { da: 'Cudillero', a: 'Playa de las Catedrales', km: 91, minuti: 63 },
        { da: 'Playa de las Catedrales', a: 'Santiago de Compostela', km: 185, minuti: 133, nelMioViaggio: 'tutto il trasferimento circa 4-5 ore con le soste' },
      ],
      luoghi: [
        { nome: 'Cudillero', indirizzo: 'Asturie, costa occidentale', gps: [43.563, -6.146], nota: 'Si parcheggia in alto, all\'ingresso del paese: le vie verso il porto sono strette.', fonti: ['osm'] },
        { nome: 'Playa de las Catedrales (As Catedrais)', indirizzo: 'Ribadeo, Lugo', biglietto: 'Gratuito; prenotazione gratuita obbligatoria nella Settimana Santa e da luglio a settembre', gps: [43.553, -7.157], nota: 'Si scende sulla sabbia solo con la bassa marea: la tabella delle maree va guardata il giorno prima. Nei periodi di prenotazione all\'ingresso controllano il QR.', fonti: ['catedrales', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Santiago, due notti nel centro storico o appena fuori. Il centro è pedonale: l\'auto resta in un parcheggio ai margini.',
    },
    {
      numero: 8,
      titolo: 'Santiago de Compostela e rientro',
      paginaSito: '/destinazioni/spagna/santiago-compostela-camino-del-norte',
      racconto:
        "Presto sulla Praza do Obradoiro, quando la piazza è vuota e arrivano i primi pellegrini con lo zaino. La navata della Cattedrale si visita gratis; il Pórtico da Gloria e i tetti hanno biglietti a orario. Poi il Mercado de Abastos, dove alcuni banchi cucinano il pesce appena comprato, e il parco dell'Alameda per la vista sulla Cattedrale. Il volo di rientro parte dall'aeroporto Rosalía de Castro.",
      tratte: [{ da: 'Santiago, centro', a: 'Aeroporto di Santiago (SCQ)', km: 18, minuti: 29, mezzo: 'auto (riconsegna) o bus', nelMioViaggio: 'una ventina di minuti in auto; il bus per Praza de Galicia circa 35 minuti' }],
      luoghi: [
        { nome: 'Cattedrale di Santiago', indirizzo: 'Praza do Obradoiro, Santiago de Compostela', orari: 'Basilica tutti i giorni 7-21 (in estate il sabato fino alle 20:30); ingresso dalla Porta di Praterías, senza zaini', biglietto: 'Basilica gratuita', web: 'catedraldesantiago.es', gps: [42.88056, -8.54444], nota: 'Il botafumeiro non vola a ogni messa: il calendario è sul sito della Cattedrale.', fonti: ['catedral', 'osm'] },
        { nome: 'Museo della Cattedrale, Pórtico da Gloria e coperture', indirizzo: 'Biglietteria in Praza do Obradoiro', orari: 'Tutti i giorni 10-20, biglietterie fino a mezz\'ora prima; chiuso 1 e 6 gennaio e 25 luglio; 24, 25 e 31 dicembre ultimo ingresso alle 14', biglietto: 'Museo 9 €, Pórtico con audioguida 15 €, coperture 15 €, visita completa 23 €', web: 'visitas.catedraldesantiago.es', gps: [42.88099, -8.54516], nota: 'Biglietti a orario: si prenotano online.', fonti: ['visitas', 'osm'] },
        { nome: 'Mercado de Abastos', indirizzo: 'Rúa das Ameas, Santiago', orari: 'Lun-sab 8-14, domenica chiuso', web: 'mercadodeabastosdesantiago.com', gps: [42.87998, -8.54121], fonti: ['abastos', 'osm'] },
        { nome: 'Ufficio del Pellegrino', indirizzo: 'Rúa das Carretas 33, Santiago', orari: 'Tutti i giorni 10-19; chiuso 25 dicembre e 1° gennaio', web: 'oficinadelperegrino.com', gps: [42.88207, -8.54689], nota: 'La Compostela si dà a chi ha fatto a piedi almeno gli ultimi 100 km (200 in bici) con la credenziale timbrata.', fonti: ['peregrino', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Nessun pernottamento: volo di rientro.',
      costiNoti: ['Pórtico da Gloria 15 €', 'Museo della Cattedrale 9 €'],
    },
  ],
  mappa: {
    percorso: ['San Sebastián', 'Zumaia', 'Bilbao', 'Santillana', 'Santander', 'Llanes', 'Gijón', 'Cudillero', 'Playa', 'Santiago'],
    legenda: 'Linea piena: da San Sebastián a Santiago in auto. All\'andata si atterra a Bilbao e si va in bus o in auto a San Sebastián.',
    notaTempi: 'Tempi in auto senza traffico (OSRM su OpenStreetMap), senza soste. Fuori dall\'autostrada la costa ha molte curve: i trasferimenti durano più di quanto sembri sulla mappa.',
    notaTempiFonti: ['osrm'],
    scalaKm: 50,
  },
  primaDiPartire: [
    {
      titolo: 'Documenti e ingresso',
      righe: [
        { voce: 'Documento', valore: 'Carta d\'identità valida per l\'espatrio o passaporto. Spagna in UE e Schengen: niente visto.', fonti: ['vs'] },
        { voce: 'EES ed ETIAS', valore: 'Non riguardano i cittadini italiani che si muovono dentro Schengen.' },
        { voce: 'Registrazione', valore: 'Dal 2 dicembre 2024 alloggi e noleggi d\'auto devono registrare i dati degli ospiti dai 14 anni in su, telefono, email e residenza compresi (Real Decreto 933/2021): al check-in si chiedono più dati del solito.', fonti: ['vs'] },
        { voce: 'Cammino', valore: 'Chi vuole la Compostela cammina almeno gli ultimi 100 km (200 in bici) con la credenziale timbrata lungo il percorso.', fonti: ['peregrino'] },
      ],
    },
    {
      titolo: 'Salute e assicurazione',
      righe: [
        { voce: 'TEAM', valore: 'La tessera sanitaria europea dà accesso al servizio pubblico.' },
        { voce: 'Assicurazione', valore: 'Viaggiare Sicuri consiglia una polizza con spese mediche e rimpatrio.', fonti: ['vs'] },
        { voce: 'Vaccini', valore: 'Nessuno obbligatorio.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Soldi e telefono',
      righe: [
        { voce: 'Valuta', valore: 'Euro. Carte quasi ovunque; qualche moneta serve nei bar di pintxos e nei parcheggi dei paesi.' },
        { voce: 'Pintxos', valore: 'Si paga alla fine del giro, dicendo cosa si è preso. Un giro di 4-5 pintxos con altrettanti bicchieri costa circa 25-35 € a San Sebastián, un po\' meno a Bilbao.' },
        { voce: 'SIM ed eSIM', valore: 'Roaming UE come in Italia: non serve una SIM locale.' },
        { voce: 'Prefissi', valore: 'Spagna +34; dalla Spagna verso l\'Italia +39.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Auto e strade',
      righe: [
        { voce: 'Patente e assicurazione', valore: 'Basta la patente italiana; la polizza italiana copre anche in Spagna.', fonti: ['vs'] },
        { voce: 'Sola andata', valore: 'Ritiro a Bilbao e riconsegna a Santiago: il supplemento di sola andata va chiesto nel preventivo. Nei primi due giorni a San Sebastián l\'auto non serve.' },
        { voce: 'Pedaggi', valore: 'Alcune autostrade sono a pagamento, con il casello che accetta contanti e carta: tra San Sebastián e Bilbao si paga.', fonti: ['vs'] },
        { voce: 'Gilet', valore: 'Chi scende dall\'auto ferma sulla carreggiata fuori dai centri abitati indossa il gilet retroriflettente.', fonti: ['vs'] },
        { voce: 'Multe e alcol', valore: 'Limite in autostrada 120 km/h. Al non residente che non paga subito una multa l\'auto viene bloccata fino al pagamento. Controlli alcolemici frequenti, soprattutto nel fine settimana: chi guida non beve.', fonti: ['vs'] },
        { voce: 'Furti', valore: 'Si segnalano furti su auto con targa straniera vicino alle aree di sosta e ai distributori: nulla in vista.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Clima, ora, corrente',
      righe: [
        { voce: 'Quando', valore: 'Da giugno a settembre, la finestra più asciutta, con temperature miti, di rado oltre i 25-27 °C. Clima atlantico: piove più che nel resto della Spagna, anche d\'estate.', fonti: ['vs'] },
        { voce: 'Fuso', valore: 'Stessa ora dell\'Italia, con l\'ora legale negli stessi giorni.', fonti: ['vs'] },
        { voce: 'Corrente', valore: '230 V, prese C e F come in Italia per le spine a due poli; per la spina italiana a tre poli in fila serve un adattatore.', fonti: ['prese'] },
        { voce: 'Orari', valore: 'Si pranza dalle 13-14 e si cena dalle 20-21. I bar di pintxos sono pieni dalle 20.' },
      ],
    },
    {
      titolo: 'Sicurezza e galateo',
      righe: [
        { voce: 'Borseggi', valore: 'Microcriminalità nelle zone turistiche e sui mezzi, come nelle altre città europee.', fonti: ['vs'] },
        { voce: 'Manifestazioni', valore: 'Viaggiare Sicuri consiglia di tenersi lontani dalle manifestazioni, che a San Sebastián e Bilbao si organizzano anche con poco preavviso.', fonti: ['vs'] },
        { voce: 'Lingue', valore: 'Nei Paesi Baschi i cartelli sono in spagnolo ed euskera, in Galizia in spagnolo e galego. Donostia è San Sebastián, A Coruña è La Coruña. Chiamare i baschi «spagnoli» non è gradito a tutti.' },
        { voce: 'Albergues', valore: 'Chi cammina un tratto del Cammino da giugno a settembre prenota: nei paesi piccoli i letti finiscono.' },
      ],
    },
    {
      titolo: 'Varianti',
      righe: [
        { voce: 'Più Cammino (+3-5 giorni)', valore: 'Il tratto tra San Sebastián e Bilbao e quello asturiano intorno a Llanes sono tra i più panoramici del Camino del Norte.' },
        { voce: 'Picos de Europa (+1-2 giorni)', valore: 'Il massiccio tra Cantabria, Asturie e Castiglia e León, con i laghi di Covadonga.' },
        { voce: 'Rías Baixas (+1-2 giorni)', valore: 'Le insenature della Galizia sud-occidentale dopo Santiago, per mare e frutti di mare.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Emergenze di ogni tipo (operatori anche in italiano)', valore: '112', fonti: ['vs'] },
      { voce: 'Consolato Generale di Madrid, reperibilità per emergenze', valore: '+34 629 842 287 (tutti i giorni 18-22; venerdì 16-22; sabato e domenica 9-22)', fonti: ['vs'] },
      { voce: 'Consolato Generale di Madrid, informazioni', valore: '+34 646 437 890 (lun-gio 12-13)', fonti: ['vs'] },
    ],
    ambasciata: [
      { nome: 'Consolato Generale d\'Italia a Madrid', cosa: 'Competente per Paesi Baschi, Cantabria, Asturie e Galizia: passaporti, documenti di emergenza, assistenza', indirizzo: 'Calle Agustín de Betancourt 3, 28003 Madrid', telefono: '+34 91 210 6912 · emergenze +34 629 842 287 · info.madrid@esteri.it', web: 'consmadrid.esteri.it', stato: 'ufficiale', fonti: ['vs', 'rete'] },
      { nome: 'Consolato onorario a Bilbao', cosa: 'Álava, Gipuzkoa e Bizkaia (San Sebastián e Bilbao)', indirizzo: 'Calle Ercilla 14, 2° A, 48009 Bilbao', telefono: 'bilbao.onorario@esteri.it', stato: 'ufficiale', avviso: 'Telefono non pubblicato.', fonti: ['rete'] },
      { nome: 'Vice Consolato onorario a Oviedo', cosa: 'Asturie e Cantabria. Solo su appuntamento via email, 10-13', indirizzo: 'Oficinas Municipales del Talud de la Eria, Calle Virgilio Palacio 1, 33013 Oviedo', telefono: 'oviedo.onorario@esteri.it', stato: 'ufficiale', avviso: 'Telefono non pubblicato.', fonti: ['rete'] },
      { nome: 'Vice Consolato onorario a A Coruña', cosa: 'Galizia', stato: 'ufficiale', avviso: 'A dicembre 2026 l\'ufficio risulta chiuso: per la Galizia si scrive o si chiama Madrid.', fonti: ['rete'] },
      { nome: 'Ambasciata d\'Italia a Madrid', cosa: 'Centralino; i servizi consolari li dà il Consolato', indirizzo: 'Calle Lagasca 98, 28006 Madrid', telefono: '+34 91 423 3300', web: 'ambmadrid.esteri.it', stato: 'ufficiale', fonti: ['vs'] },
    ],
    ospedali: [
      { nome: 'Hospital Universitario Donostia', cosa: 'San Sebastián, pubblico (Osakidetza)', stato: 'ufficiale', avviso: 'Indirizzo e telefono non verificati: in emergenza si chiama il 112.', fonti: [] },
      { nome: 'Hospital Universitario Basurto', cosa: 'Bilbao, pubblico (Osakidetza)', stato: 'ufficiale', avviso: 'Indirizzo e telefono non verificati: in emergenza si chiama il 112.', fonti: [] },
      { nome: 'Hospital Universitario Marqués de Valdecilla', cosa: 'Santander, pubblico', stato: 'ufficiale', avviso: 'Indirizzo e telefono non verificati: in emergenza si chiama il 112.', fonti: [] },
      { nome: 'Hospital Universitario de Cabueñes', cosa: 'Gijón, pubblico', stato: 'ufficiale', avviso: 'Indirizzo e telefono non verificati: in emergenza si chiama il 112.', fonti: [] },
      { nome: 'Hospital Clínico Universitario de Santiago', cosa: 'Santiago de Compostela, pubblico (Sergas)', stato: 'ufficiale', avviso: 'Indirizzo e telefono non verificati: in emergenza si chiama il 112.', fonti: [] },
    ],
  },
  contatti: [
    {
      gruppo: 'Musei e monumenti',
      voci: [
        { nome: 'Museo Guggenheim Bilbao', cosa: 'Biglietti e calendario dei lunedì aperti', web: 'guggenheim-bilbao.eus', stato: 'ufficiale', fonti: ['guggenheim'] },
        { nome: 'Museo Nacional y Centro de Investigación de Altamira', cosa: 'Neocueva, prenotazioni', web: 'cultura.gob.es/mnaltamira', stato: 'ufficiale', fonti: ['altamira'] },
        { nome: 'Cattedrale di Santiago, visite', cosa: 'Museo, Pórtico da Gloria, coperture', web: 'visitas.catedraldesantiago.es', stato: 'ufficiale', fonti: ['visitas'] },
        { nome: 'Oficina del Peregrino', cosa: 'Compostela e credenziale', web: 'oficinadelperegrino.com', stato: 'ufficiale', fonti: ['peregrino'] },
      ],
    },
    {
      gruppo: 'Trasporti',
      voci: [
        { nome: 'Pesa', cosa: 'Bus diretto aeroporto di Bilbao-San Sebastián', web: 'pesa.net', stato: 'non-provato', avviso: 'Prezzo 2026 non confermato sul sito.', fonti: ['pesa'] },
        { nome: 'Bizkaibus', cosa: 'Linea A3247 aeroporto di Bilbao-centro', web: 'bizkaia.eus/bizkaibus', stato: 'ufficiale', fonti: ['bizkaibus'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Voli Italia-Bilbao e Santiago-Italia' },
      { voce: 'Bus aeroporto di Bilbao-San Sebastián', costo: 'circa 14-17 €' },
      { voce: 'Auto a noleggio Bilbao-Santiago, circa 6 giorni', nota: 'più supplemento di sola andata, carburante, pedaggi e parcheggi' },
      { voce: 'Funicolare dell\'Igueldo', costo: '5,50 €' },
      { voce: 'Museo San Telmo', costo: '10 €', nota: 'gratuito il martedì' },
      { voce: 'Guggenheim Bilbao', costo: '15 €' },
      { voce: 'Puente de Vizcaya', costo: '0,60 € navicella · 11 € passerella' },
      { voce: 'Museo di Altamira', costo: '3 €' },
      { voce: 'Cattedrale di Santiago', costo: 'gratuita', nota: 'Pórtico da Gloria 15 €, museo 9 €' },
      { voce: 'Pintxos, per serata', costo: 'circa 25-35 €' },
      { voce: 'Alloggi, 7 notti', nota: 'San Sebastián è la tappa più cara' },
    ],
    nota: 'Prezzi ufficiali 2026 per adulto, tranne bus e pintxos, che sono indicativi. Dove manca la cifra non c\'è un dato verificato.',
  },
  valigia: [
    { gruppo: 'Documenti', voci: ['Carta d\'identità o passaporto', 'Tessera sanitaria (TEAM) e polizza', 'Patente e carta di credito del guidatore', 'Credenziale del pellegrino, se si cammina un tratto', 'Prenotazioni di Guggenheim, Altamira, Pórtico da Gloria e Playa de las Catedrales', 'Questa guida'] },
    { gruppo: 'Vestiti', voci: ['Giacca antipioggia leggera, in ogni stagione', 'Strato caldo per la sera', 'Scarpe comode e un paio da trekking per i sentieri costieri', 'Costume per la Concha'] },
    { gruppo: 'In auto e tecnica', voci: ['Gilet retroriflettente (di solito è nell\'auto a noleggio)', 'Supporto per il telefono e mappe offline', 'App o tabella delle maree', 'Power bank'] },
  ],
  lingua: {
    nome: 'Spagnolo, con le parole basche e galiziane',
    pronuncia: 'Si legge quasi come si scrive. «j» e «g» davanti a e/i sono aspirate; «z» e «c» davanti a e/i si dicono con la lingua tra i denti, come il «th» inglese. In euskera «tx» si legge «ci» e «z» come una «s».',
  },
  frasario: [
    {
      gruppo: 'Saluti e cortesia',
      frasi: [
        { it: 'Buongiorno', loc: 'buenos días' },
        { it: 'Buonasera', loc: 'buenas tardes · buenas noches' },
        { it: 'Grazie', loc: 'gracias' },
        { it: 'Per favore', loc: 'por favor' },
        { it: 'Scusi', loc: 'perdone' },
        { it: 'Parla inglese?', loc: '¿habla inglés?' },
        { it: 'Non capisco', loc: 'no entiendo' },
      ],
    },
    {
      gruppo: 'Al bar di pintxos',
      frasi: [
        { it: 'Qual è la specialità della casa?', loc: '¿cuál es la especialidad de la casa?' },
        { it: 'Un pintxo di questo, per favore', loc: 'un pintxo de esto, por favor', nota: 'indicando sul banco' },
        { it: 'Un bicchiere di txakoli', loc: 'un txakoli', nota: 'ciacolì, bianco frizzante della costa' },
        { it: 'Una birra piccola alla spina', loc: 'una caña · un zurito', nota: 'zurito è la birra piccola dei Paesi Baschi' },
        { it: 'Un bicchiere di sidra', loc: 'un culín de sidra', nota: 'nelle Asturie, versata dall\'alto' },
        { it: 'Quanto le devo?', loc: '¿qué le debo?' },
        { it: 'Il conto, per favore', loc: 'la cuenta, por favor' },
      ],
    },
    {
      gruppo: 'In auto',
      frasi: [
        { it: 'Il pieno, per favore', loc: 'lleno, por favor' },
        { it: 'Benzina · gasolio', loc: 'gasolina · gasóleo (diésel)' },
        { it: 'Parcheggio', loc: 'aparcamiento · parking' },
        { it: 'Casello', loc: 'peaje' },
        { it: 'Dove posso lasciare l\'auto?', loc: '¿dónde puedo aparcar?' },
      ],
    },
    {
      gruppo: 'Euskera e galego sui cartelli',
      frasi: [
        { it: 'Ciao · arrivederci', loc: 'kaixo · agur', nota: 'càiscio, euskera' },
        { it: 'Grazie', loc: 'eskerrik asko', nota: 'eskérrik àsco, euskera' },
        { it: 'Spiaggia', loc: 'hondartza (euskera) · praia (galego)' },
        { it: 'Uscita', loc: 'irteera (euskera) · saída (galego)' },
        { it: 'Via · piazza', loc: 'kalea · plaza (euskera) · rúa · praza (galego)' },
        { it: 'Grazie', loc: 'grazas', nota: 'galego' },
      ],
    },
    {
      gruppo: 'Emergenze',
      frasi: [
        { it: 'Aiuto!', loc: '¡socorro!' },
        { it: 'Ho bisogno di un medico', loc: 'necesito un médico' },
        { it: 'Ospedale · pronto soccorso · farmacia', loc: 'hospital · urgencias · farmacia' },
        { it: 'Mi hanno rubato…', loc: 'me han robado…' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'uno' },
    { it: '2', loc: 'dos' },
    { it: '3', loc: 'tres' },
    { it: '4', loc: 'cuatro' },
    { it: '5', loc: 'cinco' },
    { it: '6', loc: 'seis' },
    { it: '7', loc: 'siete' },
    { it: '8', loc: 'ocho' },
    { it: '9', loc: 'nueve' },
    { it: '10', loc: 'diez' },
    { it: '15', loc: 'quince' },
    { it: '20', loc: 'veinte' },
    { it: '100', loc: 'cien' },
  ],
  pagineSito: [
    { titolo: 'Il viaggio: Spagna del Nord in 8 giorni', path: '/viaggi/spagna-nord-itinerario' },
    { titolo: 'Spagna, la scheda', path: '/destinazioni/spagna' },
    { titolo: 'San Sebastián', path: '/destinazioni/spagna/san-sebastian' },
    { titolo: 'Bilbao', path: '/destinazioni/spagna/bilbao' },
    { titolo: 'Santiago e il Camino del Norte', path: '/destinazioni/spagna/santiago-compostela-camino-del-norte' },
  ],
  nonVerificato: [
    'Prezzo 2026 del bus Pesa aeroporto di Bilbao-San Sebastián (14-17 € dalla scheda del sito; un aggregatore dà 16,50 €)',
    'Date 2026 e indirizzo del portale per la prenotazione della Playa de las Catedrales (fonti non ufficiali)',
    'Orari stagionali del museo di Altamira: le fonti consultate non coincidono del tutto',
    'Indirizzi e telefoni degli ospedali di San Sebastián, Bilbao, Santander, Gijón e Santiago',
    'Prezzi del noleggio di sola andata Bilbao-Santiago e dei pedaggi',
    'Nomi di alloggi e ristoranti: non annotati nel viaggio',
  ],
  consultate: 'Consultate il 2 dicembre 2026. Prezzi e orari cambiano: prima di pagare guarda sempre la fonte ufficiale.',
  fonti: [
    { id: 'vs', titolo: 'Viaggiare Sicuri, scheda Spagna (agg. 20/10/2026)', url: 'https://www.viaggiaresicuri.it/find-country/country/ESP' },
    { id: 'rete', titolo: 'Consolato Generale di Madrid, rete consolare', url: 'https://consmadrid.esteri.it/it/chi-siamo/la-rete-consolare/' },
    { id: 'santelmo', titolo: 'San Telmo Museoa', url: 'https://www.santelmomuseoa.eus/' },
    { id: 'igueldo', titolo: 'Monte Igueldo, organizza la visita', url: 'https://www.monteigueldo.es/organiza-tu-visita' },
    { id: 'guggenheim', titolo: 'Museo Guggenheim Bilbao, pianifica la visita', url: 'https://www.guggenheim-bilbao.eus/en/plan-your-visit' },
    { id: 'puente', titolo: 'Puente de Vizcaya', url: 'https://puente-colgante.com/' },
    { id: 'altamira', titolo: 'Spain.info, Museo Nacional y Centro de Investigación de Altamira', url: 'https://www.spain.info/es/lugares-interes/museo-nacional-centro-investigacion-altamira/' },
    { id: 'catedrales', titolo: 'Spain.info, Playa As Catedrais', url: 'https://www.spain.info/es/playa/as-catedrais/' },
    { id: 'catedral', titolo: 'Catedral de Santiago', url: 'https://www.catedraldesantiago.es/' },
    { id: 'visitas', titolo: 'Catedral de Santiago, visite', url: 'https://visitas.catedraldesantiago.es/' },
    { id: 'abastos', titolo: 'Mercado de Abastos de Santiago', url: 'https://www.mercadodeabastosdesantiago.com/' },
    { id: 'peregrino', titolo: 'Oficina del Peregrino', url: 'https://oficinadelperegrino.com/' },
    { id: 'pesa', titolo: 'Pesa, bus Bilbao aeroporto-San Sebastián', url: 'https://www.pesa.net/' },
    { id: 'bizkaibus', titolo: 'Bizkaibus', url: 'https://www.bizkaia.eus/bizkaibus' },
    { id: 'prese', titolo: 'WorldStandards, prese elettriche in Spagna', url: 'https://www.worldstandards.eu/electricity/plug-voltage-by-country/spain/' },
    { id: 'osm', titolo: 'OpenStreetMap / Nominatim (coordinate)', url: 'https://nominatim.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM su dati OpenStreetMap (distanze e tempi)', url: 'https://router.project-osrm.org' },
  ],
}
