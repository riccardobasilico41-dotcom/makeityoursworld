import type { Guida } from './types'
import {
  ambasciataParigi,
  consolati,
  fontiFrancia,
  frasarioFrancese,
  linguaFrancese,
  numeriFrancese,
  numeriFrancia,
} from './lotti/francia-comune'

/**
 * Guida PDF «Il Tour du Mont Blanc in 9 giorni». Il racconto viene da
 * src/content/viaggi/47-tour-du-mont-blanc.md e da viaggi-dati/tour-du-mont-blanc.ts.
 * Il markdown dichiara i passaggi in prima persona «bozza da rileggere»: qui il
 * racconto è in forma impersonale, senza ricordi aggiunti.
 *
 * Regole, prezzi, numeri e contatti verificati sul web il 2/12/2026 (Viaggiare
 * Sicuri, sito ufficiale del TMB, gestori degli impianti, ospedali, UDSC svizzero),
 * con le fonti in fondo. I blocchi francesi vengono da lotti/francia-comune.ts.
 * Chilometri a piedi: router pedonale su OpenStreetMap dove ha restituito il
 * sentiero, altrimenti la lunghezza abituale della tappa; tempi di cammino indicativi.
 */

export const guidaTourDuMontBlanc: Guida = {
  slug: 'tour-du-mont-blanc',
  tripSlug: 'tour-du-mont-blanc',
  paese: 'Francia · Italia · Svizzera',
  titolo: 'Il Tour du Mont Blanc',
  sottotitolo: "Nove giorni a piedi attorno al massiccio, da Les Houches a Chamonix passando per Courmayeur e Champex-Lac. Rifugi, colli, bus di rientro, soccorso e numeri utili nei tre Paesi.",
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    "Il Tour du Mont Blanc gira attorno al massiccio più alto delle Alpi in circa centosettanta chilometri, tra Francia, Italia e Svizzera. Non è tecnico, ma le tappe sono lunghe e i dislivelli seri: 800-900 metri di salita al giorno sono la norma.",
    "Due cose fissano il ritmo: i rifugi, da prenotare con mesi di anticipo, e i temporali del pomeriggio. Ogni giorno si parte presto per essere al posto tappa prima del primo pomeriggio.",
    "Questa guida segue le nove tappe del viaggio in senso antiorario. Per ogni giorno ci sono chilometri e tempi di cammino, i colli, i servizi nei paesi, i bus per accorciare e le cose da sapere sui rifugi. Poi le regole dei tre Paesi: documenti, soldi, telefono, soccorso in montagna, ospedali, consolati.",
    "Due novità del 2026 cambiano la preparazione: le prenotazioni della rete ufficiale per l'estate 2027 hanno aperto il 15 ottobre 2026, non a gennaio, e il rifugio della Croix du Bonhomme è chiuso per lavori. Controlla tutto sui siti ufficiali prima di pagare.",
  ],
  cosaInPiu: [
    'Nove schede di tappa con chilometri, tempi di cammino, colli e quote, servizi e bus per accorciare',
    'Quando e dove si prenotano i rifugi della rete ufficiale (apertura 15 ottobre per la stagione dopo) e cosa cambia con la chiusura della Croix du Bonhomme',
    'Il soccorso in montagna nei tre Paesi: gratuito in Francia, ticket in Valle d\'Aosta per gli interventi non giustificati, a pagamento in Svizzera',
    'Franchi svizzeri, roaming fuori UE e franchigia doganale di 150 CHF al passaggio in Svizzera',
    'Ospedali di Chamonix, Aosta e Martigny, consolati di Lione e Ginevra, PGHM e Office de Haute Montagne',
    'Skyway e Aiguille du Midi con i prezzi 2026, budget, lista per lo zaino, frasario francese',
  ],
  tappe: [
    { nome: 'Les Houches', gps: [45.8908, 6.7992], giorno: 'G1', etichetta: 'sinistra' },
    { nome: 'Les Contamines', gps: [45.8217, 6.7275], giorno: 'G1-2', etichetta: 'sinistra' },
    { nome: 'Les Chapieux', gps: [45.6969, 6.7368], giorno: 'G2-3', etichetta: 'sinistra' },
    { nome: 'Col de la Seigne', gps: [45.7543, 6.8058], giorno: 'G3', etichetta: 'sotto' },
    { nome: 'Rifugio Elisabetta', gps: [45.7553, 6.838], giorno: 'G3', etichetta: 'sotto' },
    { nome: 'Courmayeur', gps: [45.7967, 6.9725], giorno: 'G4', etichetta: 'sotto' },
    { nome: 'Rifugio Bonatti', gps: [45.84698, 7.03339], giorno: 'G5', etichetta: 'destra' },
    { nome: 'Grand Col Ferret', gps: [45.8786, 7.0731], giorno: 'G6', etichetta: 'destra' },
    { nome: 'La Fouly', gps: [45.933, 7.096], giorno: 'G6-7', etichetta: 'destra' },
    { nome: 'Champex-Lac', gps: [46.03, 7.115], giorno: 'G7', etichetta: 'destra' },
    { nome: 'Trient', gps: [46.057, 6.996], giorno: 'G8', etichetta: 'sopra' },
    { nome: 'Col de Balme', gps: [46.0303, 6.9621], giorno: 'G8', etichetta: 'destra' },
    { nome: 'Tré-le-Champ', gps: [45.99502, 6.92786], giorno: 'G8-9', etichetta: 'destra' },
    { nome: 'Lac Blanc', gps: [45.98262, 6.88886], giorno: 'G9', etichetta: 'sinistra' },
    { nome: 'Chamonix', gps: [45.9231, 6.87], giorno: 'G9', etichetta: 'sinistra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Les Houches, partenza',
      paginaSito: '/destinazioni/francia/montagne-francesi',
      racconto:
        "Si parte da Les Houches, a pochi minuti da Chamonix, verso Les Contamines-Montjoie. La prima tappa sale al Col de Voza, a circa 1.650 metri, e scende verso Bionnassay e il fondovalle. Chi vuole risparmiare la prima salita prende la funivia di Bellevue; chi ha gambe sceglie la variante del Col de Tricot, più dura, con il ponte sospeso sotto il ghiacciaio di Bionnassay. Molta discesa: il primo giorno dice subito se lo zaino è troppo pesante, e qui c'è ancora un paese con i negozi.",
      tratte: [
        { da: 'Chamonix', a: 'Les Houches', km: 8, minuti: 9, mezzo: 'treno Mont-Blanc Express o bus', nelMioViaggio: '10-15 minuti con i mezzi' },
        { da: 'Les Houches', a: 'Les Contamines (Col de Voza)', km: 16, minuti: 390, mezzo: 'a piedi', nelMioViaggio: 'sei-sette ore, di più con il Col de Tricot' },
      ],
      luoghi: [
        { nome: 'Col de Voza', gps: [45.87686, 6.7614], nota: 'Circa 1.650 m. In alternativa la funivia di Bellevue da Les Houches (prezzi e date di apertura da controllare).', fonti: ['osm'] },
        { nome: 'Les Contamines-Montjoie', gps: [45.8217, 6.7275], nota: 'Negozi e bancomat: fai scorta di contanti prima dei rifugi più isolati.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Les Contamines-Montjoie o dintorni (rifugio, gîte o albergo: nomi non annotati nel viaggio).',
      nota: "Con la carta d'ospite data da alloggi e campeggi il treno tra Servoz e Vallorcine (Les Houches compreso) è gratuito; i bus Chamonix Mobilité invece sono solo scontati.",
    },
    {
      numero: 2,
      titolo: 'Col du Bonhomme e Les Chapieux',
      paginaSito: '/destinazioni/francia/montagne-francesi',
      racconto:
        "La tappa dei primi grandi panorami. Da Les Contamines si sale presto lungo l'antica strada romana oltre Notre-Dame de la Gorge, si passa dal Refuge de la Balme, circa 1.700 metri, l'ultima sosta prima dei colli, poi tra pascoli e laghetti fino al Col du Bonhomme, circa 2.330 metri. Poco sopra c'è il Col de la Croix du Bonhomme, il punto più alto della giornata; da lì si scende a Les Chapieux, oppure si resta in quota per il Col des Fours, più esposto. La parte alta è quella dove il tempo cambia più in fretta: conviene esserci entro la tarda mattinata. A inizio estate sotto i colli restano nevai ripidi, duri al mattino.",
      tratte: [{ da: 'Les Contamines', a: 'Les Chapieux (Col du Bonhomme)', km: 18, minuti: 450, mezzo: 'a piedi', nelMioViaggio: 'sette-otto ore, oltre mille metri di salita' }],
      luoghi: [
        { nome: 'Notre-Dame de la Gorge', gps: [45.7934, 6.7202], nota: 'Chiesa barocca a fine strada, inizio della salita.', fonti: ['osm'] },
        { nome: 'Refuge de la Balme', gps: [45.7574, 6.7110], web: 'montourdumontblanc.com', nota: 'Circa 1.700 m, a metà salita. Con la Croix du Bonhomme chiusa è l\'ultimo punto per mangiare e riempire le borracce prima di Les Chapieux. Ha anche posti letto (circa 40) per spezzare la tappa; nel 2026 era aperto dal 13 giugno al 14 settembre.', fonti: ['tmb-balme', 'osm'] },
        { nome: 'Refuge de la Croix du Bonhomme', gps: [45.72209, 6.7173], nota: 'Chiuso per una ristrutturazione completa dal 17 agosto 2026, riapertura prevista nel 2029. Niente pausa al rifugio, niente posti letto: la sosta si fa più in basso, al Refuge de la Balme.', fonti: ['croix-bonhomme', 'ffcam-cb'] },
        { nome: 'Les Chapieux', gps: [45.6969, 6.7368], nota: 'Piccolo villaggio con pochi posti letto: si prenotano con largo anticipo, come i rifugi.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Les Chapieux (nomi delle strutture non annotati nel viaggio). Per spezzare la tappa: Refuge de la Balme, prenotabile sul sito ufficiale del TMB.',
      nota: 'Il Col des Fours è da evitare con nebbia o neve. Con la Croix du Bonhomme chiusa, la variante alta resta senza punto di appoggio.',
    },
    {
      numero: 3,
      titolo: 'Col de la Seigne, ingresso in Italia',
      paginaSito: '/destinazioni/francia/montagne-francesi',
      racconto:
        "Da Les Chapieux si risale la valle verso la Ville des Glaciers e il rifugio des Mottets, poi un traverso a tornanti porta al Col de la Seigne, circa 2.520 metri, confine con l'Italia. Dal colle si vede tutto il versante sud del massiccio. Si scende al Rifugio Elisabetta e alla piana del Lago Combal, in Val Veny, dove il paesaggio diventa largo e verde. Il colle va fatto nelle prime ore, con la luce ancora laterale e le cime libere.",
      tratte: [{ da: 'Les Chapieux', a: 'Rifugio Elisabetta (Col de la Seigne)', km: 15, minuti: 420, mezzo: 'a piedi', nelMioViaggio: 'sei-otto ore secondo dove si dorme in Val Veny' }],
      luoghi: [
        { nome: 'Refuge des Mottets', web: 'montourdumontblanc.com', nota: 'Sulla rete ufficiale; per il 2027 apertura dal 10 giugno al 20 settembre.', fonti: ['tmb-mottets'] },
        { nome: 'Col de la Seigne', gps: [45.7543, 6.8058], nota: 'Circa 2.520 m, confine Francia-Italia.', fonti: ['osm'] },
        { nome: 'Rifugio Elisabetta', gps: [45.7553, 6.838], nota: 'Tra i più richiesti del versante italiano: da prenotare tra i primi.', fonti: ['osm'] },
        { nome: 'Lago Combal (Val Veny)', gps: [45.77, 6.854], nota: "D'estate un bus collega il fondo della Val Veny a Courmayeur: utile se il meteo peggiora. Orari sul sito Arriva.", fonti: ['osm', 'arriva'] },
      ],
      mangiare: [],
      dormire: 'Rifugio Elisabetta o un altro posto tappa della Val Veny.',
      nota: 'Da qui sei in Italia: emergenze 112, euro, roaming UE.',
    },
    {
      numero: 4,
      titolo: 'Courmayeur',
      paginaSito: '/destinazioni/italia/sciare-in-italia',
      racconto:
        "Dalla Val Veny il sentiero sale verso il Col Checrouit e la Maison Vieille, con la vista sul ghiacciaio del Miage, poi una discesa ripida porta in paese. Chi vuole risparmiare le ginocchia usa il bus della valle. Il pomeriggio serve per le cose pratiche: bucato, spesa, contanti, calze nuove. Con il cielo limpido si sale con la Skyway a Punta Helbronner, sopra i 3.400 metri; con le nuvole basse meglio tenerla come riserva.",
      tratte: [{ da: 'Rifugio Elisabetta', a: 'Courmayeur (Maison Vieille)', km: 17, minuti: 360, mezzo: 'a piedi' }],
      luoghi: [
        { nome: 'Skyway Monte Bianco', indirizzo: "Strada Statale 26 dir., Pontal d'Entrèves, Courmayeur", biglietto: 'Andata e ritorno Courmayeur-Punta Helbronner 63 € in alta stagione (agosto), 59 € in bassa; tariffe valide fino al 1/11/2026', web: 'montebianco.com', gps: [45.83754, 6.94086], nota: 'Chiusure per manutenzione in primavera e a novembre: controlla il calendario.', fonti: ['skyway', 'osm'] },
        { nome: 'Courmayeur', gps: [45.7967, 6.9725], nota: "Farmacie, negozi di montagna, supermercati e bancomat: l'ultima occasione comoda prima della Svizzera.", fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Courmayeur, la scelta più ampia del giro; in agosto va prenotato.',
      costiNoti: ['Skyway andata e ritorno 59-63 € (tariffe fino al 1/11/2026)'],
    },
    {
      numero: 5,
      titolo: 'Rifugio Bonatti',
      paginaSito: '/destinazioni/francia/montagne-francesi',
      racconto:
        "Da Courmayeur una salita ripida nel bosco porta al Rifugio Bertone, circa 2.000 metri: meglio farla con il fresco. Da lì il tratto più bello del versante italiano, a mezza costa sul Mont de la Saxe, quasi in piano, con le Grandes Jorasses e il Dente del Gigante davanti tutta la mattina. Chi vuole di più sale alla Tête de la Tronche. Il Bonatti, circa 2.025 metri, guarda dritto sulla Val Ferret: si arriva nel primo pomeriggio e si resta fuori a guardare la luce sulle Jorasses.",
      tratte: [{ da: 'Courmayeur', a: 'Rifugio Bonatti (via Bertone)', km: 13, minuti: 330, mezzo: 'a piedi', nelMioViaggio: 'cinque-sei ore, il grosso della salita nelle prime due' }],
      luoghi: [
        { nome: 'Rifugio Bertone', gps: [45.8053, 6.9806], fonti: ['osm'] },
        { nome: 'Rifugio Walter Bonatti', web: 'rifugiobonatti.it', gps: [45.84698, 7.03339], nota: "Si riempie mesi prima. Il sito ufficiale prende le prenotazioni con un modulo. Se è pieno si dorme in Val Ferret e si sale in giornata.", fonti: ['bonatti', 'refuges-info'] },
      ],
      mangiare: [],
      dormire: 'Rifugio Bonatti (o Val Ferret se pieno).',
      nota: "Un bus estivo percorre la Val Ferret e permette di accorciare. Nel 2024 la corsa Val Ferret costava 2,20 € (fonte Arriva; tariffe 2026 da controllare).",
    },
    {
      numero: 6,
      titolo: 'Grand Col Ferret, in Svizzera',
      paginaSito: '/destinazioni/francia/montagne-francesi',
      racconto:
        "Dal Bonatti si scende in fondo alla Val Ferret, ad Arnouvaz, e da lì parte la salita che passa vicino al Rifugio Elena e arriva al Grand Col Ferret, circa 2.540 metri, confine tra Italia e Svizzera. Il versante è esposto e senza ripari: con un temporale in arrivo non è un posto dove stare, va passato entro la tarda mattinata. Dall'altra parte la discesa è lunga e dolce, tra gli alpeggi di La Peule e il villaggio di Ferret, fino a La Fouly, sotto la parete del Mont Dolent.",
      tratte: [{ da: 'Rifugio Bonatti', a: 'La Fouly (Grand Col Ferret)', km: 20, minuti: 390, mezzo: 'a piedi', nelMioViaggio: 'sei-sette ore, circa 800 m di salita' }],
      luoghi: [
        { nome: 'Grand Col Ferret', gps: [45.8786, 7.0731], nota: 'Circa 2.540 m, confine Italia-Svizzera. Nessun rifugio sul colle.', fonti: ['osm'] },
        { nome: 'La Fouly', gps: [45.933, 7.096], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'La Fouly (nomi non annotati nel viaggio).',
      nota: "In Svizzera: franchi, emergenze 112 o 144, e roaming non compreso nelle tariffe UE. In molti posti accettano euro ma il resto arriva in franchi.",
    },
    {
      numero: 7,
      titolo: 'La Fouly, Champex-Lac',
      paginaSito: '/destinazioni/francia/montagne-francesi',
      racconto:
        "La tappa più tranquilla, per recuperare. Il sentiero segue il torrente lungo la valle tra boschi e villaggi come Praz-de-Fort e Issert, case di legno e fiori alle finestre. L'ultima ora sale nel bosco e sbuca su Champex, paese di villeggiatura su un lago a circa 1.470 metri. Si arriva presto: il pomeriggio è per il lago, a piedi, in barca a remi o in acqua per chi regge il freddo. La tappa del giorno dopo è la più lunga.",
      tratte: [{ da: 'La Fouly', a: 'Champex-Lac', km: 15, minuti: 270, mezzo: 'a piedi', nelMioViaggio: 'quattro-cinque ore' }],
      luoghi: [
        { nome: 'Champex-Lac', gps: [46.03, 7.115], nota: 'Negozi, ristoranti, alberghi e posti tappa; in alta stagione si riempie.', fonti: ['osm'] },
        { nome: 'Bus TMR Orsières-Champex (linea 271)', web: 'tmrsa.ch', nota: "Chi ha problemi può fare il tratto in bus via Orsières. Linea tutto l'anno; orari 2026 su sbb.ch.", fonti: ['tmr-271'] },
      ],
      mangiare: [],
      dormire: 'Champex-Lac.',
    },
    {
      numero: 8,
      titolo: 'Trient, Col de Balme, rientro in Francia',
      paginaSito: '/destinazioni/francia/montagne-francesi',
      racconto:
        "Per non fare di questa giornata una maratona di otto-dieci ore, il tratto Champex-Trient si fa con i mezzi: bus per Orsières, treno per Martigny e il bus estivo che sale al Col de la Forclaz e a Trient. A piedi resta la parte più bella. Da Trient si risale tra boschi e pascoli fino al Col de Balme, circa 2.190 metri, confine con la Francia: qui riappaiono di colpo il Monte Bianco e la valle di Chamonix. La discesa verso Le Tour o Tré-le-Champ è facile ma lunga.",
      tratte: [
        { da: 'Champex-Lac', a: 'Orsières', km: 10, minuti: 17, mezzo: 'bus TMR 271' },
        { da: 'Orsières', a: 'Martigny', km: 19, minuti: 25, mezzo: 'treno St-Bernard Express' },
        { da: 'Martigny', a: 'Trient (Col de la Forclaz)', km: 19, minuti: 30, mezzo: 'bus estivo' },
        { da: 'Trient', a: 'Le Tour (Col de Balme)', km: 11, minuti: 330, mezzo: 'a piedi', nelMioViaggio: 'cinque-sei ore' },
      ],
      luoghi: [
        { nome: 'Col de la Forclaz', gps: [46.058, 7.001], nota: "Il bus estivo Forclaz-Trient (TMR) ha un orario 2026 pubblicato a maggio; il tratto Martigny-Châtelard gira tutto l'anno. Controlla la sera prima su sbb.ch.", fonti: ['tmr-forclaz', 'trient-bus'] },
        { nome: 'Col de Balme', gps: [46.0303, 6.9621], nota: 'Circa 2.190 m, confine Svizzera-Francia.', fonti: ['osm'] },
        { nome: 'Le Tour', gps: [45.999, 6.942], nota: 'Gli impianti di Le Tour accorciano la discesa, quando aperti.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Tré-le-Champ, Le Tour o Argentière (nomi non annotati).',
      nota: "Chi ha un giorno in più fa anche Champex-Trient a piedi, per l'alpeggio di Bovine o, solo con tempo sicuro, per la Fenêtre d'Arpette, la variante più dura del giro.",
    },
    {
      numero: 9,
      titolo: 'Lac Blanc e Chamonix',
      paginaSito: '/destinazioni/francia/montagne-francesi',
      racconto:
        "L'ultima tappa chiude l'anello sul versante delle Aiguilles Rouges, di fronte al Monte Bianco. Da Tré-le-Champ il sentiero classico supera scale e passerelle metalliche sulla roccia fino al Lac Blanc, circa 2.350 metri, dove l'acqua riflette tutta la catena. Si scende alla Flégère e a Chamonix a piedi o in funivia. Chi ha mezza giornata la tiene per l'Aiguille du Midi, presto, prima che le nuvole si formino sulle cime. Le scale non sono difficili; chi soffre di vertigini le aggira passando dalla Flégère.",
      tratte: [{ da: 'Tré-le-Champ', a: 'Chamonix (Lac Blanc, Flégère)', km: 15, minuti: 390, mezzo: 'a piedi', nelMioViaggio: 'sei-sette ore scendendo a piedi' }],
      luoghi: [
        { nome: 'Lac Blanc', gps: [45.98262, 6.88886], nota: 'Nelle ore centrali è affollato: arrivaci presto.', fonti: ['osm'] },
        { nome: 'La Flégère', gps: [45.96, 6.88729], nota: 'Funivia per scendere a Chamonix (Les Praz); orari stagionali.', fonti: ['osm'] },
        { nome: 'Aiguille du Midi', indirizzo: "100 place de l'Aiguille du Midi, 74400 Chamonix-Mont-Blanc", biglietto: 'Andata e ritorno in vetta da 60,20 a 83 € secondo data e fascia oraria', web: 'montblancnaturalresort.com', gps: [45.91821, 6.87018], nota: "Prenotazione dell'orario obbligatoria. Chiusa a fine autunno, riapertura il 19 dicembre. Parcheggio del Grépon a pagamento.", fonti: ['aiguille', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Chamonix, fine del giro.',
      costiNoti: ['Aiguille du Midi andata e ritorno 60,20-83 €'],
    },
  ],
  mappa: {
    percorso: ['Les Houches', 'Les Contamines', 'Les Chapieux', 'Col de la Seigne', 'Rifugio Elisabetta', 'Courmayeur', 'Rifugio Bonatti', 'Grand Col Ferret', 'La Fouly', 'Champex', 'Trient', 'Col de Balme', 'Tré-le-Champ', 'Lac Blanc', 'Chamonix'],
    legenda: "Linea piena: l'anello in senso antiorario. Tra Champex e Trient il viaggio usa bus e treno via Orsières e Martigny.",
    notaTempi: "Chilometri a piedi: router pedonale su OpenStreetMap dove ha seguito il sentiero, altrimenti lunghezza abituale della tappa. I minuti sono tempi di cammino indicativi senza soste, presi dal viaggio: con dislivello, meteo e zaino cambiano molto. Tratte in auto, bus e treno: OSRM, traffico libero.",
    notaTempiFonti: ['osrm', 'osrm-foot'],
    scalaKm: 10,
  },
  primaDiPartire: [
    {
      titolo: 'Rifugi e prenotazioni',
      righe: [
        { voce: 'Quando prenotare', valore: "Sul sito ufficiale del TMB le prenotazioni della stagione 2027 hanno aperto il 15 ottobre 2026. Si prenotano solo le strutture dell'associazione dei gestori; le altre direttamente. Prima le tappe con meno posti (Les Chapieux, Elisabetta, Bonatti), poi il resto.", fonti: ['tmb-apertura'] },
        { voce: 'Date di apertura', valore: 'Molti rifugi aprono a giugno e chiudono a metà settembre: a inizio e fine stagione controlla le date di ogni struttura.', fonti: ['tmb-apertura', 'tmb-mottets'] },
        { voce: 'Croix du Bonhomme', valore: 'Chiuso per ristrutturazione dal 17 agosto 2026, riapertura prevista nel 2029.', fonti: ['croix-bonhomme', 'ffcam-cb'] },
        { voce: 'Regole nuove in Francia', valore: "Per il tratto francese (Vallorcine-Les Contamines) è in discussione dalla primavera 2027 l'obbligo di prenotare ogni notte, con aree bivacco a pagamento e controlli. Non ancora confermato a dicembre 2026.", fonti: ['alltrails-2027'] },
        { voce: 'In rifugio', valore: 'Mezza pensione, cena a orario fisso, camerate, sacco lenzuolo obbligatorio, silenzio presto. Molti rifugi accettano solo contanti.' },
      ],
    },
    {
      titolo: 'Documenti e salute',
      righe: [
        { voce: 'Documento', valore: "Carta d'identità valida per l'espatrio o passaporto. Francia e Svizzera sono nello spazio Schengen: nessun visto. In Svizzera non vale la CIE scaduta con proroga su foglio separato.", fonti: ['vs-fra', 'vs-che'] },
        { voce: 'Tessera sanitaria (TEAM)', valore: 'Vale in Francia e in Svizzera, ma non copre tutto: in Francia resta a carico il 20%, in Svizzera ci sono franchigia e ticket e il trasporto in elicottero è coperto al 50% solo se salvavita.', fonti: ['vs-fra', 'vs-che'] },
        { voce: 'Assicurazione', valore: 'Serve una polizza con spese mediche, rimpatrio e ricerca e soccorso in montagna: in Svizzera il soccorso è fatto da enti privati e può costare fino a 5.000 franchi l\'ora.', fonti: ['vs-che'] },
        { voce: 'Zecche', valore: 'Nei boschi svizzeri fino a circa 1.000 metri: controlla gambe e caviglie la sera.', fonti: ['vs-che'] },
        { voce: 'Dove Siamo nel Mondo', valore: "Registra il viaggio su dovesiamonelmondo.it o nell'app Viaggiare Sicuri.", fonti: ['vs-fra'] },
      ],
    },
    {
      titolo: 'Soccorso in montagna',
      righe: [
        { voce: 'Francia', valore: "Il soccorso in montagna dei reparti dello Stato (PGHM, CRS) è gratuito per la persona soccorsa; restano a carico le spese ospedaliere. Chiama il 112.", fonti: ['ffme-secours', 'chamonix-secours'] },
        { voce: 'Valle d\'Aosta', valore: "Recupero con ricovero gratuito; l'elicottero per un escursionista illeso, bloccato o non attrezzato paga un ticket (800 € secondo le fonti giornalistiche, da verificare sulla delibera regionale). Emergenze 112.", fonti: ['vda-ticket'] },
        { voce: 'Svizzera', valore: "A pagamento. Rega 1414, ambulanza 144. La quota di sostenitore Rega (da 40 CHF) permette a Rega di condonare i costi a sua discrezione, senza obbligo; nel Vallese intervengono spesso Air Zermatt e Air-Glaciers.", fonti: ['rega', 'vs-che'] },
        { voce: 'Prima di salire', valore: "Meteo e stato dei sentieri all'Office de Haute Montagne di Chamonix (gratuito, tutto l'anno). Lascia sempre il programma al rifugio.", fonti: ['ohm'] },
      ],
    },
    {
      titolo: 'Soldi e confini',
      righe: [
        { voce: 'Valute', valore: 'Euro in Francia e Italia, franco svizzero in Svizzera. Il 2/12/2026 1 € valeva 0,9223 CHF (BCE).', fonti: ['cambio'] },
        { voce: 'Contanti', valore: 'Preleva a Les Contamines, Courmayeur e Champex: molti rifugi non hanno il POS o la linea.' },
        { voce: 'Dogana svizzera', valore: 'Entrando in Svizzera la franchigia di valore è di 150 CHF a persona al giorno: oltre, l\'IVA si paga sull\'intero valore. Con lo zaino da trekking non è un problema, ma vale per formaggi e souvenir.', fonti: ['bazg-franchigia'] },
        { voce: 'Rientro in Italia', valore: 'Per gli acquisti fatti in Svizzera la franchigia è di 300 € a persona via terra (430 € in aereo).', fonti: ['adm'] },
      ],
    },
    {
      titolo: 'Telefono, corrente, ora',
      righe: [
        { voce: 'Roaming', valore: 'In Francia e Italia tariffa di casa. La Svizzera è fuori dal roaming UE: controlla la tua offerta prima del Grand Col Ferret.', fonti: ['roaming-ue'] },
        { voce: 'Prefissi', valore: 'Francia +33, Svizzera +41. Per chiamare l\'Italia 0039.', fonti: ['vs-che'] },
        { voce: 'Corrente', valore: 'Francia: prese E. Svizzera: prese J, la spina italiana piccola a due poli entra, la Schuko spesso no. Porta un adattatore.', fonti: ['prese-fr'] },
        { voce: 'Fuso', valore: 'Stessa ora dell\'Italia in tutti e tre i Paesi; ora legale dall\'ultima domenica di marzo all\'ultima di ottobre.', fonti: ['vs-che'] },
      ],
    },
    {
      titolo: 'Arrivare e tornare',
      righe: [
        { voce: 'Da Ginevra', valore: 'Aeroporto di Ginevra a Chamonix circa 90 km, 1h15-1h40. Bus diretti, navette condivise o transfer privati. Non prendere l\'ultimo bus della sera: con un volo in ritardo resti a terra.', fonti: ['osrm'] },
        { voce: 'Dall\'Italia', valore: 'Torino o Milano Malpensa per chi parte da Courmayeur, 2-3 ore.' },
        { voce: 'Valle di Chamonix', valore: "La carta d'ospite dà il treno gratuito tra Servoz e Vallorcine e sconti sui bus Chamonix Mobilité.", fonti: ['carte-hote'] },
        { voce: 'Orari svizzeri', valore: 'Bus e treni del Vallese su sbb.ch: controlla la sera prima.' },
      ],
    },
    {
      titolo: 'Clima e varianti',
      righe: [
        { voce: 'Quando', valore: 'Da metà giugno a metà settembre; settembre il mese migliore. A giugno nevai sotto i colli alti. Luglio e agosto i più affollati.' },
        { voce: 'Temporali', valore: 'Regolari e violenti nel pomeriggio: partenza all\'alba, colli entro la tarda mattinata.' },
        { voce: 'Varianti', valore: 'Col de Tricot (G1), Col des Fours (G2), Tête de la Tronche (G5), Fenêtre d\'Arpette (G8): solo con tempo sicuro.' },
        { voce: 'Estensioni', valore: 'Vallée Blanche con guida (in inverno), Vanoise o Écrins (4-7 giorni), GR20 in Corsica come viaggio a sé.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      ...numeriFrancia,
      { voce: 'PGHM Chamonix (soccorso in montagna)', valore: '+33 4 50 53 16 89', fonti: ['ohm'] },
      { voce: 'Italia, numero unico', valore: '112 (attivo in Valle d\'Aosta)', fonti: ['vda-112'] },
      { voce: 'Svizzera, numero unico · polizia · ambulanza', valore: '112 · 117 · 144', fonti: ['vs-che'] },
      { voce: 'Svizzera, Rega · Air-Glaciers', valore: '1414 (dall\'estero +41 333 333 333) · 1415', fonti: ['rega', 'vs-che'] },
    ],
    ambasciata: [
      { ...consolati.lione, cosa: 'Competente per Savoia e Alta Savoia (Chamonix, Les Contamines, Les Chapieux)' },
      ambasciataParigi,
      { nome: 'Consolato Generale d\'Italia a Ginevra', cosa: 'Svizzera romanda; verifica sul sito la competenza per il Vallese', indirizzo: 'Rue Charles Galland 14, 1206 Ginevra', telefono: '+41 22 839 67 44 · emergenze +41 79 325 39 78 · consolato.ginevra@esteri.it', web: 'consginevra.esteri.it', stato: 'ufficiale', fonti: ['vs-che'] },
      { nome: 'Ambasciata d\'Italia a Berna, Cancelleria consolare', cosa: 'Svizzera', indirizzo: 'Willadingweg 23, 3006 Berna', telefono: '+41 31 390 10 10 · emergenze +41 79 670 79 31 · berna.consolare@esteri.it', web: 'ambberna.esteri.it', stato: 'ufficiale', fonti: ['vs-che'] },
    ],
    ospedali: [
      { nome: 'Hôpitaux du Mont-Blanc, sito di Chamonix', cosa: 'Chamonix; il pronto soccorso in alta stagione può essere aperto solo di giorno (8-20), altrimenti Sallanches', indirizzo: '509 route des Pèlerins, 74400 Chamonix-Mont-Blanc', telefono: '+33 4 50 53 84 00', gps: [45.91407, 6.86241], stato: 'ufficiale', avviso: 'Orari del pronto soccorso variabili: chiama prima, o il 15.', fonti: ['hop-chamonix'] },
      { nome: 'Ospedale regionale Umberto Parini', cosa: 'Aosta, pronto soccorso per il versante italiano', indirizzo: 'Viale Ginevra 3, 11100 Aosta', telefono: '+39 0165 5431 (centralino)', stato: 'ufficiale', fonti: ['ausl-vda'] },
      { nome: 'Hôpital du Valais, Hôpital de Martigny', cosa: 'Martigny; pronto soccorso tutti i giorni 7-19, la notte 144', indirizzo: 'Avenue de la Fusion 27, 1920 Martigny', telefono: '+41 27 603 90 00', stato: 'ufficiale', avviso: 'Telefono da elenco non ufficiale; orario del pronto soccorso dal Cantone.', fonti: ['vs-urgences', 'martigny-h'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Organizzare il giro',
      voci: [
        { nome: 'Tour du Mont-Blanc, sito ufficiale', cosa: 'Prenotazione dei rifugi e gîte della rete, consigli e FAQ', web: 'montourdumontblanc.com', stato: 'ufficiale', fonti: ['tmb-apertura'] },
        { nome: 'Office de Haute Montagne (La Chamoniarde)', cosa: 'Meteo, condizioni dei sentieri, consigli gratuiti', indirizzo: "190 place de l'Église, Maison de la Montagne, 74400 Chamonix", telefono: '+33 4 50 53 22 08', web: 'chamonix.com', stato: 'ufficiale', fonti: ['ohm'] },
        { nome: 'Arriva Valle d\'Aosta', cosa: 'Bus di Courmayeur, Val Ferret e (d\'estate) Val Veny', web: 'aosta.arriva.it', stato: 'ufficiale', fonti: ['arriva'] },
        { nome: 'TMR, Transports de Martigny et Régions', cosa: 'Bus Orsières-Champex, Martigny-Forclaz-Trient, treno St-Bernard Express', web: 'tmrsa.ch', stato: 'ufficiale', fonti: ['tmr-271', 'tmr-forclaz'] },
      ],
    },
    {
      gruppo: 'Impianti',
      voci: [
        { nome: 'Skyway Monte Bianco', cosa: 'Courmayeur-Punta Helbronner', web: 'montebianco.com', stato: 'non-provato', fonti: ['skyway'] },
        { nome: 'Compagnie du Mont-Blanc', cosa: 'Aiguille du Midi, Flégère, Montenvers', web: 'montblancnaturalresort.com', stato: 'non-provato', fonti: ['aiguille'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Mezza pensione in rifugio o posto tappa', nota: 'la voce principale, ogni notte; prezzo per struttura sul sito ufficiale' },
      { voce: 'Trasferimento bagagli', nota: 'a pagamento, disponibile su gran parte del giro' },
      { voce: 'Assicurazione con soccorso in montagna' },
      { voce: 'Bus Ginevra-Chamonix', costo: 'circa 15-30 €', nota: 'dal viaggio, non verificato' },
      { voce: 'Bus e treno Champex-Orsières-Martigny-Trient', nota: 'in franchi, su sbb.ch' },
      { voce: 'Skyway Monte Bianco andata e ritorno', costo: '59-63 €' },
      { voce: 'Aiguille du Midi andata e ritorno', costo: '60,20-83 €' },
      { voce: 'Sostegno Rega (facoltativo)', costo: 'da 40 CHF' },
    ],
    nota: 'Budget indicativo della scheda del sito, a persona e al giorno con mezza pensione: 70-90 € in camerata, 100-140 € medio, oltre 200 € con alberghi nei paesi e trasporto bagagli.',
    cambio: 'Cambio di riferimento: 1 € = 0,9223 CHF (BCE, 2/12/2026). 10 CHF sono circa 10,85 €.',
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documenti e soldi', voci: ["Carta d'identità valida per l'espatrio o passaporto", 'Tessera sanitaria (TEAM)', 'Polizza con spese mediche e soccorso in montagna', 'Conferme dei rifugi stampate', 'Contanti in euro e qualche franco', 'Questa guida stampata'] },
    { gruppo: 'Zaino', voci: ['Zaino da 30-40 litri con coprizaino', 'Sacco lenzuolo (obbligatorio)', 'Bastoncini', 'Borraccia o sacca da 2 litri', 'Frontale', 'Kit di primo soccorso e cerotti per vesciche', 'Tappi per le orecchie (camerate)'] },
    { gruppo: 'Vestiti', voci: ['Scarponi già rodati', 'Giacca e pantaloni impermeabili', 'Pile o piumino leggero', 'Guanti e berretto anche in agosto', 'Due cambi tecnici', 'Ciabatte per il rifugio (spesso fornite)'] },
    { gruppo: 'Tecnica e salute', voci: ['Crema solare alta e occhiali da sole', 'Adattatore per prese svizzere (tipo J)', 'Power bank', 'Mappe offline del giro', 'Repellente per zecche'] },
  ],
  lingua: linguaFrancese,
  frasario: [
    ...frasarioFrancese,
    {
      gruppo: 'In montagna',
      frasi: [
        { it: 'Ho una prenotazione', loc: "j'é ün rezervasiõ", scritto: "J'ai une réservation" },
        { it: 'Mezza pensione', loc: 'dömi-pãsiõ', scritto: 'Demi-pension' },
        { it: 'Il sentiero per…', loc: 'lö sãtié pur…', scritto: 'Le sentier pour…' },
        { it: 'Il colle è innevato?', loc: 'lö kol è ãnejé?', scritto: 'Le col est enneigé ?' },
        { it: 'Che tempo farà domani?', loc: 'kel tã fera-t-il dömẽ?', scritto: 'Quel temps fera-t-il demain ?' },
        { it: 'Temporale', loc: 'oraj', scritto: 'Orage' },
        { it: 'Acqua potabile?', loc: 'o potabl?', scritto: 'Eau potable ?' },
      ],
    },
  ],
  numeri: numeriFrancese,
  pagineSito: [
    { titolo: 'Il viaggio: il Tour du Mont Blanc in 9 giorni', path: '/viaggi/tour-du-mont-blanc' },
    { titolo: 'Camminare in montagna in Francia', path: '/destinazioni/francia/montagne-francesi' },
    { titolo: 'Il Tour du Mont Blanc, la scheda esperienza', path: '/esperienze/francia/tour-du-mont-blanc' },
    { titolo: 'La Mer de Glace', path: '/esperienze/francia/mer-de-glace' },
  ],
  nonVerificato: [
    'Nomi dei rifugi e degli alloggi usati nel viaggio: non annotati',
    'Prezzi 2027 della mezza pensione nei singoli rifugi (Elisabetta, Bonatti, Les Chapieux, Champex)',
    'Orari e tariffe estate 2026-2027 dei bus Val Veny e Val Ferret (ultima tariffa trovata: 2024)',
    'Orari completi Martigny-Forclaz-Trient e Orsières-Champex per l\'estate 2027',
    'Prezzi dei bus Ginevra-Chamonix e della funivia di Bellevue',
    'Importo attuale del ticket valdostano per l\'elisoccorso senza ricovero (800 € da fonti giornalistiche)',
    'Se la quota Rega copra gli interventi nel Vallese fatti da Air Zermatt o Air-Glaciers',
    "Obbligo di prenotazione notturna sul tratto francese dal 2027: proposta, non ancora confermata",
    'Coordinate di colli e villaggi: punti indicativi presi sulla mappa OpenStreetMap, non dal geocoder (servizio non raggiungibile durante la verifica)',
    'Tariffe Skyway dopo il 1/11/2026',
  ],
  consultate: 'Consultate il 2 dicembre 2026. Rifugi, bus e impianti cambiano ogni stagione: prima di pagare guarda sempre la fonte ufficiale.',
  fonti: [
    ...fontiFrancia,
    { id: 'vs-che', titolo: 'Viaggiare Sicuri, scheda Svizzera (agg. 19/8/2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/CHE.json' },
    { id: 'osrm-foot', titolo: 'Router pedonale OSRM su OpenStreetMap (FOSSGIS)', url: 'https://routing.openstreetmap.de' },
    { id: 'tmb-apertura', titolo: 'Tour du Mont-Blanc, apertura delle prenotazioni 2027', url: 'https://www2.montourdumontblanc.com/en/actualites/when-refuge-bookings-open-for-the-season' },
    { id: 'tmb-mottets', titolo: 'Tour du Mont-Blanc, Refuge des Mottets', url: 'https://www2.montourdumontblanc.com/en/refuges/refuge-des-mottets' },
    { id: 'tmb-balme', titolo: 'Tour du Mont-Blanc, Refuge de la Balme', url: 'https://montourdumontblanc.com/en/refuges/refuge-de-la-balme' },
    { id: 'croix-bonhomme', titolo: 'FFRandonnée, chiusura del Refuge de la Croix du Bonhomme', url: 'https://www.ffrandonnee.fr/s-informer/actualites/le-refuge-de-la-croix-du-bonhomme-bientot-ferme-pour-travaux-de-renovation' },
    { id: 'ffcam-cb', titolo: 'FFCAM, ristrutturazione della Croix du Bonhomme', url: 'https://don.ffcam.fr/en/renovation-of-the-croix-du-bonhomme-mountain-hut-ffcam/' },
    { id: 'alltrails-2027', titolo: 'AllTrails, cosa può cambiare sul TMB nel 2027', url: 'https://www.alltrails.com/blog/planning-to-hike-the-tour-du-mont-blanc-in-2027-heres-what-might-change-and-why' },
    { id: 'refuges-info', titolo: 'Refuges.info, Rifugio Walter Bonatti', url: 'https://www.refuges.info/point/6905' },
    { id: 'bonatti', titolo: 'Rifugio Walter Bonatti, sito ufficiale', url: 'https://www.rifugiobonatti.it/en/' },
    { id: 'skyway', titolo: 'Skyway Monte Bianco, tariffe', url: 'https://montebianco.skiperformance.com/en/support/prices' },
    { id: 'aiguille', titolo: 'Montblanc Natural Resort, Aiguille du Midi', url: 'https://aiguilledumidi.montblancnaturalresort.com/' },
    { id: 'arriva', titolo: 'Arriva Valle d\'Aosta, Courmayeur Mont Blanc', url: 'https://aosta.arriva.it/en/?p=19582' },
    { id: 'tmr-271', titolo: 'TMR, orario linea 12.271 Orsières-Champex', url: 'https://tp-info.ch/sites/default/files/fap/2023/pdf/12.271.pdf' },
    { id: 'tmr-forclaz', titolo: 'TMR, orario bus estate 2026 Forclaz-Finhaut', url: 'https://www.tmrsa.ch/app/uploads/2026/05/flyerA4_horaire_bus_ete_2026_forclaz_finhaut.pdf' },
    { id: 'trient-bus', titolo: 'Vallée du Trient, bus e navetta di Trient', url: 'https://valleedutrient.ch/fr/bus-et-navette-de-trient-fp457' },
    { id: 'carte-hote', titolo: "Chamonix, carta d'ospite", url: 'https://en.chamonix.com/la-carte-d-hote' },
    { id: 'ohm', titolo: 'Chamonix, Office de Haute Montagne', url: 'https://en.chamonix.com/infos-et-services/offices-de-tourisme/office-de-haute-montagne' },
    { id: 'ffme-secours', titolo: 'FFME, organizzazione dei soccorsi in montagna', url: 'https://www.ffme.fr/wp-content/uploads/2019/06/organisation-secours.pdf' },
    { id: 'chamonix-secours', titolo: 'Comune di Chamonix, gratuità del soccorso in montagna (2025)', url: 'https://www.chamonix.fr/wp-content/uploads/2025/03/cp-beauvau-de-la-securite-civile-le-maire-de-chamonix-appelle-a-maintenir-la-gratuite-des-secours-en-montagne.pdf' },
    { id: 'vda-ticket', titolo: 'Montagna.tv, chi paga il soccorso alpino', url: 'https://www.montagna.tv/223952/sempre-piu-interventi-del-soccorso-alpino-ma-chi-paga/' },
    { id: 'vda-112', titolo: 'Regione Piemonte, NUE 112 (CUR condivisa con la Valle d\'Aosta)', url: 'https://www.regione.piemonte.it/web/temi/sanita/accesso-ai-servizi-sanitari/numero-emergenza-unico-europeo-112' },
    { id: 'rega', titolo: 'Rega, regolamento dei sostenitori', url: 'https://www.rega.ch/fileadmin/seiteninhalt/3_Rega-Goenner/1_Goenner_werden/Rega_Goennerbestimmungen_2022_IT.pdf' },
    { id: 'bazg-franchigia', titolo: 'UDSC (dogana svizzera), franchigia di valore di 150 franchi', url: 'https://www.bazg.admin.ch/it/imposta-sul-valore-aggiunto-limite-di-franchigia-secondo-il-valore-di-150-franchi' },
    { id: 'adm', titolo: 'Agenzia Dogane e Monopoli, Carta doganale del viaggiatore', url: 'https://www.adm.gov.it/portale/carta-doganale-viaggiatore' },
    { id: 'cambio', titolo: 'Frankfurter (dati BCE), EUR/CHF 2/12/2026', url: 'https://api.frankfurter.dev/v1/2026-12-02?from=EUR&to=CHF' },
    { id: 'hop-chamonix', titolo: 'Office de tourisme de Chamonix, Hôpitaux du Mont-Blanc', url: 'https://en.chamonix.com/plan-my-stay/usual-information-services/health-emergencies/hopitaux-du-mont-blanc-chamonix' },
    { id: 'ausl-vda', titolo: 'AUSL Valle d\'Aosta, carta dei servizi MECAU', url: 'https://www.ausl.vda.it/Media/AUSL/Hierarchy/7/720/18_CARTA_DEI_SERVIZI_MECAU_REV_OTT_2025.pdf' },
    { id: 'vs-urgences', titolo: 'Canton Vallese, urgenze', url: 'https://vs.ch/urgences' },
    { id: 'martigny-h', titolo: 'OneDoc, Hôpital de Martigny', url: 'https://www.onedoc.ch/en/hospital/martigny/eszn/hopital-du-valais-hopital-de-martigny-chvr' },
  ],
}
