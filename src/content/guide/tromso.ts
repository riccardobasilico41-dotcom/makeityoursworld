import type { Guida } from './types'
import {
  ambasciataOslo,
  documentiNorvegia,
  fontiNorvegia,
  frasarioNorvegia,
  guidaNorvegia,
  linguaNorvegia,
  numeriEmergenzaNorvegia,
  numeriNorvegia,
  saluteNorvegia,
  sicurezzaNorvegia,
  soldiNorvegia,
  telefonoNorvegia,
} from './lofoten-estate-2025'

/**
 * Guida PDF «Tromsø: la capitale artica». Il racconto viene da
 * src/content/viaggi/15-tromso.md: viaggio fatto da Rick a fine gennaio 2026 (dopo Abisko, con quattro amici), di cui
 * restano pochi ricordi diretti. La prima persona è solo per quelli
 * confermati (le due uscite per l'aurora, il giudizio sulla slitta con i
 * cani, le attività fatte); il resto è scritto in forma impersonale.
 *
 * Le sezioni di Paese (documenti, soldi, emergenze, frasario) vengono dalla
 * guida delle Lofoten. Prezzi e orari verificati il 2/12/2026 sui siti di
 * Visit Tromsø, dei musei e della funivia. Cambio BCE del 2/12/2026.
 * Distanze: OSRM su OpenStreetMap. Coordinate: OpenStreetMap, dalla scheda
 * di Tromsø del sito.
 */

export const guidaTromso: Guida = {
  slug: 'tromso',
  tripSlug: 'tromso',
  paese: 'Norvegia',
  titolo: 'Tromsø',
  sottotitolo: 'Cinque giorni d\'inverno nella capitale artica: caccia all\'aurora in minibus, husky, renne con una guida sami, la Cattedrale Artica e la funivia. Prezzi, orari e numeri utili.',
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    'A Tromsø sono andato a fine gennaio 2026, dopo Abisko, con quattro amici, per cinque giorni con un\'unica base in centro. Di quel viaggio mi restano più flash che un diario: il freddo pungente appena scesi dall\'aereo, il buio della notte polare interrotto dalle luci della città, l\'aurora vista muoversi nel cielo ancora una volta.',
    'Le attività però le ricordo bene: caccia all\'aurora, slitta con gli husky, mezza giornata con le renne e una guida sami. Qui ci sono prezzi, orari e indirizzi per organizzarle, più la città da vedere tra un\'uscita e l\'altra.',
    'Ho ricontrollato tutto a dicembre 2026. Le escursioni cambiano prezzo durante la stagione: le cifre sono «a partire da», guarda sempre il sito dell\'operatore.',
  ],
  cosaInPiu: [
    'Prezzi 2026 verificati: funivia 645 NOK, Polaria 395, Polar Museum 130, Cattedrale Artica 90',
    'Aurora, husky e renne: quanto costano davvero nel 2026, da dove partono, cosa è incluso',
    'Tromsø Pass: conviene su questo itinerario?',
    'Guidare d\'inverno, notte polare, abbigliamento: cosa sapere prima',
    'Ambasciata, vice consolato onorario a Tromsø, ospedale e guardia medica',
  ],
  tappe: [
    { nome: 'Aeroporto di Tromsø', gps: [69.6833, 18.9189], giorno: 'G1 · G5', etichetta: 'sinistra' },
    { nome: 'Storgata', gps: [69.64874, 18.95676], giorno: 'G1-5', etichetta: 'sinistra' },
    { nome: 'Polar Museum', gps: [69.65221, 18.96343], giorno: 'G5', etichetta: 'sopra' },
    { nome: 'Polaria', gps: [69.6437, 18.9501], giorno: 'G5', etichetta: 'sotto' },
    { nome: 'Cattedrale Artica', gps: [69.6482, 18.9871], giorno: 'G1', etichetta: 'destra' },
    { nome: 'Fjellheisen', gps: [69.64096, 18.98724], giorno: 'G1', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrivo, la Cattedrale Artica e la funivia',
      paginaSito: '/destinazioni/norvegia/tromso',
      racconto:
        'Atterrati, ci siamo sistemati in centro. Il primo giro si fa a piedi tra Storgata, la via pedonale di negozi, bar e ristoranti, e il porto. Poi il ponte fino alla Cattedrale Artica, il simbolo della città: bianca, a forma di iceberg, con una delle vetrate a mosaico più grandi d\'Europa, illuminata la sera. Se restano tempo ed energie, la funivia sul monte Storsteinen è una buona prima serata: dall\'alto, con il cielo sereno, si può già tentare l\'aurora senza uscire dalla città.',
      tratte: [
        { da: 'Aeroporto di Tromsø-Langnes', a: 'Centro (Storgata)', km: 6, minuti: 10, mezzo: 'Flybussen o taxi' },
        { da: 'Centro', a: 'Cattedrale Artica (oltre il ponte)', km: 2, minuti: 5 },
      ],
      luoghi: [
        { nome: 'Cattedrale Artica (Ishavskatedralen)', indirizzo: 'Hans Nilsens veg 41, 9020 Tromsdalen', orari: 'Dal 16 agosto al 31 dicembre e dal 1° gennaio al 30 maggio 10-17, domenica 13-17, mercoledì chiuso 13-14; dal 1° giugno al 15 agosto 9-18. Molti giorni l\'orario si accorcia per eventi', biglietto: '90 NOK adulti, gratis fino a 12 anni', web: 'ishavskatedralen.no', gps: [69.6482, 18.9871], nota: 'Concerti a parte: gli «Aurora tunes» d\'organo da 250 NOK.', fonti: ['katedral-orari', 'katedral-vt', 'osm'] },
        { nome: 'Fjellheisen, funivia del Storsteinen', indirizzo: 'Solliveien 12, 9020 Tromsdalen', orari: 'Tutti i giorni 9-24, una cabina ogni mezz\'ora (all\'ora e alla mezza)', biglietto: 'Andata e ritorno 645 NOK adulti, 310 NOK 3-15 anni; sola andata 415 NOK', web: 'fjellheisen.no', gps: [69.64096, 18.98724], nota: 'In cima, sul monte Storsteinen, belvedere su città e fiordi. Lassù fa molto più freddo che in città.', fonti: ['fjellheisen', 'osm'] },
      ],
      mangiare: [],
      dormire: 'In centro, zona porto e Storgata: a piedi da tutto e dal ritrovo di quasi tutte le escursioni. Doppia in hotel centrale in alta stagione intorno ai 140-170 € a notte.',
      nota: 'Ramponcini da scarpa: i marciapiedi ghiacciati sono il primo pericolo della città.',
      costiNoti: ['Fjellheisen 645 NOK andata e ritorno', 'Cattedrale Artica 90 NOK'],
    },
    {
      numero: 2,
      titolo: 'Caccia all\'aurora in minibus',
      paginaSito: '/esperienze/norvegia/aurora-chase-minibus-tromso',
      racconto:
        'La serata è per l\'aurora, con una guida e un minibus. Si esce dalla città per allontanarsi dalle luci e si insegue il cielo sereno, a volte lungo la costa, a volte nell\'entroterra, in certe sere fino in Finlandia: partenza e meta le decidono le guide all\'ultimo, su meteo e indice dell\'aurora. Noi siamo usciti due volte. La prima siamo rimasti subito fuori città, la seconda siamo dovuti andare molto più in là, praticamente verso la Svezia. È lì che ho visto di nuovo l\'aurora muoversi nel cielo.',
      tratte: [],
      senzaStrada: 'Il percorso lo decide la guida la sera stessa: da pochi chilometri fuori città fino al confine con Svezia o Finlandia. Si parte in serata e si rientra dopo mezzanotte, 6-8 ore in tutto.',
      luoghi: [
        { nome: 'Caccia all\'aurora in minibus', indirizzo: 'Ritrovo in centro, di solito davanti a un hotel o al terminal di Prostneset', biglietto: 'Circa 1.200-2.200 NOK a persona secondo l\'operatore, cioè 110-210 € (Polar Adventures, Arctic Circle Tours, Aurora by Gole, Arctic Explorers e altri)', web: 'visittromso.no', nota: 'Gruppi di 8-16 persone. Molti tour includono tuta termica, fuoco, bevanda calda e foto. Scegli una data all\'inizio del soggiorno: se va male, c\'è tempo per riprovare.', fonti: ['aurora-vt'] },
      ],
      mangiare: [],
      dormire: 'In centro, stessa base.',
      nota: 'Con il freddo le batterie si scaricano in fretta: ricambi in tasca, vicino al corpo. L\'aurora non è mai garantita, servono cielo sereno e un po\' di attività solare.',
      costiNoti: ['Caccia all\'aurora circa 110-210 € a persona'],
    },
    {
      numero: 3,
      titolo: 'Husky e slitta',
      paginaSito: '/esperienze/norvegia/husky-sledding-tromso',
      racconto:
        'Una giornata tra i paesaggi innevati fuori città, con la slitta trainata dagli husky. Al Tromsø Villmarkssenter, sull\'isola di Kvaløya, si arriva in minibus dal centro; si ricevono tuta termica e stivali, poi si parte con un musher che guida, oppure con le formule in cui la slitta la guidi tu. Dopo la corsa la visita al canile e ai cuccioli. Per me è stata bella, ma non la rifarei: mi è sembrata un po\' così così. Io però con gli animali sono sensibile, quindi conta relativamente: resta un\'esperienza molto bella.',
      tratte: [],
      senzaStrada: 'Transfer in minibus dal centro a Kvaløya, 25-35 minuti per tratta, incluso nel prezzo.',
      luoghi: [
        { nome: 'Tromsø Villmarkssenter, Husky Sled Ride', indirizzo: 'Ritrovo al Radisson Blu, Sjøgata 7; partenze alle 7.30, 8.30, 9.30 o 10.30', biglietto: '3.390 NOK adulti, 1.695 NOK 3-12 anni, gratis sotto i 2', web: 'villmarkssenter.no', nota: 'Circa 4 ore e un quarto, di cui 45 minuti in slitta, due o tre persone per slitta con il musher. Incluso: transfer, tuta e stivali, visita ai cani e ai cuccioli, pranzo caldo (bidos, stufato sami di renna, o vegetariano su richiesta), torta e caffè.', fonti: ['husky-vt'] },
      ],
      mangiare: [],
      dormire: 'In centro, stessa base.',
      nota: 'Occhiali da sole e crema: il riverbero sulla neve si sente anche con poca luce.',
      costiNoti: ['Husky Sled Ride 3.390 NOK a persona (2026)'],
    },
    {
      numero: 4,
      titolo: 'Renne e cultura sami',
      paginaSito: '/esperienze/norvegia/sami-renne-lavvu-tromso',
      racconto:
        'Mezza giornata con una guida sami. Il ritrovo è al terminal dei bus del porto, Prostneset. Si danno da mangiare a mano le renne al pascolo e, nelle versioni più lunghe, si fa un giro in slitta trainata dalle renne. Poi la tenda tradizionale, il lavvu, scaldata dal fuoco al centro: racconti sulla cultura sami, un piatto tipico e spesso un joik, il canto tradizionale, intonato dalle guide.',
      tratte: [],
      senzaStrada: 'Transfer in bus dal terminal di Prostneset al campo delle renne, incluso.',
      luoghi: [
        { nome: 'Tromsø Arctic Reindeer', indirizzo: 'Ritrovo al terminal bus di Prostneset, Samuel Arnesens gate 5, 15 minuti prima', biglietto: 'Con la slitta trainata dalle renne da circa 1.900 NOK a persona (versione breve), fino a 2.350 NOK per la slitta lunga. La versione express, solo renne da nutrire e cultura sami, da 990 NOK', web: 'visittromso.no', nota: 'Lo staff ha giacche blu con il logo. Cena o pasto incluso nelle versioni più lunghe: segnala prima allergie e diete.', fonti: ['renne-express', 'renne-long'] },
      ],
      mangiare: [],
      dormire: 'In centro, stessa base.',
      nota: 'Le persone si fotografano solo chiedendo il permesso.',
      costiNoti: ['Renne con slitta da circa 1.900 NOK a persona'],
    },
    {
      numero: 5,
      titolo: 'Polaria, Polar Museum e partenza',
      paginaSito: '/destinazioni/norvegia/tromso',
      racconto:
        'L\'ultima mattina è libera prima del volo. Se il volo è nel pomeriggio, Polaria e il Polar Museum si fanno entrambi: si comincia da Polaria all\'apertura, quando la vasca delle foche è meno affollata, e si chiude con il museo delle spedizioni polari. Pranzo tra Storgata e il porto. Il volo va controllato prima di uscire: con neve forte o vento gli orari possono cambiare. I bagagli si lasciano in hotel dopo il check-out.',
      tratte: [
        { da: 'Polaria', a: 'Polar Museum', km: 1, minuti: 15, mezzo: 'a piedi' },
        { da: 'Centro (Storgata)', a: 'Aeroporto di Tromsø-Langnes', km: 6, minuti: 10, mezzo: 'Flybussen o taxi' },
      ],
      luoghi: [
        { nome: 'Polaria', indirizzo: 'Hjalmar Johansens gate 12, 9007 Tromsø', orari: '10-17; foche nutrite e addestrate alle 10.30 e alle 12.30', biglietto: '395 NOK adulti, 220 NOK 3-15 anni, gratis sotto i 3', web: 'polaria.no', gps: [69.6437, 18.9501], nota: 'Acquari artici, vasca delle foche e cinema panoramico.', fonti: ['polaria', 'polaria-vt', 'osm'] },
        { nome: 'Polar Museum (Polarmuseet)', indirizzo: 'Søndre Tollbodgate 11, 9008 Tromsø', orari: 'Tutti i giorni 10-18; chiuso 1° e 17 maggio', biglietto: '130 NOK adulti, gratis sotto i 18 anni (2026)', web: 'uit.no/tmu/polarmuseet', gps: [69.65221, 18.96343], nota: 'Storia delle spedizioni polari norvegesi e della caccia nell\'Artico.', fonti: ['polarmuseet', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Nessun pernottamento: volo di rientro.',
      nota: 'Il margine prima del volo è quello solito dei voli europei, ma con la neve il traffico verso l\'aeroporto rallenta.',
      costiNoti: ['Polaria 395 NOK', 'Polar Museum 130 NOK'],
    },
  ],
  mappa: {
    percorso: ['Aeroporto', 'Storgata', 'Cattedrale', 'Fjellheisen'],
    legenda: 'La città: l\'aeroporto sull\'isola di Tromsøya, il centro con Storgata, il porto e i musei, la Cattedrale Artica e la funivia oltre il ponte. Le escursioni (aurora, husky, renne) partono dal centro in minibus e vanno fuori mappa.',
    notaTempi: 'Tempi su strada senza traffico (OSRM su OpenStreetMap). Con neve e ghiaccio contali il doppio; i transfer delle escursioni sono quelli dichiarati dagli operatori.',
    notaTempiFonti: ['osrm'],
    scalaKm: 2,
  },
  pass: {
    nome: 'Tromsø Pass',
    titolo: 'Tromsø Pass: conviene?',
    occhiello: 'La città con un biglietto solo',
    regola:
      'Il Tromsø Pass non è una carta a tempo: è un insieme di biglietti, uno per attrazione, che non scadono (la funivia vale 90 giorni). La versione Classic, 1.351 NOK, comprende funivia andata e ritorno, Polar Museum, Tromsø Museum (museo universitario artico), Polaria, Science Centre e Cattedrale Artica. Non include bus né escursioni.',
    scenari: [
      { situazione: 'Fai le quattro cose di questo viaggio: funivia, Cattedrale, Polaria, Polar Museum', scelta: 'Biglietti singoli: 1.260 NOK contro 1.351' },
      { situazione: 'Aggiungi il Tromsø Museum o il Science Centre', scelta: 'Il Classic comincia a convenire' },
      { situazione: 'Hai poco tempo: solo funivia e Cattedrale', scelta: 'Pass Cruise, 662 NOK contro 735 dei due biglietti' },
      { situazione: 'Viaggi con bambini', scelta: 'Fai il conto: Polar Museum gratis sotto i 18 anni, Cattedrale gratis fino a 12. Il pass Family non comprende la Cattedrale' },
    ],
    calcoloTitolo: 'Il conto su questo itinerario (NOK, un adulto)',
    calcolo: [
      { voce: 'Fjellheisen andata e ritorno', senzaPass: 645, conPass: 0 },
      { voce: 'Polaria', senzaPass: 395, conPass: 0 },
      { voce: 'Polar Museum', senzaPass: 130, conPass: 0 },
      { voce: 'Cattedrale Artica', senzaPass: 90, conPass: 0 },
      { voce: 'Tromsø Pass Classic', senzaPass: 0, conPass: 1351 },
    ],
    esito: 'Su questo itinerario il pass non conviene di poco: ne vale la pena solo se aggiungi un altro museo compreso.',
    fonti: ['tromso-pass', 'fjellheisen', 'polaria-vt', 'polarmuseet', 'katedral-vt'],
  },
  primaDiPartire: [
    { titolo: 'Documenti e ingresso', righe: documentiNorvegia },
    {
      titolo: 'Notte polare e aurora',
      righe: [
        { voce: 'Stagione dell\'aurora', valore: 'Da fine settembre a fine marzo, quando il cielo è buio. Serve cielo sereno e un po\' di attività solare: tieni libere due o tre sere.' },
        { voce: 'Notte polare', valore: 'Più o meno da fine novembre a metà gennaio il sole non sorge: a mezzogiorno c\'è solo qualche ora di luce blu. I musei e la Cattedrale vanno di giorno, funivia e aurora col buio.' },
        { voce: 'Previsioni', valore: 'Meteo e nuvole su yr.no: per l\'aurora conta più il cielo sereno dell\'indice.', fonti: ['yr'] },
        { voce: 'Cosa prenotare', valore: 'Aurora, husky e renne qualche giorno prima, soprattutto da novembre a marzo. Scegli 2-3 attività: la Norvegia è cara e il conto sale in fretta.' },
      ],
    },
    {
      titolo: 'Freddo e abbigliamento',
      righe: [
        { voce: 'Strati', valore: 'Strato termico in lana, pile, piumino o giacca antivento. Il vento sul lungomare e in slitta si sente più della temperatura.' },
        { voce: 'Mani, testa, piedi', valore: 'Guanti più sottoguanti, berretto, scaldacollo, calze di lana e scarpe impermeabili con suola che tiene. Molti tour prestano tute e stivali.' },
        { voce: 'Ghiaccio', valore: 'Ramponcini da scarpa per i marciapiedi; si comprano anche in città.' },
        { voce: 'Valanghe', valore: 'Chi esce da solo in montagna d\'inverno controlla il bollettino su varsom.no.', fonti: ['varsom', 'vs-no'] },
      ],
    },
    {
      titolo: 'Muoversi',
      righe: [
        { voce: 'Dall\'aeroporto', valore: 'L\'aeroporto di Tromsø-Langnes è a circa 5 km dal centro. Flybussen con corse legate agli arrivi, bus urbani 40 e 42 più lenti e rari la sera, taxi in una decina di minuti.' },
        { voce: 'In città', valore: 'Il centro si gira a piedi. Il ponte per la Cattedrale e la funivia si attraversa a piedi o in bus.' },
        { voce: 'Biglietti dei bus', valore: 'Con l\'app Troms Mobillett o alla macchinetta della fermata.' },
        { voce: 'Auto d\'inverno', valore: 'Non serve: le escursioni includono il transfer. Chi guida trova neve e ghiaccio; nel nord le gomme chiodate sono permesse dal 16 ottobre al 30 aprile.', fonti: ['vs-no'] },
      ],
    },
    { titolo: 'Guidare in Norvegia', righe: guidaNorvegia },
    { titolo: 'Soldi', righe: soldiNorvegia },
    { titolo: 'Telefono, corrente, ora', righe: telefonoNorvegia },
    { titolo: 'Salute e assicurazione', righe: saluteNorvegia },
    { titolo: 'Sicurezza', righe: sicurezzaNorvegia },
    {
      titolo: 'Galateo e cultura sami',
      righe: [
        { voce: 'Foto', valore: 'Le persone, le guide sami e i loro abiti si fotografano solo chiedendo.' },
        { voce: 'Renne', valore: 'Sono animali da allevamento: si toccano e si nutrono solo quando lo dice la guida.' },
        { voce: 'Scarpe', valore: 'In casa ci si toglie le scarpe all\'ingresso.' },
        { voce: 'Aurora', valore: 'Fuori città, nei posti di sosta, spegni i fari e il flash: rovinano la vista agli altri.' },
      ],
    },
    {
      titolo: 'Varianti',
      righe: [
        { voce: 'Balene', valore: 'Whale watching verso Skjervøy, da metà ottobre a fine gennaio, giornata intera. Io non l\'ho fatto: la qualità della barca e della guida cambia molto l\'esperienza.' },
        { voce: 'Igloo di vetro', valore: 'Una notte con Lyngen North sul Lyngenfjord, 1 ora e mezza-2 ore da Tromsø, da prenotare con largo anticipo. Non fatto da me.' },
        { voce: 'Sauna nel porto', valore: 'Le saune galleggianti Pust, con il tuffo nel mare artico, per una sera senza escursioni.' },
      ],
    },
  ],
  emergenze: {
    numeri: numeriEmergenzaNorvegia,
    ambasciata: [
      ambasciataOslo,
      {
        nome: 'Vice Consolato onorario a Tromsø',
        cosa: 'Ufficio onorario per la Norvegia del nord',
        indirizzo: 'Øvre Markveg 11, 9011 Tromsø',
        telefono: '+47 95 49 32 81 (solo emergenze) · tromsoe.onorario@esteri.it',
        stato: 'ufficiale',
        avviso: 'Il numero va usato solo in caso di emergenza; per i documenti resta l\'Ambasciata a Oslo.',
        fonti: ['vs-no'],
      },
    ],
    ospedali: [
      { nome: 'UNN Tromsø (Universitetssykehuset Nord-Norge)', cosa: 'Ospedale universitario, a circa 4 km dal centro; ingresso principale aperto 24 ore', indirizzo: 'Hansine Hansens veg 67, Breivika, Tromsø', telefono: '+47 77 62 60 00 (centralino)', web: 'unn.no', stato: 'ufficiale', fonti: ['unn'] },
      { nome: 'Tromsø legevakt', cosa: 'Guardia medica del comune, accanto all\'ospedale', indirizzo: 'Sykehusvegen 30, 9019 Tromsø', telefono: '116 117', stato: 'ufficiale', fonti: ['legevakt-tromso', 'unn'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Attrazioni',
      voci: [
        { nome: 'Fjellheisen', cosa: 'Funivia del Storsteinen', indirizzo: 'Solliveien 12, 9020 Tromsdalen', web: 'fjellheisen.no', stato: 'ufficiale', fonti: ['fjellheisen'] },
        { nome: 'Ishavskatedralen', cosa: 'Cattedrale Artica, visite e concerti; booking@ishavskatedralen.no', indirizzo: 'Hans Nilsens veg 41, 9020 Tromsdalen', web: 'ishavskatedralen.no', stato: 'ufficiale', fonti: ['katedral-orari'] },
        { nome: 'Polaria', cosa: 'Centro artico e acquari; booking@polaria.no', indirizzo: 'Hjalmar Johansens gate 12, 9007 Tromsø', telefono: '+47 77 75 01 00', web: 'polaria.no', stato: 'ufficiale', fonti: ['polaria'] },
        { nome: 'Polar Museum (UiT)', cosa: 'Museo delle spedizioni polari', indirizzo: 'Søndre Tollbodgate 11, 9008 Tromsø', web: 'uit.no/tmu/polarmuseet', stato: 'ufficiale', fonti: ['polarmuseet'] },
        { nome: 'Visit Tromsø', cosa: 'Ente del turismo: escursioni, Tromsø Pass, informazioni', web: 'visittromso.no', stato: 'ufficiale', fonti: ['tromso-pass'] },
      ],
    },
    {
      gruppo: 'Escursioni',
      nota: 'Nel viaggio sono citati Chasing Lights e Tromsø Friluftsenter per l\'aurora: non ho trovato i loro prezzi 2026. Le cifre qui sotto sono quelle pubblicate su Visit Tromsø.',
      voci: [
        { nome: 'Tromsø Villmarkssenter', cosa: 'Husky a Kvaløya: slitta con musher, formule «guida tu», spedizioni', web: 'villmarkssenter.no', stato: 'usato', fonti: ['husky-vt'] },
        { nome: 'Tromsø Arctic Reindeer', cosa: 'Renne e cultura sami, ritrovo a Prostneset', web: 'visittromso.no', stato: 'usato', fonti: ['renne-express'] },
        { nome: 'Operatori di caccia all\'aurora', cosa: 'Minibus da 8-16 persone: confronta prezzo, tuta inclusa, durata', web: 'visittromso.no', stato: 'non-provato', fonti: ['aurora-vt'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Volo Italia-Tromsø e ritorno', nota: 'di solito con scalo a Oslo' },
      { voce: 'Hotel in centro, 4 notti', costo: '140-170 € a notte la doppia', nota: 'indicativo, alta stagione' },
      { voce: 'Flybussen o taxi dall\'aeroporto' },
      { voce: 'Fjellheisen', costo: '645 NOK', nota: 'circa 60 €' },
      { voce: 'Cattedrale Artica', costo: '90 NOK', nota: 'circa 8,50 €' },
      { voce: 'Caccia all\'aurora', costo: 'circa 1.200-2.200 NOK', nota: 'circa 110-210 €' },
      { voce: 'Husky Sled Ride', costo: '3.390 NOK', nota: 'circa 317 €' },
      { voce: 'Renne e cultura sami con slitta', costo: 'da circa 1.900 NOK', nota: 'circa 180 €; versione express senza slitta da 990 NOK' },
      { voce: 'Polaria e Polar Museum', costo: '395 + 130 NOK', nota: 'circa 49 €' },
      { voce: 'Pasti', nota: 'granchio reale e stoccafisso nei ristoranti di Storgata; si risparmia con i supermercati' },
    ],
    nota: 'Prezzi 2026 a persona, adulti. Le escursioni sono «a partire da» e cambiano durante la stagione.',
    cambio: 'Cambio di riferimento: 1 € = 10,68 NOK (BCE, 2/12/2026). Per 1.000 NOK conta circa 94 €.',
    cambioFonti: ['bce'],
  },
  valigia: [
    { gruppo: 'Documenti', voci: ['Carta d\'identità elettronica o passaporto', 'Tessera sanitaria (TEAM) e polizza viaggio', 'Conferme di aurora, husky e renne', 'Carta di credito (i contanti quasi non servono)', 'Questa guida'] },
    { gruppo: 'Contro il freddo', voci: ['Intimo termico in lana', 'Pile e piumino', 'Giacca e pantaloni antivento', 'Guanti e sottoguanti', 'Berretto e scaldacollo', 'Calze di lana', 'Scarpe impermeabili con suola che tiene', 'Ramponcini da scarpa'] },
    { gruppo: 'Per l\'aurora', voci: ['Batterie e power bank di ricambio', 'Treppiede piccolo', 'Frontale con luce rossa', 'Thermos'] },
    { gruppo: 'Varie', voci: ['Occhiali da sole per il riverbero sulla neve', 'Crema e burrocacao', 'Costume per la sauna nel porto'] },
  ],
  lingua: {
    nome: linguaNorvegia.nome,
    pronuncia: `${linguaNorvegia.pronuncia} Intorno a Tromsø si parla anche il sami settentrionale: due parole in fondo al frasario.`,
  },
  frasario: [
    ...frasarioNorvegia,
    {
      gruppo: 'Inverno e aurora',
      frasi: [
        { it: 'Aurora boreale', loc: 'nùrd-lüs', scritto: 'nordlys' },
        { it: 'Neve · ghiaccio', loc: 'snø · is', scritto: 'snø · is', nota: '«ø» come la «eu» francese' },
        { it: 'Fa freddo', loc: 'de er kalt', scritto: 'Det er kaldt' },
        { it: 'Renna', loc: 'rèin', scritto: 'rein' },
      ],
    },
    {
      gruppo: 'Sami settentrionale',
      frasi: [
        { it: 'Buongiorno', loc: 'bùorre bèaivi', scritto: 'Buorre beaivi' },
        { it: 'Grazie', loc: 'ghìitu', scritto: 'Giitu' },
      ],
    },
  ],
  numeri: numeriNorvegia,
  pagineSito: [
    { titolo: 'Il viaggio: Tromsø, la capitale artica', path: '/viaggi/tromso' },
    { titolo: 'Tromsø, la scheda', path: '/destinazioni/norvegia/tromso' },
    { titolo: 'Caccia all\'aurora in minibus', path: '/esperienze/norvegia/aurora-chase-minibus-tromso' },
    { titolo: 'Husky a Tromsø', path: '/esperienze/norvegia/husky-sledding-tromso' },
    { titolo: 'Renne e cultura sami', path: '/esperienze/norvegia/sami-renne-lavvu-tromso' },
    { titolo: 'Whale watching', path: '/esperienze/norvegia/whale-watching-tromso' },
    { titolo: 'Igloo di vetro a Lyngen', path: '/esperienze/norvegia/glass-igloo-lyngen' },
  ],
  nonVerificato: [
    'Prezzo 2026 del Flybussen di Tromsø (125 NOK, 200 andata e ritorno nel viaggio) e dei bus urbani 40 e 42',
    'Prezzi 2026 di Chasing Lights e Tromsø Friluftsenter, citati nel viaggio',
    'Prezzi del Tromsø Pass: la pagina inglese di Visit Tromsø dà Classic 1.351 NOK, la versione norvegese cifre diverse (Cruise 527, Kultur 1.874)',
    'Prezzi e date 2026 del whale watching verso Skjervøy e degli igloo di Lyngen North',
    'Telefono diretto della guardia medica di Tromsø (vale il 116 117)',
    'Coordinate del terminal di Prostneset e del Villmarkssenter: non in mappa',
    'Periodo esatto del viaggio, nomi di hotel e ristoranti: non annotati',
  ],
  consultate: 'Consultate il 2 dicembre 2026. Le escursioni cambiano prezzo durante la stagione: prima di pagare guarda sempre il sito dell\'operatore.',
  fonti: [
    ...fontiNorvegia,
    { id: 'fjellheisen', titolo: 'Fjellheisen, prezzi e orari', url: 'https://www.fjellheisen.no/en/' },
    { id: 'katedral-orari', titolo: 'Ishavskatedralen, orari di apertura', url: 'https://ishavskatedralen.no/en/besok/apningstider/' },
    { id: 'katedral-vt', titolo: 'Visit Tromsø, Cattedrale Artica', url: 'https://visittromso.no/arctic-cathedral' },
    { id: 'polaria', titolo: 'Polaria, informazioni pratiche', url: 'https://polaria.no/en/' },
    { id: 'polaria-vt', titolo: 'Visit Tromsø, biglietto Polaria', url: 'https://www.visittromso.no/entrance-ticket-polaria' },
    { id: 'polarmuseet', titolo: 'UiT, Polar Museum: pianifica la visita', url: 'https://en.uit.no/tmu/polarmuseet/planlegg' },
    { id: 'tromso-pass', titolo: 'Visit Tromsø, Tromsø Pass', url: 'https://www.visittromso.no/about-visit-tromso/tromso-pass' },
    { id: 'aurora-vt', titolo: 'Visit Tromsø, Northern Lights Chase by Minibus', url: 'https://www.visittromso.no/northern-lights-chase-minibus' },
    { id: 'husky-vt', titolo: 'Visit Tromsø, Husky Sled Ride (Tromsø Villmarkssenter)', url: 'https://visittromso.no/husky-sled-ride' },
    { id: 'renne-express', titolo: 'Visit Tromsø, Express Reindeer Feeding & Sámi Cultural Experience', url: 'https://www.visittromso.no/express-reindeer-feeding-sami-cultural-experience' },
    { id: 'renne-long', titolo: 'Visit Tromsø, Long Reindeer Sledding, Reindeer Feeding and Sami Culture', url: 'https://www.visittromso.no/long-reindeer-sledding-reindeer-feeding-and-sami-culture' },
    { id: 'unn', titolo: 'UNN, ospedale di Tromsø', url: 'https://unn.no/steder/unn-tromso' },
    { id: 'legevakt-tromso', titolo: 'Visit Tromsø, medici e farmacie', url: 'https://www.visittromso.no/no/lege-og-apotek' },
  ],
}
