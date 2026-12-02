import type { Guida } from './types'

/**
 * Guida PDF «Capitali baltiche in 9 giorni: Vilnius, Riga e Tallinn». Il racconto viene da
 * src/content/viaggi/61-capitali-baltiche.md e src/content/viaggi-dati/capitali-baltiche.ts.
 * Il markdown è ancora «in lavorazione»: il viaggio è fatto (con amici, a piedi e in bus),
 * ma mancano date, alloggi, ristoranti e ricordi. Qui le giornate sono raccontate in forma
 * impersonale, senza aneddoti.
 *
 * Verifica del 2 dicembre 2026:
 * - Ingresso, emergenze, ambasciate e sicurezza: Viaggiare Sicuri, schede Lituania (agg. 24/6/2026),
 *   Lettonia (18/11/2026) ed Estonia (20/11/2026).
 * - Orari e prezzi dai siti ufficiali: Museo di Trakai, Museo della città di Tallinn (Kiek in de Kök),
 *   Kumu, aeroporto di Vilnius. Prezzi di Gediminas, San Pietro, Jūrmala e Lux Express da fonti
 *   secondarie o dalle schede del sito: segnalati in `nonVerificato`.
 * Distanze su strada: OSRM su OpenStreetMap, traffico libero. Coordinate: OpenStreetMap,
 * riprese dalle schede destinazione del sito.
 */

export const guidaCapitaliBaltiche: Guida = {
  slug: 'capitali-baltiche',
  tripSlug: 'capitali-baltiche',
  paese: 'Lituania, Lettonia ed Estonia',
  titolo: 'Capitali baltiche',
  sottotitolo: 'Vilnius, Riga e Tallinn in nove giorni, da sud a nord in autobus: il castello sul lago di Trakai, l\'Art Nouveau di Riga, la spiaggia di Jūrmala e la città medievale di Tallinn.',
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    'Tre capitali in fila sulla carta, da sud a nord, con l\'autobus a fare da filo: Vilnius, Riga e Tallinn in nove giorni, con gli amici, a piedi in ogni città. Una gita fuori porta per le prime due, il castello sull\'isola di Trakai e la spiaggia di Jūrmala.',
    'Tre Paesi nell\'euro e in Schengen, ma tre lingue che non si capiscono fra loro: lituano e lettone sono lingue baltiche lontane parenti, l\'estone è ugrofinnico come il finlandese. Qui trovi le tratte con i tempi, i luoghi con indirizzo, orari e prezzi, i numeri di emergenza, che in Lettonia non sono tutti il 112, e le ambasciate.',
    'Ho ricontrollato tutto il 2 dicembre 2026. Alcuni prezzi trovati solo su fonti non ufficiali sono segnalati: controllali prima di pagare.',
  ],
  cosaInPiu: [
    'Una scheda per ogni tappa con km e tempi, luoghi con indirizzo, orari, biglietto e coordinate GPS',
    'Gli orari ufficiali per mese del castello di Trakai e del Kiek in de Kök, chiusi il lunedì in bassa stagione',
    'Dall\'aeroporto di Vilnius in treno con 0,90 €, a Tallinn il biglietto orario da 2 € con la carta',
    'Numeri di emergenza dei tre Paesi e ambasciate con i cellulari di reperibilità',
    'Le zone di confine con Russia e Bielorussia, fuori dal percorso',
    'Frasario in lituano, lettone ed estone',
  ],
  tappe: [
    { nome: 'Vilnius', gps: [54.6867, 25.2907], giorno: 'G1-G3', etichetta: 'destra' },
    { nome: 'Trakai', gps: [54.6525, 24.93306], giorno: 'G3', etichetta: 'sinistra' },
    { nome: 'Riga', gps: [56.94714, 24.10692], giorno: 'G4-G6', etichetta: 'destra' },
    { nome: 'Jūrmala', gps: [56.97927, 23.81217], giorno: 'G6', etichetta: 'sinistra' },
    { nome: 'Tallinn', gps: [59.43735, 24.74521], giorno: 'G7-G9', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'Vilnius: la Città Vecchia, Gediminas e il Palazzo dei Granduchi',
      paginaSito: '/destinazioni/lituania/vilnius',
      racconto:
        'Dall\'aeroporto in treno o in bus fino alla Città Vecchia, barocca e patrimonio UNESCO dal 1994. Il primo pomeriggio via Pilies fino alla Porta dell\'Aurora, l\'unica rimasta delle mura, con la cappella della Madonna Nera, e Literatų gatvė, la via dei letterati. Il secondo giorno la Cattedrale, la salita alla Torre di Gediminas, il Palazzo dei Granduchi ai piedi della collina, i cortili dell\'Università e le chiese gotiche di Sant\'Anna e dei Bernardini.',
      tratte: [
        { da: 'Aeroporto di Vilnius (VNO)', a: 'Stazione di Vilnius', km: 6, minuti: 8, mezzo: 'treno LTG Link', nelMioViaggio: '10-20 minuti in treno o bus' },
      ],
      luoghi: [
        { nome: 'Porta dell\'Aurora (Aušros Vartai)', indirizzo: 'Aušros Vartų g. 12, Vilnius', biglietto: 'Libero', gps: [54.67431, 25.28956], nota: 'La cappella è un luogo di preghiera: si sale in silenzio e con abiti composti.', fonti: ['osm'] },
        { nome: 'Cattedrale di Vilnius', indirizzo: 'Katedros a. 1, Vilnius', biglietto: 'Libero; cripte solo con visita guidata', gps: [54.68589, 25.28779], fonti: ['osm'] },
        { nome: 'Torre di Gediminas', indirizzo: 'Arsenalo g. 5, Vilnius', biglietto: 'Torre 8 € e funicolare 2 € andata, 3 € andata e ritorno nel viaggio; il sito del Museo nazionale indica 5 € in una pagina non datata', web: 'lnm.lt', gps: [54.6867, 25.2907], nota: 'Si sale a piedi in pochi minuti o con la funicolare: il punto panoramico più alto sul centro.', fonti: ['lnm', 'osm'] },
        { nome: 'Palazzo dei Granduchi di Lituania', indirizzo: 'Katedros a. 4, Vilnius', orari: 'D\'estate lun-mer e dom 10-18, gio-sab 10-20; nel resto dell\'anno orari ridotti, di solito chiuso il lunedì', biglietto: 'Biglietto completo 16 €, singoli percorsi 4-10 € (scheda del sito)', web: 'valdovurumai.lt', gps: [54.68621, 25.28944], fonti: ['osm'] },
        { nome: 'Università di Vilnius, i cortili', indirizzo: 'Universiteto g. 3, Vilnius', orari: 'Lun-sab 9-18', biglietto: 'Pochi euro', web: 'vu.lt', gps: [54.68282, 25.28783], nota: 'Fondata nel 1579, tredici cortili collegati, con il campanile di San Giovanni.', fonti: ['osm'] },
        { nome: 'Chiese di Sant\'Anna e dei Bernardini', indirizzo: 'Maironio g. 8, Vilnius', biglietto: 'Libero', gps: [54.68302, 25.29321], fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Cepelinai', cosa: 'Grossi gnocchi di patate ripieni di carne, il piatto lituano: meglio a pranzo che a cena. D\'estate la šaltibarščiai, zuppa fredda di barbabietola', stato: 'usato', fonti: [] },
        { nome: 'Mercato coperto di Halės', cosa: 'Banchi di prodotti locali a cinque minuti dalla Porta dell\'Aurora, meglio la mattina', indirizzo: 'Pylimo g. 58, Vilnius', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Vilnius, tre notti nella Città Vecchia o appena fuori (hotel non annotato): da lì si fa tutto a piedi.',
      nota: 'In Lituania i biglietti dei bus urbani si comprano con le app Trafi o m.Ticket; a bordo i controlli ci sono.',
      costiNoti: ['Treno aeroporto-stazione: 0,90 €', 'Torre di Gediminas: 8 € più la funicolare (dal viaggio)'],
    },
    {
      numero: 3,
      titolo: 'Užupis e il castello sull\'isola di Trakai',
      paginaSito: '/destinazioni/lituania/trakai',
      racconto:
        'La mattina a Užupis, il quartiere che dal 1997 si è proclamato repubblica indipendente, con la costituzione di 41 articoli incisa su targhe in decine di lingue in via Paupio. Nel primo pomeriggio il treno o il bus per Trakai, l\'antica capitale del Granducato: il castello gotico in mattoni rossi sull\'isola del lago Galvė, il ponte di legno, il museo e la torre. Con il tempo buono una barca a remi per vederlo dall\'acqua, poi i kibinai caraimi in via Karaimų e il rientro a Vilnius la sera.',
      tratte: [
        { da: 'Vilnius', a: 'Trakai', km: 29, minuti: 33, mezzo: 'treno regionale o bus', nelMioViaggio: 'circa 35 minuti' },
      ],
      luoghi: [
        { nome: 'Muro della Costituzione di Užupis', indirizzo: 'Paupio g., Vilnius', biglietto: 'Libero', gps: [54.68063, 25.29543], nota: 'Il 1° aprile il quartiere festeggia la sua «indipendenza».', fonti: ['osm'] },
        { nome: 'Castello dell\'isola di Trakai', indirizzo: 'Kęstučio g. 4, Trakai (museo)', orari: 'Maggio-settembre tutti i giorni 10-19; marzo, aprile, ottobre e novembre 10-18, chiuso il lunedì; dicembre-febbraio 10-18, chiuso lunedì e martedì', biglietto: '14 € da aprile a settembre, 12 € da ottobre a marzo; biglietto combinato con il castello della penisola 17 € (scheda del sito)', telefono: '+370 528 55297', web: 'trakaimuziejus.lt', gps: [54.6525, 24.93306], nota: 'Ultimo ingresso mezz\'ora prima della chiusura. Serve mezza giornata, trasporti compresi.', fonti: ['trakai', 'osm'] },
        { nome: 'Quartiere caraimo e kenesa', indirizzo: 'Karaimų g., Trakai', biglietto: 'Libero', gps: [54.64733, 24.93374], nota: 'I caraimi furono portati qui dal granduca Vytautas nel Trecento. La kenesa, al civico 30, di solito si vede da fuori.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Kibinai', cosa: 'Fagottini caraimi ripieni di carne, nei locali di via Karaimų', indirizzo: 'Karaimų g., Trakai', stato: 'usato', fonti: [] },
      ],
      dormire: 'Rientro a Vilnius.',
      nota: 'Fuori stagione orari ridotti e due giorni di chiusura al castello: guarda il calendario prima di andare. Sul lago tira vento anche d\'estate.',
      costiNoti: ['Castello dell\'isola: 12-14 € secondo la stagione', 'Barca a remi: 8-15 € l\'ora (dal viaggio)'],
    },
    {
      numero: 4,
      fino: 5,
      titolo: 'In bus a Riga: Città Vecchia, Art Nouveau e Mercato Centrale',
      paginaSito: '/destinazioni/lettonia/riga',
      racconto:
        'Quattro ore di bus fino a Riga, l\'ultima lungo il Golfo. L\'autostazione è accanto al Mercato Centrale, a pochi minuti dalla Città Vecchia. Il pomeriggio Piazza del Duomo, la Casa delle Teste Nere, la Porta Svedese, la Casa del Gatto e, oltre il canale, il Monumento alla Libertà. Il giorno dopo il quartiere Art Nouveau lungo Alberta iela ed Elizabetes iela, con il museo al civico 12, poi i padiglioni del Mercato Centrale, ricavati da hangar per dirigibili, e la sera la torre di San Pietro.',
      tratte: [
        { da: 'Vilnius, autostazione', a: 'Riga, autostazione internazionale', km: 300, minuti: 240, mezzo: 'bus Lux Express o compagnia equivalente', nelMioViaggio: 'circa 4 ore' },
      ],
      luoghi: [
        { nome: 'Casa delle Teste Nere', indirizzo: 'Rātslaukums 7, Riga', orari: 'Tutti i giorni 10-17, con chiusure in alcune date', biglietto: '10 € (scheda del sito)', web: 'melngalvjunams.lv', gps: [56.94714, 24.10692], fonti: ['osm'] },
        { nome: 'Cattedrale e Piazza del Duomo', indirizzo: 'Doma laukums 1, Riga', web: 'doms.lv', gps: [56.94911, 24.10474], nota: 'Programma dei concerti d\'organo sul sito.', fonti: ['osm'] },
        { nome: 'Chiesa di San Pietro, la torre', indirizzo: 'Reformācijas laukums 1, Riga', biglietto: '9 €, biglietti in vendita fino alle 17', gps: [56.9475, 24.10944], nota: 'Ascensore fino alla piattaforma, sulla Città Vecchia e la Daugava.', fonti: ['osm'] },
        { nome: 'Museo dell\'Art Nouveau', indirizzo: 'Alberta iela 12, Riga', orari: '10-18, chiuso il lunedì', biglietto: '9 €, solo interni 6 € (scheda del sito)', web: 'jugendstils.riga.lv', gps: [56.95961, 24.10852], nota: 'Un appartamento borghese d\'epoca. Le facciate della via sono di Mihails Eizenšteins, padre del regista Ėjzenštejn.', fonti: ['osm'] },
        { nome: 'Mercato Centrale (Centrāltirgus)', indirizzo: 'Nēģu iela 7, Riga', biglietto: 'Libero', gps: [56.94433, 24.11321], nota: 'Aperto tutti i giorni, meglio la mattina: pesce affumicato del Baltico, formaggi e pane di segale nero.', fonti: ['osm'] },
        { nome: 'Monumento alla Libertà', indirizzo: 'Brīvības bulvāris, Riga', biglietto: 'Libero', gps: [56.95151, 24.11338], fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Banchi del Mercato Centrale', cosa: 'Pesce affumicato, rupjmaize (pane nero di segale), formaggi', indirizzo: 'Nēģu iela 7', stato: 'usato', fonti: [] },
        { nome: 'Balsamo Nero di Riga', cosa: 'Liquore d\'erbe: meglio in un cocktail o nel tè caldo che liscio', stato: 'usato', fonti: [] },
      ],
      dormire: 'Riga, tre notti nella Città Vecchia (hotel non annotato); in alternativa il quartiere Art Nouveau, appena fuori dalle mura.',
      nota: 'Viaggiare Sicuri segnala rapine e aggressioni in passato in alcuni locali notturni della Città Vecchia: attenzione di sera, e controlla sempre il conto.',
      costiNoti: ['Bus Vilnius-Riga: 15-25 € (dal viaggio)', 'Torre di San Pietro: 9 €'],
    },
    {
      numero: 6,
      titolo: 'Jūrmala e l\'ultimo giro per Riga',
      paginaSito: '/destinazioni/lettonia/jurmala',
      racconto:
        'In treno fino a Majori, il centro di Jūrmala: 32 km di sabbia bianca sul Golfo di Riga, villeggiatura degli zar e poi dei dirigenti sovietici, con le ville di legno Art Nouveau e Art Déco nelle vie dietro Jomas iela. Bagno solo da giugno ad agosto. Nel tardo pomeriggio di nuovo a Riga, per i Tre Fratelli in via Mazā Pils.',
      tratte: [
        { da: 'Riga, stazione centrale', a: 'Majori (Jūrmala)', km: 22, minuti: 32, mezzo: 'treno Vivi', nelMioViaggio: '30-35 minuti' },
      ],
      luoghi: [
        { nome: 'Spiaggia di Majori', indirizzo: 'Jūrmala, Majori', biglietto: 'Libera', gps: [56.97927, 23.81217], nota: 'Chi entra a Jūrmala in auto paga un pedaggio; il treno evita il problema. D\'estate nel weekend le spiagge si riempiono.', fonti: ['osm'] },
        { nome: 'Jomas iela', indirizzo: 'Jomas iela, Jūrmala', gps: [56.97366, 23.80492], nota: 'La via pedonale di Majori: i caffè nelle laterali costano meno.', fonti: ['osm'] },
        { nome: 'I Tre Fratelli (Trīs brāļi)', indirizzo: 'Mazā Pils iela 17-21, Riga', biglietto: 'Facciate libere; dentro c\'è il Museo dell\'Architettura', gps: [56.95035, 24.10429], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Riga.',
      nota: 'I treni per Jūrmala partono almeno ogni mezz\'ora; la sera controlla l\'ultimo rientro sull\'app Vivi.',
      costiNoti: ['Treno Riga-Majori: 1,50 € in biglietteria, 1,43 € online'],
    },
    {
      numero: 7,
      fino: 8,
      titolo: 'In bus a Tallinn: la Città Vecchia e Toompea',
      paginaSito: '/destinazioni/estonia/tallinn',
      racconto:
        'Quattro ore e mezza di bus fino a Tallinn, poi tram o mezz\'ora a piedi fino alla Porta di Viru. La sera la Piazza del Municipio, con il municipio del 1404 e la farmacia Raeapteek, fra le più antiche d\'Europa ancora aperte; d\'estate fa buio verso le dieci. Il giorno dopo Toompea, la città alta: il castello sede del parlamento, la cattedrale Alexander Nevsky, le terrazze di Kohtuotsa e Patkuli. Nel pomeriggio le mura e le torri, con la Kiek in de Kök, e la chiesa di Sant\'Olaf.',
      tratte: [
        { da: 'Riga, autostazione internazionale', a: 'Tallinn, autostazione', km: 312, minuti: 270, mezzo: 'bus Lux Express o compagnia equivalente', nelMioViaggio: '4-4h30' },
      ],
      luoghi: [
        { nome: 'Piazza del Municipio (Raekoja plats)', indirizzo: 'Raekoja plats 1, Tallinn', orari: 'Da settembre a maggio il municipio solo su appuntamento e la torre chiusa; d\'estate aperti', biglietto: 'Piazza libera; municipio 7 €, municipio e torre 12 € (scheda del sito)', web: 'raekoda.tallinn.ee', gps: [59.43735, 24.74521], fonti: ['osm'] },
        { nome: 'Farmacia del Municipio (Raeapteek)', indirizzo: 'Raekoja plats 11, Tallinn', orari: 'Lun-sab 10-18, pausa 13.30-14', biglietto: 'Libero per chi visita da solo', web: 'raeapteek.ee', gps: [59.43773, 24.74594], fonti: ['osm'] },
        { nome: 'Cattedrale Alexander Nevsky', indirizzo: 'Lossi plats 10, Tallinn', biglietto: 'Libero, abiti composti', gps: [59.43575, 24.73932], fonti: ['osm'] },
        { nome: 'Terrazze di Kohtuotsa e Patkuli', indirizzo: 'Kohtu 12 e Patkuli trepid, Toompea', biglietto: 'Libero', gps: [59.43773, 24.74221], nota: 'Kohtuotsa è spesso affollata, Patkuli più tranquilla.', fonti: ['osm'] },
        { nome: 'Kiek in de Kök e le torri', indirizzo: 'Komandandi tee 2, Tallinn', orari: 'Ottobre-aprile mar-dom 11-18, chiuso il lunedì; maggio-settembre tutti i giorni 11-18', biglietto: 'Museo completo 16 €; quattro torri (Kiek in de Kök, Torre della Fanciulla, Marstal, Torre della Porta) 12 €; passaggi dei bastioni 10 €', telefono: '+372 5386 8873', web: 'linnamuuseum.ee', gps: [59.4347, 24.74127], fonti: ['kiek', 'osm'] },
        { nome: 'Chiesa di Sant\'Olaf (Oleviste)', indirizzo: 'Lai 50, Tallinn', orari: 'Piattaforma panoramica da aprile a fine ottobre, chiusa d\'inverno', web: 'oleviste.ee', gps: [59.44132, 24.7479], fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Kiluvõileib', cosa: 'Pane nero con spratti marinati, lo spuntino estone. D\'inverno la verivorst, sanguinaccio con mirtilli rossi', stato: 'usato', fonti: [] },
      ],
      dormire: 'Tallinn, due notti dentro le mura o vicino alla Porta di Viru (hotel non annotato). Kalamaja è l\'alternativa più residenziale.',
      nota: 'I ristoranti della Piazza del Municipio costano più di quelli nelle vie laterali. Nei giorni delle navi da crociera la città alta si riempie la mattina.',
      costiNoti: ['Bus Riga-Tallinn: 15-25 € (dal viaggio)', 'Quattro torri: 12 €'],
    },
    {
      numero: 9,
      titolo: 'Kadriorg, Telliskivi e la partenza',
      paginaSito: '/esperienze/estonia/tallinn-kadriorg-kumu',
      racconto:
        'La mattina il parco di Kadriorg, voluto nel 1718 da Pietro il Grande per Caterina I su progetto di Niccolò Michetti, con il palazzo barocco e il Kumu, il museo d\'arte estone. Nel primo pomeriggio Telliskivi Creative City, l\'ex area industriale e ferroviaria dietro la stazione Balti jaam, fra negozi, street art e birrifici. Poi il tram per l\'aeroporto, fra i più vicini al centro in Europa.',
      tratte: [
        { da: 'Città Vecchia', a: 'Kadriorg', km: 3, minuti: 10, mezzo: 'tram 1 o 3' },
        { da: 'Centro di Tallinn', a: 'Aeroporto di Tallinn (TLL)', km: 7, minuti: 20, mezzo: 'tram 4', nelMioViaggio: '15-20 minuti' },
      ],
      luoghi: [
        { nome: 'Kumu, museo d\'arte', indirizzo: 'Weizenbergi 34 / Valge 1, 10127 Tallinn', orari: 'Mar, mer e ven-dom 10-18, giovedì 10-20, chiuso il lunedì; biglietteria fino a mezz\'ora prima. Chiuso il 24, 25 e 31 dicembre', biglietto: '16 € (scheda del sito)', web: 'kumu.ekm.ee', gps: [59.43847, 24.79102], nota: 'Anche il Palazzo di Kadriorg è chiuso il lunedì; il parco è sempre aperto.', fonti: ['kumu', 'osm'] },
        { nome: 'Telliskivi Creative City', indirizzo: 'Telliskivi 60a, Tallinn', biglietto: 'Libero', gps: [59.43893, 24.72873], nota: 'Negozi e locali con orari propri; il sabato il più vivace.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Telliskivi', cosa: 'Street food e birrifici artigianali nei capannoni', indirizzo: 'Telliskivi 60a', stato: 'usato', fonti: [] },
      ],
      dormire: 'Nessun pernottamento.',
      nota: 'Sui mezzi di Tallinn si paga con la carta o il telefono a tutte le porte, dal maggio 2026: 2 € l\'ora, mai più di 5,50 € al giorno.',
      costiNoti: ['Kumu: 16 €', 'Tram per l\'aeroporto: 2 €'],
    },
  ],
  mappa: {
    percorso: ['Vilnius', 'Riga', 'Tallinn'],
    legenda: 'Linea piena: da Vilnius a Tallinn in autobus, con le gite di mezza giornata a Trakai e a Jūrmala.',
    notaTempi: 'Chilometri su strada stimati senza traffico (OSRM su OpenStreetMap). Bus e treni: tempi annotati nel viaggio e orari 2026 delle compagnie.',
    notaTempiFonti: ['osrm', 'lux'],
    scalaKm: 100,
  },
  primaDiPartire: [
    {
      titolo: 'Documenti e ingresso',
      righe: [
        { voce: 'Documento', valore: 'Carta d\'identità valida per l\'espatrio o passaporto, con scadenza oltre la durata del soggiorno. Nessun visto.', fonti: ['vs-lt', 'vs-lv', 'vs-ee'] },
        { voce: 'UE e Schengen', valore: 'Tutti e tre i Paesi sono nell\'UE, in Schengen e nell\'euro: niente controlli fra Lituania, Lettonia ed Estonia.' },
        { voce: 'EES ed ETIAS', valore: 'Il sistema EES registra solo i cittadini extra-UE: per gli italiani non cambia nulla. ETIAS non è ancora attivo.' },
        { voce: 'Farmaci', valore: 'In Estonia le regole sui medicinali sono più severe: per farmaci particolari, come i sonniferi, porta la confezione originale e la ricetta tradotta in inglese, con il principio attivo.', fonti: ['vs-ee'] },
      ],
    },
    {
      titolo: 'Salute e assicurazione',
      righe: [
        { voce: 'Tessera sanitaria', valore: 'Con la tessera europea (TEAM) le cure urgenti sono coperte come per i residenti, ticket a parte.', fonti: ['vs-lt', 'vs-ee'] },
        { voce: 'Strutture', valore: 'Buone in Estonia, sufficienti in Lituania; in Lettonia gli ospedali pubblici sono sotto la media UE. L\'Ambasciata a Riga pubblica un elenco di strutture.', fonti: ['vs-lt', 'vs-lv', 'vs-ee'] },
        { voce: 'Assicurazione', valore: 'Consigliata una polizza con spese mediche e rimpatrio, per le cliniche private.' },
        { voce: 'Vaccini', valore: 'Nessuno obbligatorio. Chi passa molto tempo nei boschi chieda al medico dell\'encefalite da zecche.' },
      ],
    },
    {
      titolo: 'Soldi, telefono, corrente, ora',
      righe: [
        { voce: 'Valuta', valore: 'Euro in tutti e tre i Paesi: Estonia dal 2011, Lettonia dal 2014, Lituania dal 2015.', fonti: ['vs-lt', 'vs-lv', 'vs-ee'] },
        { voce: 'Carte', valore: 'Carta e contactless quasi ovunque, mezzi pubblici compresi; contanti solo per i banchi più piccoli dei mercati.' },
        { voce: 'SIM', valore: 'Roaming UE incluso nella tariffa italiana: la SIM locale non serve.', fonti: ['vs-lt', 'vs-ee'] },
        { voce: 'Prefissi', valore: 'Lituania +370, Lettonia +371, Estonia +372.', fonti: ['vs-lt', 'vs-lv', 'vs-ee'] },
        { voce: 'Fuso', valore: 'Un\'ora avanti rispetto all\'Italia tutto l\'anno, anche con l\'ora legale.', fonti: ['vs-lt', 'vs-lv'] },
        { voce: 'Corrente', valore: '230 V, prese di tipo C ed F: le spine italiane a due poli sottili entrano, per quelle a tre poli in linea serve un adattatore.' },
      ],
    },
    {
      titolo: 'Clima e periodo',
      righe: [
        { voce: 'Quando andare', valore: 'Maggio-settembre, il periodo del viaggio. Giugno-agosto è il più caldo, con giornate fino a 17-19 ore di luce, ma anche il più caro. Bagno a Jūrmala solo d\'estate.' },
        { voce: 'Inverno', valore: 'In Lituania in media -4 °C con punte di -20; in Estonia inverni molto rigidi con neve e ghiaccio. Le città reggono, con i mercatini di Natale, ma le giornate sono cortissime e alcuni musei chiudono un giorno in più.', fonti: ['vs-lt', 'vs-ee'] },
      ],
    },
    {
      titolo: 'Muoversi',
      righe: [
        { voce: 'Fra le capitali', valore: 'Bus Lux Express, Ecolines e altre compagnie: Vilnius-Riga circa 4 ore, Riga-Tallinn 4-4h35, più corse al giorno, poltrone comode, prese e Wi-Fi. Online in anticipo costa meno.', fonti: ['lux'] },
        { voce: 'Vilnius', valore: 'Treno dall\'aeroporto alla stazione, 0,90 €, con l\'app LTG Link, online o alle macchinette; partenze dall\'aeroporto fra le 7.10 e le 19.20, non frequenti. Bus 3G e 88 con il biglietto urbano. Bolt per i taxi.', fonti: ['vno'] },
        { voce: 'Riga', valore: 'Treni Vivi per Jūrmala dalla stazione centrale, almeno ogni mezz\'ora.', fonti: ['jurmala'] },
        { voce: 'Tallinn', valore: 'Biglietto orario da 2 € pagando con la carta a tutte le porte, tetto giornaliero 5,50 €. Il tram 4 arriva all\'aeroporto.', fonti: ['tallinn-bus'] },
        { voce: 'Auto', valore: 'Non serve in nessuna tappa. Chi entra a Jūrmala in auto paga un pedaggio.' },
      ],
    },
    {
      titolo: 'Sicurezza',
      righe: [
        { voce: 'In generale', valore: 'Tre Paesi sicuri per gli standard europei. Borseggi nei centri storici, alla stazione e nei mercati, soprattutto a Tallinn.', fonti: ['vs-lt', 'vs-ee'] },
        { voce: 'Locali notturni', valore: 'A Riga cautela nei bar e nei club della Città Vecchia; a Tallinn segnalati casi di droghe nei drink: non lasciare il bicchiere incustodito.', fonti: ['vs-lv', 'vs-ee'] },
        { voce: 'Confini', valore: 'Prudenza vicino ai confini con Russia e Bielorussia; in Lettonia lo stato di emergenza vale nei distretti di confine. Questo itinerario non li tocca.', fonti: ['vs-lt', 'vs-lv', 'vs-ee'] },
        { voce: 'App di allerta', valore: 'In Lituania l\'app LT72, in Lettonia 112 Latvija, con le informazioni sulle emergenze.', fonti: ['vs-lt', 'vs-lv'] },
        { voce: 'Registrati', valore: 'Su dovesiamonelmondo.it o con l\'app Viaggiare Sicuri.' },
      ],
    },
    {
      titolo: 'Galateo e varianti',
      righe: [
        { voce: 'Chiese', valore: 'Spalle e gambe coperte nelle chiese ortodosse e alla Porta dell\'Aurora; nelle ortodosse il foulard per le donne è gradito.' },
        { voce: 'Lingue', valore: 'Non salutare in russo: si parla molto, ma per tanti è una questione delicata. L\'inglese va bene ovunque, soprattutto con i più giovani.' },
        { voce: 'Fiori', valore: 'Se porti fiori a qualcuno, in numero dispari: quelli pari sono per i funerali.' },
        { voce: 'Varianti', valore: 'Da Tallinn Helsinki è a due ore di traghetto; da Vilnius Kaunas in treno; da Riga Sigulda e il Parco del Gauja.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Lituania, emergenze', valore: '112 (polizia, ambulanza, vigili del fuoco)', fonti: ['vs-lt'] },
      { voce: 'Lettonia, emergenze', valore: '112 · ambulanza 113 · polizia 110', fonti: ['vs-lv'] },
      { voce: 'Lettonia, polizia turistica', valore: '+371 6718 1818 (inglese e russo)', fonti: ['vs-lv'] },
      { voce: 'Estonia, emergenze', valore: '112', fonti: ['vs-ee'] },
    ],
    ambasciata: [
      { nome: 'Ambasciata d\'Italia a Vilnius', cosa: 'Cellulare di emergenza fuori orario +370 682 62006', indirizzo: 'Žvejų g. 14A, LT-09310 Vilnius', telefono: '+370 5 212 0620 · consolare.vilnius@esteri.it', stato: 'ufficiale', avviso: 'Viaggiare Sicuri riporta la mail generale come ambasciata.vilnius@esteri.lt, probabile refuso: per le pratiche usa quella consolare.', fonti: ['vs-lt'] },
      { nome: 'Ambasciata d\'Italia a Riga', cosa: 'Cellulare per le emergenze +371 2927 3027', indirizzo: 'Teātra iela 9, LV-1050 Riga', telefono: '+371 6721 6069 · consolare.riga@esteri.it', web: 'ambriga.esteri.it', stato: 'ufficiale', fonti: ['vs-lv'] },
      { nome: 'Ambasciata d\'Italia a Tallinn', cosa: 'Cellulare di reperibilità fuori orario +372 516 5723', indirizzo: 'Vene 2, 15075 Tallinn', telefono: '+372 627 6160 · consolare.tallinn@esteri.it', web: 'ambtallinn.esteri.it', stato: 'ufficiale', fonti: ['vs-ee'] },
    ],
    ospedali: [
      { nome: 'Ospedale universitario Santaros klinikos', cosa: 'Vilnius, il grande ospedale universitario con pronto soccorso', indirizzo: 'Santariškių g. 2, Vilnius', stato: 'ufficiale', avviso: 'Indirizzo noto, non ricontrollato sul sito dell\'ospedale.', fonti: [] },
      { nome: 'Ospedale universitario Pauls Stradiņš', cosa: 'Riga, pronto soccorso', indirizzo: 'Pilsoņu iela 13, Riga', stato: 'ufficiale', avviso: 'Indirizzo noto, non ricontrollato. L\'Ambasciata a Riga pubblica un elenco di strutture sul suo sito.', fonti: ['vs-lv'] },
      { nome: 'Ospedale regionale della Estonia del Nord (PERH)', cosa: 'Tallinn, pronto soccorso', indirizzo: 'J. Sütiste tee 19, Tallinn', stato: 'ufficiale', avviso: 'Indirizzo noto, non ricontrollato sul sito dell\'ospedale.', fonti: [] },
    ],
  },
  contatti: [
    {
      gruppo: 'Trasporti',
      voci: [
        { nome: 'Lux Express', cosa: 'Bus Vilnius-Riga-Tallinn, biglietti online', web: 'luxexpress.eu', stato: 'non-provato', fonti: ['lux'] },
        { nome: 'LTG Link', cosa: 'Treni lituani: aeroporto di Vilnius e Trakai', web: 'ltglink.lt', stato: 'ufficiale', fonti: ['vno'] },
        { nome: 'Vivi', cosa: 'Treni lettoni, linea Riga-Jūrmala', web: 'vivi.lv', stato: 'ufficiale', fonti: ['jurmala'] },
        { nome: 'Trasporti di Tallinn', cosa: 'Biglietti e tariffe per turisti', web: 'tallinn.ee', stato: 'ufficiale', fonti: ['tallinn-bus'] },
      ],
    },
    {
      gruppo: 'Musei e informazioni',
      voci: [
        { nome: 'Museo storico di Trakai', cosa: 'Castelli dell\'isola e della penisola, museo caraimo', telefono: '+370 528 55297', web: 'trakaimuziejus.lt', stato: 'ufficiale', fonti: ['trakai'] },
        { nome: 'Museo della città di Tallinn', cosa: 'Kiek in de Kök, torri e bastioni', telefono: '+372 5386 8873', web: 'linnamuuseum.ee', stato: 'ufficiale', fonti: ['kiek'] },
        { nome: 'Ufficio turistico di Tallinn', cosa: 'Niguliste 2, Città Vecchia', telefono: '+372 645 7777', web: 'visittallinn.ee', stato: 'ufficiale', fonti: ['vs-ee'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Volo Italia-Vilnius e ritorno da Tallinn' },
      { voce: 'Bus Vilnius-Riga', costo: '15-25 €', nota: 'dal viaggio, secondo l\'anticipo' },
      { voce: 'Bus Riga-Tallinn', costo: '15-25 €', nota: 'dal viaggio' },
      { voce: 'Treno aeroporto di Vilnius', costo: '0,90 €' },
      { voce: 'Torre di Gediminas e funicolare', costo: '8 € + 2-3 €', nota: 'dal viaggio' },
      { voce: 'Castello di Trakai', costo: '12-14 €' },
      { voce: 'Treni per Trakai e Jūrmala', costo: 'pochi euro a tratta', nota: 'Jūrmala 1,43-1,50 €' },
      { voce: 'Torre di San Pietro a Riga', costo: '9 €' },
      { voce: 'Quattro torri di Tallinn', costo: '12 €' },
      { voce: 'Kumu', costo: '16 €' },
      { voce: 'Pasti', nota: 'pasto normale 8-18 € a testa (dal viaggio); Tallinn la più cara delle tre' },
      { voce: 'Alloggi, 8 notti', nota: 'giugno-agosto il periodo più caro nei centri storici' },
    ],
    nota: 'Si paga in euro in tutti e tre i Paesi. I prezzi «dal viaggio» sono quelli annotati nel viaggio; gli altri dai siti ufficiali o dalle schede del sito aggiornate al 2026.',
  },
  valigia: [
    { gruppo: 'Documenti', voci: ['Carta d\'identità valida per l\'espatrio o passaporto', 'Tessera sanitaria europea (TEAM)', 'Polizza con spese mediche', 'Biglietti dei bus fra le capitali', 'Questa guida'] },
    { gruppo: 'Vestiti', voci: ['Strati e giacca antivento anche d\'estate, per il lago di Trakai e la spiaggia', 'Scarpe comode per il selciato di Toompea e della Città Vecchia', 'Costume, se vai fra giugno e agosto', 'Abiti che coprono spalle e gambe per le chiese', 'D\'inverno piumino, berretto, guanti e scarpe antiscivolo'] },
    { gruppo: 'Tecnica', voci: ['Adattatore per prese C/F', 'Powerbank', 'App: Lux Express, LTG Link, Vivi, Bolt'] },
  ],
  lingua: {
    nome: 'Lituano, lettone ed estone',
    pronuncia: 'Tre lingue diverse: ogni frase è scritta in lituano · lettone · estone. Si legge quasi come si scrive. «š» è la «sc» di «scena», «ž» la «j» francese, «č» la «c» di «ciao»; in lettone la lineetta sopra la vocale la allunga; in estone «õ» è una vocale fra la «o» e la «e» e l\'accento cade sempre sulla prima sillaba. Nelle capitali l\'inglese basta.',
  },
  frasario: [
    {
      gruppo: 'Saluti e cortesia',
      frasi: [
        { it: 'Ciao, salve', loc: 'labas · sveiki · tere' },
        { it: 'Buongiorno', loc: 'laba diena · labdien · tere päevast' },
        { it: 'Grazie', loc: 'ačiū · paldies · aitäh' },
        { it: 'Per favore, prego', loc: 'prašau · lūdzu · palun' },
        { it: 'Scusi', loc: 'atsiprašau · atvainojiet · vabandage' },
        { it: 'Sì · No', loc: 'taip/ne · jā/nē · jah/ei' },
        { it: 'Arrivederci', loc: 'viso gero · uz redzēšanos · head aega' },
      ],
    },
    {
      gruppo: 'In giro',
      frasi: [
        { it: 'Quanto costa?', loc: 'kiek kainuoja? · cik maksā? · kui palju maksab?' },
        { it: 'Autostazione', loc: 'autobusų stotis · autoosta · bussijaam' },
        { it: 'Stazione dei treni', loc: 'geležinkelio stotis · dzelzceļa stacija · raudteejaam' },
        { it: 'Città Vecchia', loc: 'Senamiestis · Vecrīga · Vanalinn' },
      ],
    },
    {
      gruppo: 'A tavola',
      frasi: [
        { it: 'Il conto, per favore', loc: 'sąskaitą, prašau · rēķinu, lūdzu · arve, palun' },
        { it: 'Acqua', loc: 'vanduo · ūdens · vesi' },
        { it: 'Birra', loc: 'alus · alus · õlu' },
        { it: 'Salute!', loc: 'į sveikatą! · priekā! · terviseks!' },
      ],
    },
    {
      gruppo: 'Emergenze',
      frasi: [
        { it: 'Aiuto!', loc: 'padėkite! · palīgā! · appi!' },
        { it: 'Ospedale', loc: 'ligoninė · slimnīca · haigla' },
        { it: 'Farmacia', loc: 'vaistinė · aptieka · apteek' },
        { it: 'Polizia', loc: 'policija · policija · politsei' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'vienas · viens · üks' },
    { it: '2', loc: 'du · divi · kaks' },
    { it: '3', loc: 'trys · trīs · kolm' },
    { it: '4', loc: 'keturi · četri · neli' },
    { it: '5', loc: 'penki · pieci · viis' },
    { it: '10', loc: 'dešimt · desmit · kümme' },
    { it: '20', loc: 'dvidešimt · divdesmit · kakskümmend' },
    { it: '100', loc: 'šimtas · simts · sada' },
  ],
  pagineSito: [
    { titolo: 'Il viaggio: Capitali baltiche in 9 giorni', path: '/viaggi/capitali-baltiche' },
    { titolo: 'Vilnius', path: '/destinazioni/lituania/vilnius' },
    { titolo: 'Trakai', path: '/destinazioni/lituania/trakai' },
    { titolo: 'Riga', path: '/destinazioni/lettonia/riga' },
    { titolo: 'Jūrmala', path: '/destinazioni/lettonia/jurmala' },
    { titolo: 'Tallinn', path: '/destinazioni/estonia/tallinn' },
  ],
  nonVerificato: [
    'Prezzo 2026 della Torre di Gediminas e della funicolare: il viaggio dice 8 € più 2-3 €, una pagina non datata del Museo nazionale dice 5 €',
    'Prezzi 2026 del castello di Trakai e del biglietto combinato: il listino ufficiale in PDF non era leggibile; valgono le cifre della scheda del sito (14/12 €, combinato 17 €). Orari per mese verificati sul sito',
    'Orari e prezzi di Lux Express: solo da rivenditori online, tempi 4-4h35, prezzi da circa 15-25 €',
    'Torre di San Pietro a Riga (9 €), treno per Jūrmala (1,43-1,50 €): solo da fonti turistiche',
    'Prezzi del Palazzo dei Granduchi, della Casa delle Teste Nere, del Museo dell\'Art Nouveau, del municipio di Tallinn e del Kumu: dalle schede del sito aggiornate al 2026, non ricontrollati',
    'Treno Vilnius-Trakai: prezzo e orari non trovati, da controllare sull\'app LTG Link',
    'Indirizzi dei pronto soccorso di Vilnius, Riga e Tallinn: noti, non ricontrollati sui siti degli ospedali',
    'Date del viaggio, hotel e ristoranti usati: non annotati',
  ],
  consultate: 'Consultate il 2 dicembre 2026. Prezzi e orari dei bus cambiano spesso: prima di pagare, guarda sempre la fonte ufficiale.',
  fonti: [
    { id: 'vs-lt', titolo: 'Viaggiare Sicuri, scheda Lituania (agg. 24/6/2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/LTU.json' },
    { id: 'vs-lv', titolo: 'Viaggiare Sicuri, scheda Lettonia (agg. 18/11/2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/LVA.json' },
    { id: 'vs-ee', titolo: 'Viaggiare Sicuri, scheda Estonia (agg. 20/11/2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/EST.json' },
    { id: 'vno', titolo: 'Aeroporto di Vilnius, treno per la città', url: 'https://vilnius-airport.lt/en/?p=7242' },
    { id: 'lnm', titolo: 'Museo nazionale della Lituania, biglietti', url: 'https://lnm.lt/senasvetaine/en/admission/' },
    { id: 'trakai', titolo: 'Museo storico di Trakai, orari', url: 'https://trakaimuziejus.lt/en/' },
    { id: 'lux', titolo: 'Omio, bus Lux Express Riga-Tallinn (orari e prezzi)', url: 'https://www.omio.com/buses/riga/tallinn' },
    { id: 'jurmala', titolo: 'Live Riga, andare a Jūrmala da Riga', url: 'https://www.liveriga.com/en/14947-visiting-jurmala-from-riga' },
    { id: 'kiek', titolo: 'Museo della città di Tallinn, Kiek in de Kök: informazioni per i visitatori', url: 'https://linnamuuseum.ee/en/kiek-in-de-kok/visitor-info/' },
    { id: 'kumu', titolo: 'Kumu, museo d\'arte', url: 'https://kumu.ekm.ee/en/' },
    { id: 'tallinn-bus', titolo: 'Comune di Tallinn, biglietti per i turisti', url: 'https://www.tallinn.ee/est/pilet/Ticket-information-for-tourists' },
    { id: 'osm', titolo: 'OpenStreetMap (coordinate)', url: 'https://www.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM su dati OpenStreetMap (distanze e tempi, traffico libero)', url: 'https://router.project-osrm.org' },
  ],
}
