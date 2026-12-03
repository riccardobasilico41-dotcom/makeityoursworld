import type { Guida } from './types'
import { guidaIndonesia as id } from './indonesia-itinerario'

/**
 * Guida PDF «Sumatra e Mentawai». Il racconto viene da src/content/viaggi/82-sumatra-mentawai.md
 * e da src/content/viaggi-dati/sumatra-mentawai.ts. Del viaggio di Rick è confermato il soggiorno
 * nella giungla di Siberut con Mentawai Tribe (e il giudizio su posti, condizioni e spiagge):
 * la prima persona resta solo lì. Il viaggio è dell'agosto 2025 (risposta di Rick, dicembre 2026). Il resto dell'itinerario viene dalla ricerca del 4/11/2026
 * (docs/indonesia/ricerca-mentawai.md) ed è scritto in forma impersonale.
 *
 * Le parti di Paese (ingresso, salute, numeri di emergenza, ambasciata, frasario) vengono dalla
 * guida Indonesia (Viaggiare Sicuri, scheda agg. 16/10/2026, ricontrollata il 2/12/2026), senza
 * le righe che riguardano solo Bali, Flores e Sulawesi.
 *
 * Verifica del 2 dicembre 2026:
 * - Orario ufficiale del Mentawai Fast in vigore dall'11 aprile 2026 (immagine sul sito dell'operatore).
 * - Pacchetti, regole e contatti di Mentawai Tribe sul loro sito.
 * - Cambio: BCE, 2/12/2026 (1 € = 19.988,12 IDR).
 *
 * Distanze su strada: OSRM su OpenStreetMap, traffico libero (ottimista su queste strade).
 * Traghetti: distanza in linea d'aria, orari ufficiali. Coordinate: OpenStreetMap (Overpass);
 * Lembah Anai e Maninjau da Wikipedia in indonesiano (Nominatim non rispondeva il giorno della verifica);
 * Muara Siberut, Tuapejat, HTs e la zona della giungla dalle schede del sito.
 */

const docIngresso = id.primaDiPartire.find((s) => s.titolo === 'Documenti e ingresso')!
const prese = id.primaDiPartire
  .find((s) => s.titolo === 'Clima, fuso, telefono, soldi')!
  .righe.find((r) => r.voce === 'Corrente')!
const sicurezzaId = id.primaDiPartire.find((s) => s.titolo === 'Sicurezza lungo il percorso')!.righe
const salutaId = id.primaDiPartire.find((s) => s.titolo === 'Salute')!.righe
const galateoId = id.primaDiPartire.find((s) => s.titolo === 'Galateo')!.righe

export const guidaSumatraMentawai: Guida = {
  slug: 'sumatra-mentawai',
  tripSlug: 'sumatra-mentawai',
  paese: 'Indonesia',
  titolo: 'Sumatra e Mentawai',
  sottotitolo:
    "L'altopiano di Bukittinggi, qualche giorno in una uma nella giungla di Siberut, poi le spiagge e le onde di Sipora. Quattordici giorni, con il traghetto che decide il calendario.",
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    "Alle Mentawai ci sono andato ad agosto 2025 con Mentawai Tribe, un operatore di Padang che lavora con guide mentawai di Siberut. Abbiamo vissuto qualche giorno nella giungla con una famiglia, nella loro casa. Sono posti pazzeschi, ma non per tutti: fango ovunque, insetti, niente elettricità, si dorme su una stuoia.",
    "Questo itinerario mette la giungla in mezzo a due parti più tranquille: l'altopiano dei Minangkabau intorno a Bukittinggi all'inizio, il mare di Sipora alla fine. Le parti su Sumatra e su Sipora non vengono dal mio viaggio ma da una ricerca fatta a novembre 2026: sono scritte in forma impersonale, e i prezzi vanno presi come indicativi.",
    "Il punto delicato è il traghetto. Ho ricontrollato il 2 dicembre 2026 l'orario ufficiale del Mentawai Fast, in vigore dall'11 aprile 2026: la corsa diretta per Siberut c'è solo il giovedì e quella da Tuapejat per Padang il mercoledì, il venerdì e la domenica. Per questo il viaggio parte per Siberut di giovedì, il giorno 6, e torna da Tuapejat il mercoledì dopo, il giorno 12: si atterra a Padang di sabato e si riparte il venerdì della settimana seguente.",
  ],
  cosaInPiu: [
    'Una scheda per ogni giorno con distanze, tempi, coordinate GPS e un QR verso la pagina del sito',
    "L'orario ufficiale 2026 del Mentawai Fast e il modo di incastrare andata a Siberut e ritorno da Tuapejat",
    "Il lato etico del soggiorno in una uma: la storia della repressione delle tradizioni e le regole pratiche per chi è ospite",
    'Tassa surf, reef e stagioni: cosa si sa e cosa va chiesto sul posto',
    'e-VOA e All Indonesia, malaria, vulcano Marapi, terremoti e tsunami sulla costa ovest',
    "Ambasciata a Giacarta, numeri di emergenza, contatti di Mentawai Tribe e del Mentawai Fast",
    'Frasario indonesiano con le frasi per il porto e per la giungla',
  ],
  tappe: [
    { nome: 'Bukittinggi', gps: [-0.3052, 100.36955], giorno: 'G1-G4', etichetta: 'sopra' },
    { nome: 'Valle di Harau', gps: [-0.1007, 100.67081], giorno: 'G2', etichetta: 'destra' },
    { nome: 'Lago Maninjau', gps: [-0.26303, 100.24265], giorno: 'G3', etichetta: 'sinistra' },
    { nome: 'Padang', gps: [-0.96542, 100.35232], giorno: 'G5 · G12-G14', etichetta: 'destra' },
    { nome: 'Muara Siberut', gps: [-1.5968, 99.2138], giorno: 'G6 · G9', etichetta: 'destra' },
    { nome: 'Giungla di Siberut', gps: [-1.36667, 98.93333], giorno: 'G6-G9', etichetta: 'sinistra' },
    { nome: 'Sipora · Tuapejat', gps: [-2.0308, 99.5867], giorno: 'G9-G12', etichetta: 'sinistra' },
    { nome: 'Katiet · HTs', gps: [-2.37567, 99.85954], giorno: 'G11', etichetta: 'sotto' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrivo a Padang e strada per Bukittinggi',
      paginaSito: '/destinazioni/indonesia/sumatra',
      racconto:
        "Si atterra al Minangkabau International (PDG), a nord di Padang, e si va subito verso Bukittinggi, sull'altopiano dei Minangkabau. La città si vede meglio alla fine del viaggio, al ritorno dalle isole. La strada principale sale lungo la gola di Lembah Anai, con la cascata a bordo strada, e passa da Padang Panjang. Bukittinggi sta intorno ai 900 metri e la sera fa fresco: dopo il caldo umido della costa serve una felpa. Per dormire va bene la zona intorno alla Jam Gadang, la torre dell'orologio, comoda per cenare a piedi.",
      tratte: [
        { da: 'Aeroporto Minangkabau (PDG)', a: 'Bukittinggi (Jam Gadang)', km: 78, minuti: 58, nelMioViaggio: 'circa 3 ore, fino a 6 dalla strada di montagna' },
      ],
      luoghi: [
        {
          nome: 'Aeroporto internazionale Minangkabau (PDG)',
          indirizzo: 'Ketaping, Batang Anai, Padang Pariaman',
          gps: [-0.78793, 100.28166],
          nota: "Contanti e SIM si prendono già qui. Agli arrivi si offrono autisti non autorizzati: il prezzo si fissa prima, oppure Grab e Gojek dall'area di ritiro.",
          fonti: ['osm'],
        },
        {
          nome: 'Cascata di Lembah Anai',
          indirizzo: 'Strada Padang-Bukittinggi, Singgalang, Tanah Datar',
          gps: [-0.48356, 100.33857],
          nota: 'Cade proprio a bordo strada: si guarda in una sosta breve.',
          fonti: ['idwiki'],
        },
        {
          nome: 'Jam Gadang',
          indirizzo: 'Benteng Pasa Ateh, Bukittinggi',
          gps: [-0.3052, 100.36955],
          nota: "La torre dell'orologio con il tetto a corna minangkabau, al centro della città.",
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: "Bukittinggi, vicino alla Jam Gadang, quattro notti. Nel viaggio non c'è il nome di un alloggio.",
      nota: "Se il volo arriva nel pomeriggio, conviene partire subito e non fare le curve col buio. Nei fine settimana la strada è più lenta.",
      costiNoti: [
        'Auto privata aeroporto-Bukittinggi: circa 500.000 IDR, circa 25 € (indicativo)',
        'Bus DAMRI più bus locale: circa 65.000 IDR, con più tempo e più cambi (indicativo)',
      ],
    },
    {
      numero: 2,
      titolo: 'La valle di Harau',
      paginaSito: '/destinazioni/indonesia/sumatra',
      racconto:
        "Gita di un giorno oltre Payakumbuh, nella valle di Harau: una conca di risaie chiusa da pareti verticali di roccia, con piccole cascate che scendono dalle falesie, le sarasah. Le più note sono Sarasah Bunta e Sarasah Murai, a una decina di minuti a piedi nella foresta. Si parte presto, perché la luce del mattino sulle pareti è la migliore e nel pomeriggio arrivano spesso nuvole e pioggia. Il resto della giornata si cammina tra le risaie, e la sera si rientra a Bukittinggi.",
      tratte: [
        { da: 'Bukittinggi', a: 'Valle di Harau (riserva)', km: 49, minuti: 52, nelMioViaggio: 'circa 1,5-2 ore' },
      ],
      luoghi: [
        {
          nome: 'Cagar Alam Lembah Harau',
          indirizzo: 'Harau, Lima Puluh Kota, Sumatra Occidentale',
          gps: [-0.1007, 100.67081],
          biglietto: 'Circa 10.000-20.000 IDR a persona, cifre diverse da zona a zona (indicativo)',
          nota: 'Nei fine settimana e nelle feste indonesiane la valle si riempie di gite locali. Con questo calendario il giorno 2 cade di domenica: conviene scambiarlo con il giorno 4, che è un martedì.',
          fonti: ['osm'],
        },
        {
          nome: 'Air Terjun Sarasah Murai',
          gps: [-0.07238, 100.64099],
          nota: 'Una decina di minuti a piedi nella foresta. Scarpe che possono bagnarsi.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Bukittinggi. Chi vuole più calma può dormire in un homestay dentro la valle.',
      costiNoti: ['Auto con autista di Mentawai Tribe: 75 € al giorno fino a 4 persone, 90 € fino a 9'],
    },
    {
      numero: 3,
      titolo: 'Il lago Maninjau',
      paginaSito: '/destinazioni/indonesia/sumatra',
      racconto:
        "Maninjau è un lago vulcanico dentro una caldera, e il modo più bello per vederlo è dall'alto. Si sale prima al belvedere di Puncak Lawang, al mattino, quando il lago è ancora libero dalle nuvole. Poi si scende alla riva lungo la Kelok 44, la strada con 44 tornanti stretti numerati uno per uno. In riva al lago si pranza con il pesce di lago e si gira tra i villaggi prima di risalire. A cena, a Bukittinggi, il nasi padang: tanti piatti già pronti in vetrina, si indica quello che si vuole e si paga solo ciò che si tocca.",
      tratte: [
        { da: 'Bukittinggi', a: 'Puncak Lawang', km: 23, minuti: 31, nelMioViaggio: 'circa 45 minuti' },
        { da: 'Puncak Lawang', a: 'Maninjau, riva del lago (Kelok 44)', km: 15, minuti: 24 },
        { da: 'Maninjau', a: 'Bukittinggi', km: 31, minuti: 42 },
      ],
      luoghi: [
        {
          nome: 'Puncak Lawang',
          indirizzo: 'Lawang, Matur, Agam',
          gps: [-0.26303, 100.24265],
          biglietto: 'Circa 10.000-25.000 IDR a persona (indicativo)',
          fonti: ['osm'],
        },
        {
          nome: 'Lago Maninjau, paese di Maninjau',
          indirizzo: 'Tanjung Raya, Agam',
          gps: [-0.308, 100.231],
          nota: 'La riva è libera. Strada stretta: meglio con un autista del posto.',
          fonti: ['idwiki'],
        },
      ],
      mangiare: [],
      dormire: 'Bukittinggi.',
      nota: 'Chi soffre il mal d\'auto prende qualcosa prima dei tornanti.',
    },
    {
      numero: 4,
      titolo: 'Bukittinggi, giornata di riserva',
      paginaSito: '/destinazioni/indonesia/sumatra',
      racconto:
        "Un giorno senza programma fisso, perché le strade di Sumatra Occidentale possono chiudere: a giugno 2024 era chiusa la strada principale verso Padang. Se tutto fila liscio si gira la città a piedi. Dalla Jam Gadang, dove non si sale più in cima, al mercato di Pasar Atas; poi il parco Panorama sul bordo del canyon di Ngarai Sianok e, sotto lo stesso parco, il Lobang Jepang, i tunnel scavati durante l'occupazione giapponese. Chi ama la fotografia può chiedere del Pacu Jawi, la corsa dei buoi nel fango di Sumatra Occidentale: si tiene nella zona di Tanah Datar solo dopo il raccolto del riso, in date e villaggi che cambiano, e si ferma durante il Ramadan.",
      tratte: [],
      senzaStrada: 'A piedi in città.',
      luoghi: [
        {
          nome: 'Taman Panorama e canyon di Ngarai Sianok',
          indirizzo: 'Jl. Panorama, Bukittinggi',
          gps: [-0.3083, 100.36381],
          biglietto: 'Circa 15.000 IDR (indicativo)',
          fonti: ['osm'],
        },
        {
          nome: 'Lobang Jepang',
          indirizzo: 'Dentro il Taman Panorama, Bukittinggi',
          gps: [-0.30796, 100.36575],
          orari: "Più o meno dalle 8 al tardo pomeriggio (indicativo)",
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Bukittinggi, ultima notte.',
      nota: 'Il Marapi, il vulcano che si vede da Bukittinggi, ha eruttato a dicembre 2023: le autorità sconsigliano di avvicinarsi a meno di 3 km dal cratere. Se le strade sono chiuse, si parte per Padang un giorno prima.',
    },
    {
      numero: 5,
      titolo: 'Ritorno a Padang',
      paginaSito: '/destinazioni/indonesia/mentawai',
      racconto:
        "Si torna a Padang in mattinata, così si arriva con il tempo di sistemare tutto prima che gli uffici chiudano. Il primo passaggio è il porto sulla foce del Batang Arau, dove si compra il biglietto del Mentawai Fast e si chiede l'orario d'imbarco. Poi un bancomat: sulle isole i contanti sono l'unico modo sicuro di pagare. Lo zaino per la giungla va tenuto leggero, perché il sentiero verso la uma si fa a piedi nel fango portandosi dietro tutto. Il resto del bagaglio resta in deposito in hotel fino al ritorno.",
      tratte: [
        { da: 'Bukittinggi', a: 'Padang, porto del Mentawai Fast', km: 99, minuti: 74, nelMioViaggio: 'circa 3 ore' },
      ],
      luoghi: [
        {
          nome: 'Mentawai Fast, biglietteria e imbarco',
          indirizzo: 'Jalan Batang Arau, Pelabuhan Muaro, Padang',
          orari: 'Biglietteria su WhatsApp tutti i giorni 07:00-17:00',
          telefono: 'Ufficio (0751) 893489 · biglietteria WhatsApp +62 813 7152 9887',
          web: 'mentawaifast.com',
          gps: [-0.96542, 100.35232],
          nota: "Sul sito c'è la prenotazione online; il prezzo non è pubblicato. Le tavole da surf pagano un supplemento.",
          fonti: ['mf', 'mf-orari', 'osm'],
        },
      ],
      mangiare: [],
      dormire: "Padang, vicino al porto. Da chiedere alla prenotazione il deposito bagagli per i giorni sulle isole.",
      costiNoti: ['Mentawai Fast: circa 300.000-400.000 IDR a tratta, circa 15-20 € (fonti non ufficiali, 2024-2026)'],
      nota: 'Da portare: contanti per tutti i giorni sulle isole, repellente, sacca stagna, power bank, giacca da pioggia, scarpe che possano finire nel fango. Gioielli e orologi costosi restano in albergo.',
    },
    {
      numero: 6,
      titolo: 'Traghetto per Siberut e la risalita del fiume',
      paginaSito: '/destinazioni/indonesia/mentawai',
      racconto:
        "Io alle Mentawai ci sono andato con Mentawai Tribe. Secondo il loro programma si parte dall'hotel alle 6 e il traghetto esce alle 7. Arrivati a Siberut si prosegue in minivan o pick-up fino a un villaggio, poi 1,5-2 ore di canoa a motore sul fiume e circa 3,5 km a piedi fino alla uma, la casa lunga della famiglia. Il sentiero è fango, radici e ponti di tronchi sopra paludi e fiumi. La traversata può essere mossa anche nella stagione buona: chi soffre il mare prende una pastiglia prima e si siede al centro della barca. Si arriva alla uma nel pomeriggio, sporchi fino alle ginocchia.",
      tratte: [
        { da: 'Padang, porto Batang Arau', a: 'Muara Siberut', km: 145, minuti: 240, mezzo: 'traghetto veloce Mentawai Fast (linea d\'aria)', nelMioViaggio: 'orario ufficiale del giovedì 07:00-11:00' },
      ],
      luoghi: [
        {
          nome: 'Muara Siberut',
          indirizzo: 'Siberut Selatan, Kepulauan Mentawai',
          gps: [-1.5968, 99.2138],
          nota: 'Il porto principale di Siberut. Dopo il porto la copertura telefonica diventa incerta: chi deve avvisare qualcuno lo fa prima.',
          fonti: ['mf-orari'],
        },
        {
          nome: 'Mentawai Fast, Padang-Siberut',
          orari: 'Diretto il giovedì 07:00-11:00. Martedì e sabato via Sikabaluan: partenza 07:00, a Siberut alle 13:45',
          web: 'mentawaifast.com',
          nota: "Orario in vigore dall'11 aprile 2026, «soggetto a cambiamenti senza preavviso». Mentawai Tribe indica il traghetto pubblico il martedì, il giovedì e il sabato.",
          fonti: ['mf-orari', 'mt'],
        },
      ],
      mangiare: [],
      dormire: 'Nella uma della famiglia che ospita, su una stuoia con zanzariera. Niente elettricità.',
      nota: 'Telefono, documenti e soldi nella sacca stagna appena scesi dal traghetto: in canoa e sui tronchi ci si bagna di sicuro. Nella stagione secca il fiume può essere troppo basso per la canoa, e allora si cammina di più.',
      costiNoti: ['Pacchetti di Mentawai Tribe: da 200 € (3 giorni) a 550 € (8 giorni) a persona, prezzi «da» per piccoli gruppi'],
    },
    {
      numero: 7,
      fino: 8,
      titolo: 'Nella uma e nella giungla di Siberut',
      paginaSito: '/destinazioni/indonesia/mentawai',
      racconto:
        "Abbiamo vissuto qualche giorno con una famiglia, nella loro casa. La giornata segue il loro ritmo: si raccoglie e si prepara il cibo, si lavora il sago, la palma da cui viene l'alimento base, e si parla della loro cultura con la guida che traduce. Fa caldo, tra i 27 e i 33 gradi, con un'umidità altissima e tante zanzare. Si mangia quello che cucina la famiglia. Qui viene fuori il lato etico, che va affrontato onestamente: non è uno zoo umano, sei ospite in casa di qualcuno. Dal 1954 lo Stato ha classificato l'Arat Sabulungan, la religione animista dei Mentawai, come semplice credenza. Negli anni '70 e '80, sotto il Nuovo Ordine di Suharto, le forze di sicurezza hanno perquisito le uma, bruciato oggetti rituali, arrestato i sikerei, gli sciamani guaritori, e tagliato a forza i capelli lunghi agli uomini. Molte famiglie sono state spostate in villaggi sulla costa. Oggi solo una piccola parte vive ancora secondo la tradizione, soprattutto nel sud di Siberut.",
      tratte: [],
      senzaStrada: 'A piedi intorno alla uma, con la guida mentawai.',
      luoghi: [
        {
          nome: 'Giungla di Siberut (zona indicativa)',
          indirizzo: 'Siberut, Kepulauan Mentawai',
          gps: [-1.36667, 98.93333],
          nota: "La uma cambia secondo la famiglia che ospita: la posizione è solo indicativa. Buona parte della giungla è parco nazionale, casa di primati che vivono solo su queste isole, come il gibbone di Kloss: si sentono più di quanto si vedano.",
          fonti: ['mongabay-primati'],
        },
      ],
      mangiare: [],
      dormire: 'Nella uma, seconda e terza notte.',
      nota: "Le regole: le domande passano dalla guida; si chiede sempre prima di una foto e non si paga per pose o costumi; niente tatuaggi o riti chiesti come souvenir (se il sikerei propone un rito, decide lui); i regali li concorda la guida (nel pacchetto di Mentawai Tribe c'è un dono per il clan); i rifiuti tornano a Padang con te. Si beve solo acqua bollita o filtrata e ogni sera si controllano gambe e piedi per graffi e punture.",
    },
    {
      numero: 9,
      titolo: 'Dalla giungla al mare, verso Sipora',
      paginaSito: '/destinazioni/indonesia/mentawai',
      racconto:
        "Si riparte presto, perché il ritorno rifà a ritroso l'andata: sentiero nel fango, canoa sul fiume e strada fino alla costa, prima ancora della barca. La traversata verso Sipora dipende dal mare, e le barche escono solo con il via libera del Syahbandar, l'autorità portuale. Se il mare è grosso si aspetta. A Sipora c'è Tuapejat, il capoluogo delle Mentawai. Gli alloggi sono sparsi lungo la costa tra Tuapejat e il sud dell'isola: conviene sceglierne uno con il transfer dalla barca compreso. La prima cosa da fare all'arrivo è una doccia vera.",
      tratte: [],
      senzaStrada:
        "A piedi e in canoa fino alla costa, poi barca dell'operatore o barca privata per Sipora. In linea d'aria Muara Siberut-Tuapejat sono circa 64 km; la durata dipende dalla barca e dal mare.",
      luoghi: [
        {
          nome: 'Tuapejat',
          indirizzo: 'Sipora Utara, Kepulauan Mentawai',
          gps: [-2.0308, 99.5867],
          nota: 'Il capoluogo delle Mentawai e il porto dei traghetti per Padang.',
          fonti: ['mf'],
        },
      ],
      mangiare: [],
      dormire: 'Sipora, homestay o surf camp, quattro notti. Nel viaggio non ci sono nomi.',
      costiNoti: [
        'Pacchetto Mentawai Tribe Siberut + Sipora, 6 giorni e 5 notti: da 480 € a persona',
        'Barca privata tra le isole: circa 1.500.000-3.000.000 IDR al giorno, circa 75-150 € (indicativo)',
      ],
    },
    {
      numero: 10,
      titolo: 'Sipora: spiagge e onde',
      paginaSito: '/destinazioni/indonesia/mentawai',
      racconto:
        "Dopo la giungla, il primo giorno di mare. Le spiagge delle Mentawai sono bellissime, e chi non surfa ha la spiaggia e nessun programma. Al mattino il mare è di solito più liscio e il vento più debole: è il momento per entrare in acqua o per lo snorkeling sul reef davanti alle spiagge. Per chi comincia restano le onde di spiaggia, con lezioni e noleggio. Nelle ore centrali il sole è fortissimo anche col cielo velato. La sera si mangia quasi sempre nell'alloggio: fuori dal capoluogo i ristoranti sono pochi.",
      tratte: [],
      senzaStrada: "In scooter o con i trasferimenti dell'alloggio; per le spiagge vicine a Tuapejat anche in barca.",
      luoghi: [],
      mangiare: [],
      dormire: 'Sipora.',
      nota: 'Il corallo taglia: anche un graffio piccolo va pulito e disinfettato subito, ai tropici si infetta in fretta.',
      costiNoti: [
        'Lezioni e noleggio surf: circa 500.000-1.000.000 IDR al giorno, circa 25-50 € (indonesia.travel)',
        'Homestay: circa 700.000-1.500.000 IDR a notte (35-75 €); resort da circa 4.000.000 IDR (200 €)',
      ],
    },
    {
      numero: 11,
      titolo: 'Sipora: i break del sud',
      paginaSito: '/destinazioni/indonesia/mentawai',
      racconto:
        "Giornata in barca verso il sud di Sipora. Nella baia di Katiet c'è Lance's Left, la sinistra più accessibile della zona, che però diventa seria con gli swell grandi. Vicino c'è HTs, o Lance's Right: una destra difficile da leggere, con il reef tagliente nell'inside, da esperti. A nord dell'isola c'è Telescopes, una sinistra lunga con più sezioni a tubo. La barca parte presto, quando c'è meno vento e ci sono meno barche. Lo spot si sceglie la mattina con il barcaiolo, secondo swell e marea: con la bassa il reef è a pochi centimetri. Chi non surfa fa snorkeling in acque calme o resta in barca a guardare.",
      tratte: [],
      senzaStrada: "In barca dall'alloggio, da organizzare la sera prima. Tuapejat-Katiet sono circa 49 km in linea d'aria.",
      luoghi: [
        {
          nome: "Lance's Left e HTs (Lance's Right), baia di Katiet",
          indirizzo: 'Sipora Selatan, Kepulauan Mentawai',
          gps: [-2.37567, 99.85954],
          nota: "Onde su reef: Lance's Left per intermedi, HTs per esperti. Scarpette da reef, mai in acqua da soli.",
          fonti: ['perfectwave', 'surfertoday'],
        },
        {
          nome: 'Telescopes',
          indirizzo: 'Sipora nord',
          nota: 'Sinistra lunga con più sezioni a tubo, per surfisti esperti.',
          fonti: ['perfectwave'],
        },
      ],
      mangiare: [],
      dormire: 'Sipora.',
      nota: "La tassa surf si paga prima di entrare in acqua. L'importo ufficiale in vigore non l'ho trovato: chiedilo all'alloggio quando prenoti.",
      costiNoti: ['Tassa surf: a maggio 2025 il reggente ha annunciato una fascia tra 500.000 e 2.000.000 IDR secondo durata e spot; il vecchio importo era 1.000.000 IDR per 15 giorni'],
    },
    {
      numero: 12,
      titolo: 'Sipora, ultima mattina e traghetto per Padang',
      paginaSito: '/destinazioni/indonesia/mentawai',
      racconto:
        "Con questo calendario il giorno 12 è un mercoledì, uno dei tre giorni in cui il Mentawai Fast parte da Tuapejat per Padang. La mattina resta libera: se il mare è buono si surfa ancora o si fa un ultimo bagno. Sulla spiaggia di Pantai Jati, a Sipora, è in vendita il progetto «The Sound of Love Mentawai» dello chef Max Mariola: ville in costruzione con un'area ristorante, cantiere annunciato da novembre 2026. Non è un posto dove mangiare oggi. Prima di partire si paga l'alloggio in contanti. Al porto si arriva con anticipo: l'imbarco a volte è disordinato e le tavole pagano un supplemento a parte. Nelle feste indonesiane, come il Lebaran, le corse si riempiono e il biglietto va preso molto prima. A bordo fa freddo per l'aria condizionata. Arrivati a Padang si va dritti in hotel, meglio vicino alla città vecchia.",
      tratte: [
        { da: 'Tuapejat', a: 'Padang, porto Batang Arau', km: 146, minuti: 210, mezzo: 'traghetto veloce Mentawai Fast (linea d\'aria)', nelMioViaggio: 'orario ufficiale del mercoledì 15:00-18:30' },
      ],
      luoghi: [
        {
          nome: 'Mentawai Fast, Tuapejat-Padang',
          orari: 'Mercoledì, venerdì e domenica: partenza 15:00, arrivo 18:30',
          telefono: 'Biglietteria WhatsApp +62 813 7152 9887',
          web: 'mentawaifast.com',
          nota: "Nell'orario in vigore dall'11 aprile 2026 non ci sono altre corse da Tuapejat. A ottobre 2026 una corsa risultava sospesa per manutenzione.",
          fonti: ['mf-orari', 'jbh'],
        },
      ],
      mangiare: [],
      dormire: 'Padang, vicino alla città vecchia.',
      nota: "L'orario della corsa va riconfermato la sera prima con l'alloggio o con la biglietteria.",
      costiNoti: ['Traghetto: circa 300.000-400.000 IDR, più il supplemento per le tavole (indicativo)'],
    },
    {
      numero: 13,
      titolo: 'Giorno di margine a Padang',
      paginaSito: '/destinazioni/indonesia/sumatra',
      racconto:
        "Se il traghetto è partito in orario, è un giorno tranquillo a Padang. Padang si gira in mezza giornata. La città vecchia lungo il Batang Arau ha i vecchi magazzini dell'epoca olandese, e il ponte di Siti Nurbaya è il punto più bello al tramonto. A sud c'è la spiaggia di Air Manis, con la roccia che secondo la leggenda è Malin Kundang, il figlio ingrato trasformato in pietra. È anche l'ultima occasione per un nasi padang fatto bene e per comprare il rendang confezionato.",
      tratte: [
        { da: 'Padang, città vecchia', a: 'Batu Malin Kundang (Air Manis)', km: 7, minuti: 13 },
      ],
      luoghi: [
        {
          nome: 'Città vecchia sul Batang Arau e ponte Siti Nurbaya',
          indirizzo: 'Batang Arau, Padang Selatan',
          gps: [-0.96586, 100.35952],
          fonti: ['osm'],
        },
        {
          nome: 'Batu Malin Kundang, spiaggia di Air Manis',
          indirizzo: 'Air Manis, Padang Selatan',
          gps: [-0.99434, 100.36411],
          nota: 'In auto o con Grab dal centro.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Padang.',
      nota: 'Se la corsa del mercoledì salta, la successiva da Tuapejat è quella del venerdì, che arriva a Padang alle 18:30 del giorno 14: per questo conviene un volo di ritorno che si possa cambiare, e il giorno di margine non va mai tolto.',
    },
    {
      numero: 14,
      titolo: 'Partenza da Padang',
      paginaSito: '/destinazioni/indonesia/sumatra',
      racconto:
        "Ultima mattina a Padang, poi l'aeroporto Minangkabau, a nord della città. Per l'aeroporto conviene partire con largo anticipo: il traffico in uscita dalla città è imprevedibile.",
      tratte: [
        { da: 'Padang, città vecchia', a: 'Aeroporto Minangkabau (PDG)', km: 31, minuti: 26, nelMioViaggio: 'tempo variabile con il traffico: partire con largo anticipo' },
      ],
      luoghi: [],
      mangiare: [],
      dormire: 'Nessun pernottamento.',
    },
  ],
  mappa: {
    percorso: ['Padang', 'Bukittinggi', 'Valle di Harau', 'Bukittinggi', 'Lago Maninjau', 'Bukittinggi', 'Padang', 'Muara Siberut', 'Giungla', 'Muara Siberut', 'Sipora', 'Katiet', 'Sipora', 'Padang'],
    legenda: 'Linea piena: l\'ordine delle tappe. Tra Padang e le isole si va in traghetto o in barca; la posizione della uma nella giungla è indicativa.',
    notaTempi:
      'Strada: tempi OSRM senza traffico, molto ottimisti a Sumatra; nella colonna a destra ci sono i tempi indicati nel viaggio. Traghetti: distanza in linea d\'aria e orario ufficiale del Mentawai Fast in vigore dall\'11 aprile 2026.',
    notaTempiFonti: ['osrm', 'mf-orari'],
    scalaKm: 50,
  },
  pass: {
    nome: 'Mentawai Fast',
    titolo: 'Il traghetto decide il calendario',
    occhiello: 'La prima decisione',
    regola:
      "Orario ufficiale in vigore dall'11 aprile 2026. Da Padang per Siberut: diretto il giovedì (07:00-11:00); martedì e sabato via Sikabaluan (07:00, a Siberut alle 13:45). Da Padang per Tuapejat: mercoledì e venerdì alle 07:00 (arrivo 10:30), domenica alle 10:00 (arrivo 13:30). Da Tuapejat per Padang: mercoledì, venerdì e domenica alle 15:00 (arrivo 18:30). Il lunedì non c'è nessuna corsa. Nel viaggio la partenza per Siberut è il giorno 6, un giovedì, con la corsa diretta, e il ritorno da Tuapejat il giorno 12, il mercoledì dopo. Il giorno 13 resta di margine a Padang e il volo è il giorno 14, di venerdì.",
    scenari: [
      { situazione: 'Segui il viaggio così com\'è', scelta: 'Arrivo a Padang di sabato, giorno 6 di giovedì con la corsa diretta, rientro da Tuapejat il mercoledì dopo (giorno 12), giorno 13 di margine a Padang e volo il venerdì (giorno 14)' },
      { situazione: 'Vuoi un giorno in più a Sipora', scelta: 'Rientro da Tuapejat il venerdì (diventa il giorno 14): il volo slitta al giorno 15, che diventa il giorno di margine' },
      { situazione: 'Parti per Siberut di martedì o di sabato', scelta: 'Corsa via Sikabaluan, a Siberut alle 13:45: alla uma si arriva tardi. Rientro da Tuapejat il mercoledì o la domenica della settimana dopo' },
      { situazione: 'Fai il pacchetto Siberut + Sipora di Mentawai Tribe', scelta: 'Le date le fissa l\'operatore sui traghetti: chiedile prima di comprare i voli' },
    ],
    esito:
      "Prima di comprare i voli chiedi alla biglietteria del Mentawai Fast (WhatsApp +62 813 7152 9887) l'orario del mese in cui parti: l'operatore avverte che cambia senza preavviso, e con la bandiera rossa del Syahbandar non esce nessuna barca.",
    fonti: ['mf-orari', 'mt-trasporti', 'mt'],
  },
  primaDiPartire: [
    {
      titolo: 'Documenti e ingresso',
      righe: [
        ...docIngresso.righe.filter((r) => r.voce !== 'Tassa di Bali' && r.voce !== 'Uscita'),
        { voce: 'Durata', valore: 'I 14 giorni del viaggio stanno dentro i 30 dell\'e-VOA: niente rinnovo.', fonti: ['vs-id'] },
        { voce: 'Uscita', valore: 'Chi entra da uno scalo del visto all\'arrivo deve uscire da uno scalo della stessa lista. Se entri o esci da Padang con un volo internazionale, controlla prima che il Minangkabau ci sia.', fonti: ['vs-id'] },
      ],
    },
    {
      titolo: 'Clima, fuso, telefono, soldi',
      righe: [
        { voce: 'Quando andare', valore: 'Da maggio a settembre. A Siberut i mesi più asciutti vanno da maggio a inizio settembre; da novembre a gennaio piove molto. Per il surf gli swell più grandi arrivano da maggio a settembre. Giugno-agosto è anche alta stagione.', fonti: ['mt-10', 'perfectwave'] },
        { voce: 'Fuso orario', valore: 'Sumatra e Mentawai sono in WIB, UTC+7: 6 ore avanti rispetto all\'Italia con l\'ora solare, 5 con l\'ora legale. L\'Indonesia non cambia l\'ora.', fonti: ['vs-id'] },
        prese,
        { voce: 'Prefisso', valore: '+62. Padang 0751.', fonti: ['mf'] },
        { voce: 'Valuta', valore: 'Rupia indonesiana (IDR). Cambio BCE del 2 dicembre 2026: 1 € = 19.988 IDR, quindi 100.000 IDR sono circa 5 €. Attenzione a non confondere i tagli da 10.000 e 100.000.', fonti: ['bce', 'vs-id'] },
        { voce: 'Contanti', valore: 'Fuori dalle città di Sumatra le carte servono poco. Si parte da Padang con i contanti per tutti i giorni sulle isole, alloggio e barche comprese.' },
        { voce: 'SIM', valore: 'Si registra con il passaporto, in aeroporto. Telkomsel ha la copertura migliore nelle isole remote. Nella giungla di Siberut non c\'è segnale affidabile.' },
      ],
    },
    {
      titolo: 'Muoversi',
      righe: [
        { voce: 'Dall\'aeroporto', valore: 'Treno Minangkabau Ekspres fino a Padang e alla stazione di Pulau Air, vicina al porto, in circa 40 minuti per circa 10.000 IDR, con poche corse (orario nell\'app Access by KAI). Bus DAMRI circa 25.000-30.000 IDR. Grab e Gojek dall\'area di ritiro, circa 100.000-150.000 IDR per il centro.', fonti: ['kai'] },
        { voce: 'Auto con autista', valore: 'La soluzione più semplice per le gite da Bukittinggi. Mentawai Tribe la offre a 75 € al giorno fino a 4 persone e 90 € fino a 9.', fonti: ['mt-trasporti'] },
        { voce: 'Traghetti', valore: 'Mentawai Fast dal porto sulla foce del Batang Arau. Le barche escono solo con il via libera del Syahbandar, l\'autorità portuale: con bandiera rossa o avviso ai naviganti non parte nessuno.', fonti: ['mf-orari', 'mt-trasporti'] },
        { voce: 'Barche', valore: 'Standard di sicurezza spesso inadeguati: controlla giubbotti e scialuppe ed evita le traversate dopo il tramonto.', fonti: ['vs-id'] },
        { voce: 'Voli per le Mentawai', valore: 'L\'aeroporto delle Mentawai (RKI) ha sostituito Rokot nel 2023, ma non risultano voli regolari confermati: meglio non contarci.', fonti: ['jbh'] },
      ],
    },
    {
      titolo: 'Salute',
      righe: [
        ...salutaId.filter((r) => ['Vaccini', 'Dengue', 'Acqua', 'Assicurazione'].includes(r.voce)),
        { voce: 'Malaria', valore: 'Il CDC indica un rischio nelle zone rurali di Sumatra; Viaggiare Sicuri mette Sumatra tra le aree endemiche. La profilassi la decide un ambulatorio di medicina dei viaggi. Repellente, maniche e pantaloni lunghi dal tramonto.', fonti: ['cdc', 'vs-id'] },
        { voce: 'In giungla', valore: 'Solo acqua bollita o filtrata, mai quella del fiume. Disinfettante e cerotti per i graffi, che con l\'umidità si infettano in fretta.' },
        { voce: 'Evacuazione', valore: 'Con Mentawai Tribe l\'assicurazione è obbligatoria e deve coprire l\'evacuazione. Se il traghetto di rientro viene cancellato a viaggio iniziato, l\'operatore non rimborsa.', fonti: ['mt-10'] },
      ],
    },
    {
      titolo: 'Sicurezza lungo il percorso',
      righe: [
        ...sicurezzaId.filter((r) => ['Generale', 'Metanolo', 'Droghe e e-vape', 'Sumatra', 'Registrati'].includes(r.voce)),
        { voce: 'Terremoti e tsunami', valore: 'L\'Indonesia ha un\'attività sismica molto alta, e la costa occidentale di Sumatra, quella di Padang e delle Mentawai, è stata colpita più volte da tsunami. Negli alloggi sul mare chiedi dove sono le vie di fuga.', fonti: ['vs-id'] },
        { voce: 'Vulcano Marapi', valore: 'Vicino a Bukittinggi. Le autorità sconsigliano qualsiasi spostamento entro 3 km dal cratere; ha eruttato a dicembre 2023. Livelli di allerta su magma.esdm.go.id.', fonti: ['vs-id', 'magma'] },
      ],
    },
    {
      titolo: 'Galateo',
      righe: [
        ...galateoId.filter((r) => ['Mani', 'In pubblico'].includes(r.voce)),
        { voce: 'Sumatra Occidentale', valore: 'I Minangkabau sono musulmani: spalle e ginocchia coperte in città e nei villaggi, rispetto durante il Ramadan.' },
        { voce: 'Nella uma', valore: 'Foto solo con permesso, niente pose a pagamento, regali concordati con la guida, nessun giudizio sulle usanze, rifiuti riportati via. Gioielli e orologi costosi restano a Padang: attirano richieste di regali.', fonti: ['mt-10'] },
        { voce: 'L\'operatore', valore: 'Mentawai Tribe dichiara gruppi di massimo 8 persone e il 25-40% del ricavo alla comunità, secondo la dimensione del gruppo. Sono dati dell\'operatore, non verificati da altri: con qualunque operatore chiedi quanto arriva alla famiglia e in che forma.', fonti: ['mt'] },
      ],
    },
    {
      titolo: 'Varianti',
      righe: [
        { voce: 'Solo giungla', valore: 'Mentawai Tribe ha soggiorni nella uma da 3 giorni (da 200 €) a 8 giorni (da 550 €). Con 8 giorni si toglie Sipora.', fonti: ['mt'] },
        { voce: 'Più surf', valore: 'Il pacchetto di 10 giorni dell\'operatore unisce la uma e un surf camp nella zona di Playgrounds, a nord.', fonti: ['mt-10'] },
        { voce: 'Il nord di Sumatra', valore: 'Bukit Lawang e il lago Toba stanno a nord, vicino a Medan: si aggiungono solo con un volo Medan-Padang di circa un\'ora. Con i traghetti delle Mentawai, in 14 giorni non conviene.', fonti: ['bl-sumatra'] },
      ],
    },
  ],
  emergenze: {
    numeri: id.emergenze.numeri,
    ambasciata: id.emergenze.ambasciata.filter((a) => !a.nome.includes('Bali')),
    ospedali: [
      {
        nome: 'RSUP Dr. M. Djamil',
        cosa: 'Padang, ospedale pubblico di riferimento per Sumatra Occidentale',
        indirizzo: 'Jl. Perintis Kemerdekaan, Padang',
        stato: 'ufficiale',
        avviso: 'Indirizzo completo e telefono non verificati: il sito dell\'ospedale non rispondeva il giorno della verifica.',
        fonti: [],
      },
      ...id.emergenze.ospedali.filter((o) => o.nome === 'Medistra Hospital'),
    ],
  },
  contatti: [
    {
      gruppo: 'Siti ufficiali',
      voci: id.contatti
        .find((c) => c.gruppo === 'Siti ufficiali')!
        .voci.filter((v) => ['e-Visa Imigrasi', 'All Indonesia', 'MAGMA Indonesia'].includes(v.nome)),
    },
    {
      gruppo: 'Muoversi',
      voci: [
        {
          nome: 'Mentawai Fast (PT Mentawai Anugerah Sejahtera)',
          cosa: 'Traghetto veloce Padang-Siberut, Sikabaluan, Sikakap e Tuapejat; prenotazione online',
          indirizzo: 'Jalan Batang Arau, Pelabuhan Muaro, Padang',
          telefono: 'Ufficio (0751) 893489 · biglietteria WhatsApp +62 813 7152 9887 · mentawaifast@gmail.com',
          web: 'mentawaifast.com',
          stato: 'ufficiale',
          fonti: ['mf', 'mf-orari'],
        },
        ...id.contatti.find((c) => c.gruppo === 'Trasporti')!.voci.filter((v) => v.nome.startsWith('KAI')),
        { nome: 'Grab e Gojek', cosa: 'App di auto con autista, a Padang e dall\'aeroporto', stato: 'non-provato', fonti: [] },
      ],
    },
    {
      gruppo: 'Operatore citato nel viaggio',
      nota: 'Con Mentawai Tribe Rick ha fatto il soggiorno nella giungla di Siberut.',
      voci: [
        {
          nome: 'Mentawai Tribe (Mentawai Ethical Tours)',
          cosa: 'Soggiorni in una uma a Siberut con guide mentawai, pacchetti con Sipora, auto con autista e speedboat. Lun-sab 08:00-17:00',
          indirizzo: 'Jl. Nipah No. 2, Berok Nipah, Padang Barat, Padang 25119',
          telefono: 'WhatsApp +62 812 6151 3662 · mentawaitribe@gmail.com',
          web: 'mentawaitribe.com',
          stato: 'usato',
          fonti: ['mt-contatti'],
        },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Voli Italia-Padang', nota: 'via Giacarta, Kuala Lumpur o Bali' },
      { voce: 'Volo per Padang da Giacarta o Bali', costo: '130-200 USD A/R', nota: 'indonesia.travel' },
      { voce: 'e-VOA', costo: '500.000 IDR', nota: 'circa 25 €' },
      { voce: 'Auto aeroporto-Bukittinggi', costo: 'circa 500.000 IDR', nota: 'circa 25 €, indicativo' },
      { voce: 'Auto con autista per le gite (2 giorni)', costo: '75-90 € al giorno', nota: 'tariffa Mentawai Tribe' },
      { voce: 'Ingressi Harau, Puncak Lawang, Panorama', costo: '10.000-25.000 IDR l\'uno', nota: 'indicativo' },
      { voce: 'Mentawai Fast, due tratte', costo: '300.000-400.000 IDR a tratta', nota: 'circa 15-20 €, prezzo non ufficiale' },
      { voce: 'Soggiorno a Siberut con Mentawai Tribe', costo: 'da 200 € (3 giorni) a 550 € (8 giorni)', nota: 'Siberut + Sipora in 6 giorni da 480 €' },
      { voce: 'Barca privata tra le isole', costo: '1.500.000-3.000.000 IDR al giorno', nota: 'circa 75-150 €' },
      { voce: 'Alloggio a Sipora (4 notti)', costo: '700.000-1.500.000 IDR a notte', nota: 'homestay; resort da 4.000.000 IDR' },
      { voce: 'Lezioni e noleggio surf', costo: '500.000-1.000.000 IDR al giorno', nota: 'circa 25-50 €' },
      { voce: 'Tassa surf', nota: 'importo da chiedere all\'alloggio' },
      { voce: 'Alberghi a Bukittinggi e Padang (6 notti)' },
      { voce: 'Pasti', nota: 'pochi euro nei warung e con il nasi padang' },
      { voce: 'Assicurazione con evacuazione' },
    ],
    nota: 'Prezzi indicativi dalla ricerca di novembre 2026 e dai siti degli operatori: nel viaggio non ci sono i prezzi pagati. Le righe vuote le riempi tu.',
    cambio: 'Cambio BCE del 2 dicembre 2026: 1 € = 19.988 IDR. 100.000 IDR sono circa 5 €, 1.000.000 circa 50 €.',
    cambioFonti: ['bce'],
  },
  valigia: [
    { gruppo: 'Documenti', voci: ['Passaporto integro con 6 mesi di validità e due pagine bianche', 'Ricevuta e-VOA e dichiarazione All Indonesia', 'Polizza con spese mediche, rimpatrio ed evacuazione', 'Copia del passaporto da tenere addosso', 'Contanti in rupie per tutti i giorni sulle isole'] },
    { gruppo: 'Giungla', voci: ['Scarpe che si possono rovinare nel fango', 'Sacca stagna per telefono, documenti e soldi', 'Ricambi asciutti in sacchetti chiusi', 'Maniche e pantaloni lunghi leggeri', 'Repellente forte', 'Giacca da pioggia', 'Frontale', 'Power bank carico: nella uma non si ricarica', 'Borraccia filtrante o pastiglie per l\'acqua'] },
    { gruppo: 'Mare e surf', voci: ['Crema solare resistente all\'acqua', 'Maglietta da surf', 'Scarpette da reef', 'Maschera personale', 'Kit per i tagli da corallo'] },
    { gruppo: 'Salute', voci: ['Profilassi antimalarica, se decisa con il medico', 'Disinfettante e cerotti', 'Pastiglie contro il mal di mare', 'Antidiarroico e sali reidratanti', 'Farmaci personali di scorta'] },
    { gruppo: 'Altro', voci: ['Felpa per le sere a Bukittinggi e per l\'aria condizionata del traghetto', 'Abiti che coprono spalle e ginocchia per Sumatra Occidentale', 'Zaino al posto della valigia: il resto resta in deposito a Padang'] },
  ],
  lingua: id.lingua,
  frasario: [
    ...id.frasario,
    {
      gruppo: 'Al porto e nella uma',
      frasi: [
        { it: 'Il traghetto veloce', loc: 'kapal cepat' },
        { it: 'Un biglietto per Siberut', loc: 'satu tiket ke Siberut' },
        { it: 'A che ora parte?', loc: 'jam berapa berangkat?' },
        { it: 'Il traghetto oggi parte?', loc: 'hari ini kapal berangkat?' },
        { it: 'Posso fare una foto?', loc: 'boleh saya foto?' },
        { it: 'Acqua bollita', loc: 'air masak' },
      ],
    },
  ],
  numeri: id.numeri,
  pagineSito: [
    { titolo: 'Il viaggio: Sumatra e Mentawai in 14 giorni', path: '/viaggi/sumatra-mentawai' },
    { titolo: 'Indonesia, scheda paese', path: '/destinazioni/indonesia' },
    { titolo: 'Sumatra', path: '/destinazioni/indonesia/sumatra' },
    { titolo: 'Mentawai', path: '/destinazioni/indonesia/mentawai' },
    { titolo: 'Il viaggio lungo in Indonesia', path: '/viaggi/indonesia-itinerario' },
  ],
  nonVerificato: [
    'Prezzo del Mentawai Fast: il sito ufficiale non lo pubblica; i 300.000-400.000 IDR vengono da blog e guide 2024-2026',
    'Importo in vigore della tassa surf delle Mentawai: le fonti vanno da 1.000.000 IDR per 15 giorni a una fascia di 500.000-2.000.000 IDR annunciata nel 2025',
    'Ingressi della valle di Harau, di Puncak Lawang, del Panorama e del Lobang Jepang, e se alla Jam Gadang si salga ancora: nessuna fonte ufficiale trovata',
    'Orari del treno Minangkabau Ekspres e prezzi di DAMRI e Grab dall\'aeroporto',
    'Se il Minangkabau di Padang sia nella lista degli scali del visto all\'arrivo',
    'Telefono e indirizzo completo dell\'ospedale M. Djamil di Padang; ospedali a Bukittinggi e sulle Mentawai',
    'La quota del 25-40% alla comunità e il codice etico citati da Mentawai Tribe: il testo del codice non è pubblicato',
    'Durata e costo della barca da Siberut a Sipora fuori dal pacchetto dell\'operatore',
    'Date del Pacu Jawi: cambiano ogni anno con il raccolto',
    'Coordinate di Telescopes, della Kelok 44, del Pasar Atas e del ponte Siti Nurbaya; la posizione della uma è indicativa. Nominatim non rispondeva il giorno della verifica: alcune coordinate vengono da Overpass, da Wikipedia o dalle schede del sito',
    'Nomi di alloggi e prezzi pagati: nel viaggio non ci sono',
  ],
  consultate: 'Consultate il 2 dicembre 2026. Orari dei traghetti, tassa surf e prezzi cambiano spesso: prima di pagare, guarda sempre la fonte ufficiale.',
  fonti: [
    ...id.fonti.filter((f) => ['vs-id', 'evisa', 'allindonesia', 'magma', 'kai', 'ukgov-med', 'prese-id', 'osm', 'osrm'].includes(f.id)),
    { id: 'bce', titolo: 'Banca centrale europea, cambio EUR/IDR del 2/12/2026 (19.988,12)', url: 'https://data-api.ecb.europa.eu/service/data/EXR/D.IDR.EUR.SP00.A' },
    { id: 'mf', titolo: 'Mentawai Fast, sito ufficiale e contatti', url: 'https://mentawaifast.com/' },
    { id: 'mf-orari', titolo: 'Mentawai Fast, orario giornaliero in vigore dall\'11/4/2026', url: 'https://mentawaifast.com/wp-content/uploads/2026/04/Design-Schedule-2026-Update-scaled.png' },
    { id: 'mt', titolo: 'Mentawai Tribe, turismo etico e pacchetti', url: 'https://www.mentawaitribe.com/ethical' },
    { id: 'mt-10', titolo: 'Mentawai Tribe, programma di 10 giorni (condizioni, regole, assicurazione)', url: 'https://www.mentawaitribe.com/blog/curated-journey/a-10-day-curated-journey-tribal-immersion-mentawai-surf-experience' },
    { id: 'mt-trasporti', titolo: 'Mentawai Tribe, trasporti, Syahbandar e auto con autista', url: 'https://www.mentawaitribe.com/transportasi' },
    { id: 'mt-contatti', titolo: 'Mentawai Tribe, contatti', url: 'https://www.mentawaitribe.com/contact' },
    { id: 'jbh', titolo: 'Journey Beyond Horizon, come arrivare alle Mentawai (agg. ottobre 2026)', url: 'https://journeybeyondhorizon.com/how-to-get-to-the-mentawai-islands/' },
    { id: 'bl-sumatra', titolo: 'Bucketlistly, Sumatra in un mese (agg. 24/10/2026)', url: 'https://www.bucketlistly.blog/posts/sumatra-one-month-backpacking-itinerary' },
    { id: 'idtravel', titolo: 'Indonesia.travel, guida alle Mentawai', url: 'https://www.indonesia.travel/gb/en/travel-ideas/marine/guide-to-planning-a-trip-to-the-mentawai-islands-indonesias-surf-paradise/' },
    { id: 'perfectwave', titolo: 'Perfect Wave, guida al surf delle Mentawai', url: 'https://www.perfectwavetravel.com/mentawai-surf-guide/' },
    { id: 'surfertoday', titolo: 'Surfer Today, i break delle Mentawai', url: 'https://www.surfertoday.com/surfing/the-best-surf-spots-of-the-mentawai-islands' },
    { id: 'rri-tassa', titolo: 'RRI, la reggenza delle Mentawai e la tassa surf (12/5/2025)', url: 'https://rri.co.id/en/tourism/1511931/mentawai-islands-administration-to-take-direct-control-of-surfing-sites' },
    { id: 'mongabay-1954', titolo: 'Mongabay, quando le credenze mentawai furono vietate (28/1/2018)', url: 'https://mongabay.co.id/2018/01/28/cerita-kala-kepercayaan-adat-orang-mentawai-dilarang-dan-pindah-paksa-dari-hutan-bagian-1/' },
    { id: 'mongabay-primati', titolo: 'Mongabay, i primati delle Mentawai (maggio 2025)', url: 'https://news.mongabay.com/2025/05/indigenous-conservationists-lead-the-fight-to-save-mentawais-endangered-primates/' },
    { id: 'cdc', titolo: 'CDC, malaria in Indonesia', url: 'https://www.cdc.gov/malaria/travelers/country_table/i.html' },
    { id: 'soundoflove', titolo: 'The Sound of Love Mentawai, progetto di Max Mariola', url: 'https://soundoflovementawai.com' },
    { id: 'idwiki', titolo: 'Wikipedia in indonesiano (coordinate di Lembah Anai e Maninjau)', url: 'https://id.wikipedia.org/wiki/Air_Terjun_Lembah_Anai' },
  ],
}
