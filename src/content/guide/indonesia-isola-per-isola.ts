import type { Guida, RigaTabella } from './types'
import { guidaIndonesia as id } from './indonesia-itinerario'
import { guidaBaliSulawesiRajaAmpat as bsr } from './bali-sulawesi-raja-ampat'

/**
 * Guida PDF «Indonesia isola per isola». Il racconto viene da src/content/viaggi/86-indonesia-isola-per-isola.md.
 * Non è un itinerario a giorni: ogni scheda numerata è una ZONA (un'isola o un gruppo di isole), nello stesso ordine
 * di `giorni` in src/content/viaggi-dati/indonesia-isola-per-isola.ts (unitaGiorniLabel 'Zona'): la pagina di stampa
 * abbina la foto N alla scheda N, quindi l'ordine non va cambiato.
 * Prima persona solo per i ricordi che il markdown attribuisce a Rick (ripresi dalle schede destinazione):
 * la Kecak, tre notti a Nusa Penida, il Rinjani, l'Ijen, Bukit Lawang, le Mentawai con Mentawai Tribe, Komodo,
 * Flores e Wae Rebo, Toraja, Bunaken, Wale Adventure, Raja Ampat ad agosto. Il Borneo indonesiano è in forma impersonale.
 *
 * Le sezioni di Paese (documenti, salute, sicurezza, emergenze, ambasciata, frasario, cambio) vengono dalla guida
 * indonesia-itinerario (verificata il 2 dicembre 2026), importata e non modificata; tasse e permessi di Raja Ampat
 * e ospedali di Manado e Sorong dalla guida bali-sulawesi-raja-ampat.
 *
 * Distanze su strada: OSRM su OpenStreetMap, traffico libero. Voli e barche: linea d'aria.
 * I geocodificatori non rispondevano il giorno della verifica: coordinate dalle schede del sito e dalla guida
 * indonesia-itinerario; quelle del Borneo sono approssimate e segnalate in `nonVerificato`.
 */

const riga = (sezione: string, voce: string): RigaTabella => {
  const r = id.primaDiPartire.find((s) => s.titolo === sezione)?.righe.find((x) => x.voce === voce)
  if (!r) throw new Error(`Riga mancante nella guida Indonesia: ${sezione} / ${voce}`)
  return r
}
const sezione = (titolo: string) => id.primaDiPartire.find((s) => s.titolo === titolo)!.righe

const fontiRajaAmpat = ['raja-ampat-tassa', 'raja-ampat-tassa-2', 'kkp-raja-ampat', 'garuda-soq', 'wikivoyage-sorong', 'ukgov-regioni', 'kandou', 'sorong-rs']

export const guidaIndonesiaIsolaPerIsola: Guida = {
  slug: 'indonesia-isola-per-isola',
  tripSlug: 'indonesia-isola-per-isola',
  paese: 'Indonesia',
  titolo: 'Indonesia isola per isola',
  sottotitolo: 'Bali, le Nusa, Lombok e le Gili, Giava, Sumatra, le Mentawai, Komodo e Flores, Sulawesi, Raja Ampat e il Borneo: dieci zone da scegliere secondo il mese, almeno una settimana ciascuna.',
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    "L'Indonesia non si gira tutta in una volta. Sono più di diciassettemila isole, e quelle che ho visto sembrano Paesi diversi. Due cose le dico subito: ogni isola merita almeno una settimana, e le destinazioni sono intercambiabili. Non c'è un ordine giusto né un'isola obbligatoria: si sceglie in base al mese, perché le stagioni cambiano da un'isola all'altra e Raja Ampat va al contrario del resto.",
    "Per questo la guida non è divisa in giorni. Ogni scheda numerata è una zona: cosa fare, come arrivare e muoversi, quando andare, quanti giorni servono, con le tratte principali, i luoghi con indirizzo e coordinate e un QR verso la scheda del sito. Il calendario delle isole e le combinazioni che funzionano sono tra le cose da sapere prima di partire.",
    "Regole, tasse, parchi e contatti li ho ricontrollati il 2 dicembre 2026. Nel 2026 Bromo, Ijen e Rinjani hanno chiuso per incendi, il Kelimutu per un terremoto, e Raja Ampat ha alzato la tassa d'ingresso: prima di partire guarda i siti ufficiali. Dove un prezzo non si trova su una fonte ufficiale lo dico, e ti indico dove controllarlo.",
  ],
  cosaInPiu: [
    'Una scheda per ogni zona con le tratte principali, i luoghi con coordinate GPS e un QR verso la scheda del sito',
    'Il calendario delle isole: quando andare e quando evitarle, mese per mese',
    'Tasse e prenotazioni isola per isola: Bali, Komodo, Rinjani, Borobudur, Bromo, Ijen, Raja Ampat',
    'Le chiusure 2026 dei parchi e le aree di cautela della Farnesina, Papua compresa',
    'Ambasciata, consolato a Bali, ospedali da Giacarta a Sorong, numeri di emergenza',
    'Frasario indonesiano di base',
  ],
  tappe: [
    { nome: 'Sumatra · Bukit Lawang', gps: [3.54803, 98.12717], giorno: 'Z5', etichetta: 'sopra' },
    { nome: 'Lago Toba', gps: [2.67057, 98.86082], giorno: 'Z5', etichetta: 'destra' },
    { nome: 'Mentawai · Siberut', gps: [-1.5968, 99.2138], giorno: 'Z6', etichetta: 'sinistra' },
    { nome: 'Giava · Yogyakarta', gps: [-7.81915, 110.37064], giorno: 'Z4', etichetta: 'sotto' },
    { nome: 'Bromo', gps: [-7.94207, 112.95298], giorno: 'Z4', etichetta: 'sopra' },
    { nome: 'Bali · Ubud', gps: [-8.5069, 115.2625], giorno: 'Z1', etichetta: 'sopra' },
    { nome: 'Nusa Penida', gps: [-8.75126, 115.47313], giorno: 'Z2', etichetta: 'sotto' },
    { nome: 'Lombok · Rinjani', gps: [-8.41022, 116.39723], giorno: 'Z3', etichetta: 'sopra' },
    { nome: 'Labuan Bajo · Komodo', gps: [-8.48993, 119.87646], giorno: 'Z7', etichetta: 'sotto' },
    { nome: 'Kelimutu', gps: [-8.76551, 121.79834], giorno: 'Z7', etichetta: 'destra' },
    { nome: 'Tana Toraja', gps: [-2.97046, 119.89872], giorno: 'Z8', etichetta: 'sinistra' },
    { nome: 'Manado · Bunaken', gps: [1.61432, 124.77546], giorno: 'Z8', etichetta: 'sopra' },
    { nome: 'Raja Ampat', gps: [-0.56083, 130.6779], giorno: 'Z9', etichetta: 'sopra' },
    { nome: 'Tanjung Puting', gps: [-2.76, 111.95], giorno: 'Z10', etichetta: 'sopra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Bali',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        "Le risaie di Tegalalang, Jatiluwih e Sidemen, Ubud con la Monkey Forest e i templi, l'alba sul Gunung Batur, il nord con le cascate di Munduk e il lago Beratan, la costa di Uluwatu con il tempio sulla scogliera, il mare di Amed. Bali è due isole diverse a seconda di dove si dorme: il sud tra Canggu e Seminyak è cemento, traffico e locali, ma bastano venti chilometri verso l'interno per ritrovare le offerte di fiori davanti alle case. Della mia Bali mi è rimasta impressa la danza Kecak: settanta uomini seduti in cerchio che fanno tutta la musica con la voce. Serve almeno una settimana, dormendo in due basi: una nell'interno, Ubud o Munduk, e una sulla costa, Uluwatu.",
      tratte: [
        { da: 'Aeroporto di Denpasar (DPS)', a: 'Ubud', km: 35, minuti: 36, nelMioViaggio: 'un\'ora e mezza o più' },
        { da: 'Ubud', a: 'Tegalalang', km: 10, minuti: 11 },
        { da: 'Ubud', a: 'Gunung Batur (partenza trekking)', km: 45, minuti: 38 },
        { da: 'Ubud', a: 'Uluwatu', km: 54, minuti: 52, nelMioViaggio: '1,5-2 ore secondo il traffico' },
      ],
      luoghi: [
        { nome: 'Risaie di Tegalalang', indirizzo: 'Kedisan, Tegallalang, Gianyar', gps: [-8.42855, 115.27988], biglietto: 'Circa 25.000 IDR, più piccole offerte lungo i sentieri (nel viaggio)', fonti: ['osm'] },
        { nome: 'Sacred Monkey Forest Sanctuary', indirizzo: 'Jl. Monkey Forest, Padangtegal, Ubud 80571', telefono: '+62 361 972774', web: 'monkeyforestubud.com', gps: [-8.51873, 115.25832], orari: 'Tutti i giorni 9-18, ultimo ingresso alle 17', biglietto: 'Adulti 130.000 IDR, bambini 100.000 IDR', nota: 'A Bali c\'è la rabbia: niente contatto con le scimmie.', fonti: ['osm', 'monkeyforest', 'vs-id'] },
        { nome: 'Gunung Batur', indirizzo: 'Kintamani, Bangli', gps: [-8.23942, 115.37796], nota: 'Per l\'alba si parte verso le 3-4 con una guida locale.', fonti: ['osm'] },
        { nome: 'Pura Ulun Danu Beratan', indirizzo: 'Candikuning, Baturiti, Tabanan', gps: [-8.27551, 115.16626], biglietto: 'Stranieri 100.000 IDR dal 1° luglio 2026 (stampa locale)', fonti: ['osm', 'templi-bali'] },
        { nome: 'Pura Luhur Uluwatu', indirizzo: 'Jl. Raya Uluwatu, Pecatu, Kuta Selatan', gps: [-8.82937, 115.08434], nota: 'Kecak al tramonto con biglietto a parte, circa 150.000 IDR (nel viaggio): arrivare con un\'ora di anticipo per il posto. Le scimmie rubano occhiali e cappelli.', fonti: ['osm'] },
      ],
      mangiare: [{ nome: 'Babi guling e bebek betutu', cosa: 'Maialino allo spiedo e anatra cotta per ore nelle spezie, nei locali intorno a Ubud', indirizzo: 'Ubud', stato: 'usato', fonti: [] }],
      dormire: 'Due basi: Ubud o Munduk nell\'interno, Uluwatu sulla costa.',
      nota: 'Quando andare: aprile-ottobre. A Nyepi, il capodanno balinese di marzo, l\'isola si ferma per 24 ore, aeroporto compreso. Spostamenti con driver privato, Grab o Gojek; scooter solo con esperienza vera e patente internazionale.',
      costiNoti: ['Tassa turistica di Bali: 150.000 IDR a persona, online su lovebali.baliprov.go.id'],
    },
    {
      numero: 2,
      titolo: 'Nusa Penida e Nusa Lembongan',
      paginaSito: '/esperienze/indonesia/giornata-nusa-penida',
      racconto:
        "A Nusa Penida Kelingking Beach, Broken Beach, Angel's Billabong, Diamond Beach e lo snorkeling con le mante a Manta Point. A Nusa Lembongan le mangrovie, Devil's Tear e lo Yellow Bridge per Nusa Ceningan. Nusa Penida è vittima del proprio successo: Kelingking a metà giornata è una coda di persone su un sentiero ripido. La gita in giornata da Bali si fa, ma con le code. Io su Penida ho fatto tre notti e l'ho girata tutta con calma: è il ritmo che consiglio, perché dormendo sulle isole si arriva ai panorami prima delle barche da Sanur.",
      tratte: [
        { da: 'Porto di Sanur', a: 'Nusa Penida', km: 24, minuti: 40, mezzo: 'barca veloce (linea d\'aria)', nelMioViaggio: '30-45 minuti' },
        { da: 'Nusa Lembongan', a: 'Nusa Penida', km: 10, minuti: 20, mezzo: 'barca locale (linea d\'aria)' },
      ],
      luoghi: [
        { nome: 'Porto di Sanur', indirizzo: 'Sanur, Denpasar', gps: [-8.66962, 115.26088], nota: 'Più corse al giorno. Biglietti al molo o da un operatore noto.', fonti: ['osm'] },
        { nome: 'Kelingking Beach', indirizzo: 'Bunga Mekar, Nusa Penida', gps: [-8.75126, 115.47313], nota: 'Conviene essere lì entro le 8. La discesa alla spiaggia è ripida e senza protezioni continue: scarpe chiuse, e chi non è sicuro resta al belvedere.', fonti: ['osm'] },
        { nome: 'Angel\'s Billabong', indirizzo: 'Sakti, Nusa Penida', gps: [-8.73353, 115.44899], nota: 'Solo con il mare calmo: le onde entrano nella vasca all\'improvviso. Broken Beach è a pochi minuti a piedi.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Sulle isole, tre notti (nome non annotato).',
      nota: 'Quando andare: come Bali, aprile-ottobre, con il mare più calmo per le traversate. Sulle isole strade strette e ripide: meglio un driver. All\'arrivo si paga una tassa locale, separata da quella di Bali. Contanti in rupie.',
    },
    {
      numero: 3,
      titolo: 'Lombok e le Gili',
      paginaSito: '/destinazioni/indonesia/lombok-gili',
      racconto:
        "Il trekking al Gunung Rinjani fino al bordo del cratere sopra il lago Segara Anak, le cascate di Senaru, le spiagge del sud tra Kuta, Tanjung Aan e Selong Belanak, e le tre Gili senza auto né motorini. Il Rinjani è il trekking più duro che ho fatto in Indonesia: la salita finisce su sabbia vulcanica dove ogni tre passi se ne perde uno. Svegliarsi sopra il lago con le nuvole sotto ripaga tutto. Alle Gili le tartarughe si vedono partendo dalla spiaggia; Trawangan la sera è più festaiola di quanto ci si aspetti, Meno è l'opposto. Serve una settimana: tre giorni per il Rinjani, il resto tra le Gili e il sud.",
      tratte: [
        { da: 'Bali', a: 'Lombok (LOP)', km: 122, minuti: 40, mezzo: 'volo (linea d\'aria)', nelMioViaggio: 'poco meno di un\'ora' },
        { da: 'Aeroporto di Lombok', a: 'Senaru', km: 111, minuti: 101, nelMioViaggio: 'circa 3 ore' },
        { da: 'Bangsal', a: 'Gili Trawangan', km: 9, minuti: 30, mezzo: 'barca pubblica (linea d\'aria)' },
      ],
      luoghi: [
        { nome: 'Parco Nazionale del Gunung Rinjani', indirizzo: 'Partenze da Senaru o Sembalun, Lombok', gps: [-8.41022, 116.39723], biglietto: 'Stranieri 250.000 IDR al giorno sulle vie principali, dal 3 novembre 2025', nota: 'Guida e operatore autorizzato obbligatori; prenotazione sull\'app ufficiale eRinjani, di solito tramite l\'agenzia. Chiuso nei mesi delle piogge (nel 2026 dal 1° gennaio al 31 marzo). Dal 1° settembre 2026 aperto in forma limitata per il rischio incendi, con le prenotazioni online sospese. Il sito erinjani.id oggi rimanda a un\'agenzia privata, non al parco.', fonti: ['osm', 'rinjani-tariffa', 'rinjani-2026', 'rinjani-chiusura'] },
        { nome: 'Porto di Bangsal', indirizzo: 'Pemenang, Lombok Utara', gps: [-8.39455, 116.09993], nota: 'Biglietti delle barche pubbliche allo sportello ufficiale; i procacciatori gonfiano i prezzi.', fonti: ['osm'] },
        { nome: 'Gili Air', indirizzo: 'Gili Indah, Pemenang, Lombok Utara', gps: [-8.35771, 116.08116], nota: 'Niente mezzi a motore: a piedi, in bici o in cidomo, i calessi a cavallo.', fonti: ['osm'] },
        { nome: 'Porto di Padang Bai', indirizzo: 'Padangbai, Manggis, Karangasem, Bali', gps: [-8.5313, 115.50891], nota: 'Barche veloci per Lombok e le Gili, circa due ore, cancellate con il mare grosso.', fonti: ['osm'] },
      ],
      mangiare: [{ nome: 'Ayam taliwang', cosa: 'Pollo grigliato in salsa di peperoncino, il piatto di Lombok', indirizzo: 'Lombok', stato: 'usato', fonti: [] }],
      dormire: 'Senaru o Sembalun prima del trekking; Gili Air o Meno per dormire tranquilli, Trawangan per la sera.',
      nota: 'Quando andare: stagione secca, aprile-ottobre. Anche in stagione secca il parco può chiudere singoli sentieri per maltempo o incidenti. Contanti per Gili Meno e Gili Air, dove i bancomat sono pochi.',
      costiNoti: ['Rinjani con guida, portatori e campo: 150-250 € a persona (nel viaggio)'],
    },
    {
      numero: 4,
      titolo: 'Giava',
      paginaSito: '/destinazioni/indonesia/giava',
      racconto:
        "Borobudur all'alba e Prambanan al tramonto, il kraton e i laboratori di batik di Yogyakarta, l'alba sul Bromo e il fuoco blu del Kawah Ijen. Giava è la parte di Indonesia che fa meno vacanza e lascia il ricordo più netto. All'Ijen siamo saliti al buio con la maschera antigas, e accanto passavano i minatori con ceste di zolfo da ottanta chili sulle spalle. Al Bromo l'alba è spettacolare, ma si divide con centinaia di jeep. Si arriva in volo a Giacarta, Yogyakarta o Surabaya; tra le città si va in treno, al Bromo con minivan e jeep, all'Ijen in auto con autista. Una settimana tra Yogyakarta, Bromo e Ijen.",
      tratte: [
        { da: 'Yogyakarta', a: 'Punthuk Setumbu (Borobudur)', km: 47, minuti: 45, nelMioViaggio: 'circa un\'ora e mezza' },
        { da: 'Yogyakarta', a: 'Surabaya Gubeng', km: 270, minuti: 270, mezzo: 'treno (linea d\'aria)', nelMioViaggio: '4-5 ore' },
        { da: 'Stazione di Probolinggo', a: 'Cemoro Lawang (Bromo)', km: 41, minuti: 43, mezzo: 'minivan pubblico', nelMioViaggio: 'circa un\'ora e mezza' },
        { da: 'Licin', a: 'Paltuding (Ijen)', km: 18, minuti: 17 },
      ],
      luoghi: [
        { nome: 'Candi Borobudur', indirizzo: 'Borobudur, Magelang, Giava Centrale', web: 'ticket.injourneydestination.id', gps: [-7.60641, 110.20454], nota: 'La salita sulla struttura è a numero chiuso e finisce presto: biglietto «Temple Structure» online con giorni di anticipo.', fonti: ['osm', 'injourney'] },
        { nome: 'Parco Nazionale Bromo Tengger Semeru', indirizzo: 'Punto panoramico del Penanjakan e Mare di Sabbia', web: 'bromotenggersemeru.org', gps: [-7.90373, 112.95214], biglietto: 'Stranieri 255.000 IDR al giorno, solo online', nota: 'Chiuso per incendi ad agosto-settembre 2026, riaperto il 19 settembre. Prima dell\'alba fa freddo: strati pesanti.', fonti: ['osm', 'tnbts', 'bromo-tariffa', 'bromo-incendio'] },
        { nome: 'Kawah Ijen', indirizzo: 'Paltuding, Banyuwangi-Bondowoso, Giava Orientale', web: 'ayoketamannasional.kehutanan.go.id', gps: [-8.05792, 114.24171], orari: 'Cancello del sentiero dalle 2 alle 12', biglietto: 'Stranieri 150.000 IDR, solo senza contanti', nota: 'Si parte verso l\'una con guida e maschera antigas. Chiuso il primo venerdì del mese e quando lo impongono gas, meteo o incendi; il sito chiede un certificato medico recente.', fonti: ['osm', 'ijen', 'ijen-tariffa'] },
      ],
      mangiare: [{ nome: 'I locali del gudeg di via Wijilan', cosa: 'Gudeg, lo stufato dolce di jackfruit di Yogyakarta', indirizzo: 'Jl. Wijilan, Panembahan, Kraton, Yogyakarta', gps: [-7.80453, 110.36677], stato: 'usato', fonti: ['osm'] }],
      dormire: 'Yogyakarta, Cemoro Lawang per il Bromo, Licin o Banyuwangi per l\'Ijen.',
      nota: 'Quando andare: maggio-settembre, con i cieli più tersi per le albe. Treni da prenotare con l\'app ufficiale Access by KAI. A Probolinggo i tout dicono che i minivan sono partiti: si ignorano. Per Bali si prende il traghetto Ketapang-Gilimanuk.',
      costiNoti: ['Jeep condiviso per il Bromo: 700.000-900.000 IDR a veicolo (nel viaggio)'],
    },
    {
      numero: 5,
      titolo: 'Sumatra',
      paginaSito: '/destinazioni/indonesia/sumatra',
      racconto:
        "Gli oranghi nella giungla di Bukit Lawang, il lago Toba e l'isola di Samosir con i villaggi Batak, i vulcani di Berastagi. Più a sud l'altopiano di Bukittinggi, con la valle di Harau e il lago Maninjau. A Bukit Lawang siamo saliti nel fango aggrappandoci alle radici, e dopo tre ore senza vedere niente un orango è sceso su un ramo a pochi metri. Qualche guida attira gli animali con il cibo: va rifiutato in modo esplicito quando si prenota. Si vola su Medan per il nord e su Padang per Bukittinggi e le Mentawai; poi auto con autista o bus, su strade di montagna molto più lente di quanto sembri. Almeno una settimana per il nord.",
      tratte: [
        { da: 'Medan', a: 'Bukit Lawang', km: 89, minuti: 88, nelMioViaggio: '3-4 ore' },
        { da: 'Bukit Lawang', a: 'Berastagi', km: 98, minuti: 110, nelMioViaggio: '5-8 ore con le soste' },
        { da: 'Parapat', a: 'Tuktuk (Samosir)', km: 9, minuti: 45, mezzo: 'traghetto passeggeri (linea d\'aria)', nelMioViaggio: 'meno di un\'ora' },
        { da: 'Padang', a: 'Bukittinggi', km: 101, minuti: 77 },
      ],
      luoghi: [
        { nome: 'Aeroporto internazionale di Kualanamu (KNO)', indirizzo: 'Jl. Bandar Udara Kualanamu, Beringin, Deli Serdang', gps: [3.6313, 98.87475], nota: 'Lo scalo di Medan. Prelevare qui: a Bukit Lawang i bancomat sono pochi.', fonti: ['osm'] },
        { nome: 'Parco Nazionale del Gunung Leuser', indirizzo: 'Ingresso da Bukit Lawang, Langkat, Sumatra Settentrionale', gps: [3.54803, 98.12717], nota: 'Patrimonio UNESCO. Solo con guida certificata, in giornata o con una o due notti in giungla. Il permesso del parco di solito è nel prezzo: chiedilo per iscritto.', fonti: ['osm'] },
        { nome: 'Porto di Parapat', indirizzo: 'Parapat, Girsang Sipangan Bolon, Simalungun', gps: [2.66176, 98.93918], nota: 'Traghetto passeggeri per Tuktuk, corse frequenti di giorno.', fonti: ['osm'] },
        { nome: 'Gunung Sinabung', indirizzo: 'Karo, Sumatra Settentrionale', nota: 'Le autorità vietano gli spostamenti entro 5 km dal cratere: allerta su magma.esdm.go.id.', fonti: ['vs-id', 'magma'] },
      ],
      mangiare: [{ nome: 'Caffè di Sumatra', cosa: 'Nei warung lungo le strade di montagna', stato: 'usato', fonti: [] }],
      dormire: 'Bukit Lawang, Berastagi e Samosir, guesthouse e homestay semplici.',
      nota: 'Quando andare: giugno-settembre, la stagione più secca per il trekking; con le piogge i sentieri diventano fango. Nella stagione secca il fumo degli incendi può disturbare i voli. Contanti per i villaggi.',
      costiNoti: ['Trekking guidato di mezza giornata a Bukit Lawang: 25-40 € (nel viaggio)'],
    },
    {
      numero: 6,
      titolo: 'Le Mentawai',
      paginaSito: '/destinazioni/indonesia/mentawai',
      racconto:
        "Qualche giorno nella giungla di Siberut con una famiglia mentawai, accompagnati da guide mentawai, poi le spiagge e il surf di Sipora. Ci sono andato con Mentawai Tribe, e sono posti pazzeschi. Non è per tutti: fango ovunque, insetti, niente elettricità, si dorme su una stuoia. E c'è un lato etico da affrontare onestamente: si è ospiti in casa di qualcuno, non in uno spettacolo. Da Padang il traghetto veloce Mentawai Fast va a Siberut e a Tuapejat, su Sipora; a Siberut ci si muove in canoa a motore e a piedi. Una settimana: tre o quattro giorni nella giungla, il resto a Sipora.",
      tratte: [
        { da: 'Padang', a: 'Muara Siberut', km: 145, minuti: 240, mezzo: 'Mentawai Fast (linea d\'aria)', nelMioViaggio: 'qualche ora' },
      ],
      luoghi: [
        { nome: 'Muara Siberut', indirizzo: 'Siberut Selatan, Kepulauan Mentawai', gps: [-1.5968, 99.2138], nota: 'Arrivo del traghetto e partenza per la giungla. Coordinate della scheda del sito.', fonti: [] },
        { nome: 'Tuapejat e Sipora', indirizzo: 'Sipora Utara, Kepulauan Mentawai', gps: [-2.0308, 99.5867], nota: 'Spiagge e surf. Chi surfa paga una tassa surf locale. Coordinate della scheda del sito.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Nella uma di una famiglia mentawai a Siberut, poi guesthouse o surf camp a Sipora.',
      nota: 'Quando andare: maggio-settembre; da novembre a gennaio piove molto. Orari e prezzi del traghetto cambiano spesso, vanno riconfermati il giorno prima, e con il mare mosso le barche non partono: servono giorni di margine. Repellente forte, scarpe da fango, contanti per tutto il soggiorno e una visita in un centro di medicina dei viaggi prima di partire.',
      costiNoti: ['Mentawai Fast: circa 300.000-400.000 IDR a persona, più il supplemento per le tavole (scheda del sito, 2026)'],
    },
    {
      numero: 7,
      titolo: 'Komodo e Flores',
      paginaSito: '/destinazioni/indonesia/komodo',
      racconto:
        "I draghi a Rinca e sull'isola di Komodo, Padar all'alba, Pink Beach e lo snorkeling tra Kanawa, Kelor e Manta Point. Su Flores la Trans-Flores, i villaggi di Bena e Wae Rebo, l'alba sui tre laghi del Kelimutu. I draghi stanno quasi sempre fermi: impressionano le dimensioni, e il ranger che ha in mano solo un bastone biforcuto. Rinca è più selvaggia e meno affollata di Komodo, e va chiesta espressamente. Flores è la parte di Indonesia rimasta indietro, ed è questo che per me la rende la più interessante. Wae Rebo è la cosa più forte dell'isola: tre ore di salita nella foresta, poi sette case coniche in una radura tra le montagne. Tre o quattro giorni per Komodo, una settimana se si aggiunge Flores.",
      tratte: [
        { da: 'Denpasar', a: 'Labuan Bajo (LBJ)', km: 520, minuti: 75, mezzo: 'volo (linea d\'aria)' },
        { da: 'Labuan Bajo', a: 'Padar', km: 40, minuti: 150, mezzo: 'barca (linea d\'aria)' },
        { da: 'Labuan Bajo', a: 'Ruteng', km: 126, minuti: 90, nelMioViaggio: 'sulla Trans-Flores duecento chilometri possono prendere una giornata' },
      ],
      luoghi: [
        { nome: 'Isola di Komodo', indirizzo: 'Parco Nazionale di Komodo', web: 'komodonationalpark.org', gps: [-8.58919, 119.46241], biglietto: 'Stranieri 250.000 IDR a persona dal 30 ottobre 2024, con trekking e snorkeling; il parco ha chiesto di salire fino a 350.000 IDR, senza data', nota: 'Dal 1° aprile 2026 al massimo 1.000 visitatori al giorno: l\'operatore prenota per te.', fonti: ['osm', 'komodo', 'komodo-tariffa', 'komodo-quota'] },
        { nome: 'Pulau Padar', indirizzo: 'Parco Nazionale di Komodo', gps: [-8.6627, 119.55574], nota: 'Per l\'alba la barca parte da Labuan Bajo prima delle 5, oppure si dorme a bordo.', fonti: ['osm', 'komodo'] },
        { nome: 'Isola di Rinca', indirizzo: 'Parco Nazionale di Komodo', gps: [-8.70696, 119.68671], fonti: ['osm'] },
        { nome: 'Kampung Adat Bena', indirizzo: 'Tiworiwu, Jerebuu, Ngada', gps: [-8.87716, 120.98608], biglietto: 'Offerta registrata all\'ingresso', fonti: ['osm'] },
        { nome: 'Parco Nazionale del Kelimutu', indirizzo: 'Koanara, Kelimutu, Ende', gps: [-8.76551, 121.79834], nota: 'Dopo il terremoto del 15 agosto 2026 ha riaperto il 25 agosto con percorsi limitati; il belvedere di Tiwu Atapolo resta chiuso. Chiedi in guesthouse se si entra di nuovo all\'alba.', fonti: ['osm', 'kelimutu-2026'] },
        { nome: 'Wae Rebo', indirizzo: 'Satar Lenda, Manggarai', gps: [-8.76932, 120.28398], nota: 'Si dorme nel villaggio, con la salita a piedi dal paese di Denge. Coordinate della scheda del sito.', fonti: [] },
      ],
      mangiare: [{ nome: 'Mercato serale di Kampung Ujung', cosa: 'Pesce del giorno alla griglia', indirizzo: 'Lungomare di Labuan Bajo', stato: 'usato', fonti: [] }],
      dormire: 'A bordo nei tour di più giorni; a Flores Bajawa, Moni e il villaggio di Wae Rebo.',
      nota: 'Quando andare: aprile-dicembre per Komodo, maggio-ottobre per Flores. Operatori con licenza e giubbotti a bordo. Per l\'est di Flores si vola su Ende o Maumere. La Farnesina segnala molestie a turiste sole a Labuan Bajo e Flores.',
    },
    {
      numero: 8,
      titolo: 'Sulawesi',
      paginaSito: '/destinazioni/indonesia/sulawesi',
      racconto:
        "A sud Tana Toraja, con i villaggi tongkonan, le tombe nella roccia e i funerali, e Makassar con Fort Rotterdam. A nord Manado, la riserva di Tangkoko con i tarsi, l'altopiano di Tomohon e le pareti di Bunaken. Tana Toraja è la cosa più diversa che ho visto in Indonesia: un funerale dura giorni, raduna centinaia di persone e prevede il sacrificio di bufali davanti a tutti. Bunaken è l'altra faccia: pareti coralline che scendono a picco, dove ci si gira sulla schiena e sotto non c'è più fondo. Per organizzare l'isola consiglio Wale Adventure, con base a Tomohon: tour privati al nord e a Toraja. Per trasparenza, il loro sito l'ho fatto io. Una settimana per Toraja e il nord.",
      tratte: [
        { da: 'Makassar', a: 'Rantepao', km: 300, minuti: 221, mezzo: 'bus notturno (su strada)', nelMioViaggio: '8-10 ore' },
        { da: 'Makassar (UPG)', a: 'Manado (MDC)', km: 947, minuti: 120, mezzo: 'volo (linea d\'aria)' },
        { da: 'Aeroporto di Manado', a: 'Tomohon', km: 36, minuti: 33, nelMioViaggio: '1-1,5 ore' },
        { da: 'Molo di Manado', a: 'Bunaken', km: 15, minuti: 45, mezzo: 'barca (linea d\'aria)', nelMioViaggio: 'meno di un\'ora' },
      ],
      luoghi: [
        { nome: 'Ke\'te Kesu', indirizzo: 'Kesu, Toraja Utara', gps: [-2.99664, 119.91026], nota: 'Piccolo biglietto d\'ingresso.', fonti: ['osm'] },
        { nome: 'Fort Rotterdam e Museo La Galigo', indirizzo: 'Jl. Ujung Pandang, Makassar', gps: [-5.13389, 119.40552], fonti: ['osm'] },
        { nome: 'Riserva naturale di Tangkoko', indirizzo: 'Batuputih, Ranowulu, Bitung', gps: [1.51667, 125.18333], biglietto: 'Circa 100.000 IDR al giorno per gli stranieri, guida obbligatoria a parte (scheda del sito, non confermato)', nota: 'I tarsi si vedono al tramonto, con la guida. Coordinate della scheda del sito.', fonti: [] },
        { nome: 'Parco nazionale marino di Bunaken', indirizzo: 'Isola di Bunaken, Manado', gps: [1.61432, 124.77546], nota: 'Biglietto giornaliero per gli stranieri, spesso incluso nei tour (importo da verificare).', fonti: [] },
      ],
      mangiare: [
        { nome: 'Pa\'piong', cosa: 'Carne cotta nel bambù, da ordinare con ore di anticipo', indirizzo: 'Rantepao', stato: 'usato', fonti: [] },
        { nome: 'Coto makassar', cosa: 'Zuppa di manzo, a colazione', indirizzo: 'Makassar', stato: 'usato', fonti: [] },
      ],
      dormire: 'Rantepao per Toraja; Tomohon e Manado per il nord.',
      nota: 'Quando andare: maggio-ottobre; i grandi funerali si concentrano spesso in estate. Ai funerali si va con una guida locale e un piccolo dono per la famiglia. La Farnesina considera il Sulawesi meridionale una zona a rischio per gruppi terroristici: controlla la scheda prima di andare.',
      costiNoti: ['Gita di un giorno a Tangkoko o Bunaken con Wale Adventure: 62 € a persona, minimo 2 persone (listino del sito)', 'Bus notturno Makassar-Rantepao: 200.000-350.000 IDR (nel viaggio)'],
    },
    {
      numero: 9,
      titolo: 'Raja Ampat',
      paginaSito: '/destinazioni/indonesia/raja-ampat',
      racconto:
        "Snorkeling e immersioni tra Kri, Arborek, Cape Kri e le isole Fam, il belvedere di Piaynemo, i villaggi degli homestay. Più a sud Misool, con un liveaboard. È il posto più bello che ho visto sott'acqua, e anche il più faticoso da raggiungere. Chi vuole dormire ad Arborek trova gli homestay sul portale stayrajaampat.com, per esempio Worisun e Adefiro. Dormire negli homestay invece che nei resort è la scelta giusta, perché quel modello tiene in piedi la protezione del parco. Ci siamo stati ad agosto: il mare è stato clamoroso lo stesso, dieci giorni senza pioggia, ma il vento si è fatto sentire, e d'estate i grandi pelagici si vedono meno. Una settimana come minimo: con meno si passa più tempo in viaggio che in acqua.",
      tratte: [
        { da: 'Manado (MDC)', a: 'Sorong (SOQ)', km: 758, minuti: 90, mezzo: 'volo (linea d\'aria)' },
        { da: 'Sorong', a: 'Waisai', km: 70, minuti: 120, mezzo: 'traghetto veloce (linea d\'aria)', nelMioViaggio: 'circa 2 ore' },
        { da: 'Waisai', a: 'Kri', km: 21, minuti: 45, mezzo: 'barca dell\'homestay (linea d\'aria)' },
      ],
      luoghi: [
        { nome: 'Porto di Waisai', indirizzo: 'Waisai, Waigeo, Raja Ampat', nota: 'Controllo della tassa d\'ingresso del distretto con il passaporto. Traghetto per Sorong con una partenza nel primo pomeriggio e, non tutti i giorni, una al mattino.', fonti: ['raja-ampat-tassa-2', 'wikivoyage-sorong'] },
        { nome: 'Kri e Cape Kri', indirizzo: 'Stretto di Dampier, Raja Ampat', gps: [-0.56083, 130.6779], nota: 'Coordinate della scheda del sito.', fonti: [] },
        { nome: 'Arborek', indirizzo: 'Meos Mansar, Raja Ampat', gps: [-0.56506, 130.51758], nota: 'Banchi di pesci sotto il pontile. Coordinate della scheda del sito.', fonti: [] },
        { nome: 'Piaynemo', indirizzo: 'Isole Fam, Raja Ampat', gps: [-0.56417, 130.2706], nota: 'Circa trecento gradini fino al belvedere. Coordinate della scheda del sito.', fonti: [] },
      ],
      mangiare: [{ nome: 'Cucina dell\'homestay', cosa: 'Di solito pensione completa: pesce, riso e verdure', stato: 'usato', fonti: [] }],
      dormire: 'Homestay a Kri, Arborek o alle Fam, da prenotare in anticipo; liveaboard per Misool e Wayag.',
      nota: "Quando andare: ottobre-aprile, con mare più calmo, mante e grandi pelagici; da maggio a settembre i venti da sud-est allungano i trasferimenti. Si vola su Sorong da Giacarta, Makassar e Manado, o da Bali con il diretto Garuda dal 25 ottobre 2026 a marzo 2027. Sulle isole non ci sono bancomat: si preleva a Sorong. Fuso WIT, UTC+9. La Farnesina sconsiglia i viaggi nella regione della Papua senza distinguere le province: leggi la scheda e controlla l'assicurazione.",
      costiNoti: [
        "Tassa d'ingresso del distretto: 1.000.000 IDR a persona per gli stranieri, esenti i bambini sotto i 12 anni",
        'Quota del parco marino: a parte, su kkprajaampat.id (importo da verificare); totale stimato da TTG Asia circa 1.700.000 IDR',
      ],
    },
    {
      numero: 10,
      titolo: 'Il Borneo indonesiano',
      paginaSito: '/viaggi/indonesia-isola-per-isola',
      racconto:
        "Il Kalimantan è la parte indonesiana del Borneo. Il posto più noto è il parco nazionale di Tanjung Puting, nel Kalimantan centrale: si risale il fiume su un klotok, la barca di legno dove si mangia e si dorme, fino a Camp Leakey, il centro di ricerca aperto nel 1971 dove sono stati studiati e reintrodotti nella foresta oranghi salvati e orfani. Si vola su Pangkalan Bun, con collegamenti da Giacarta o Surabaya, poi pochi minuti di strada fino al porto di Kumai, da dove partono i klotok. I tour si organizzano con operatori locali, di solito tre giorni e due notti con pasti e guida. Tre o quattro giorni sul fiume, una settimana con il viaggio. Chi vuole il Borneo con più strutture guarda il lato malese, con Sepilok e il fiume Kinabatangan.",
      tratte: [
        { da: 'Giacarta (CGK)', a: 'Pangkalan Bun (PKN)', km: 674, minuti: 90, mezzo: 'volo (linea d\'aria)' },
        { da: 'Aeroporto di Pangkalan Bun', a: 'Porto di Kumai', km: 14, minuti: 12 },
        { da: 'Kumai', a: 'Camp Leakey', km: 25, minuti: 300, mezzo: 'klotok sul fiume (linea d\'aria)', nelMioViaggio: 'la risalita si fa con calma, su più giorni' },
      ],
      luoghi: [
        { nome: 'Parco nazionale di Tanjung Puting', indirizzo: 'Kotawaringin Barat, Kalimantan Centrale', nota: 'Ai punti di alimentazione degli oranghi si va negli orari fissati dai ranger. Chiedi all\'operatore se il permesso del parco è incluso.', fonti: ['tanjung-puting'] },
        { nome: 'Porto di Kumai', indirizzo: 'Kumai, Kotawaringin Barat', nota: 'Partenza dei klotok.', fonti: [] },
      ],
      mangiare: [{ nome: 'Cucina del klotok', cosa: 'Pasti preparati a bordo, di solito compresi nel tour', stato: 'non-provato', fonti: [] }],
      dormire: 'A bordo del klotok.',
      nota: 'Quando andare: di massima la stagione più secca, da maggio a settembre; piove molto anche fuori stagione. Repellente e maniche lunghe per le sere sul fiume. Fuso WIB, UTC+7.',
    },
  ],
  mappa: {
    percorso: ['Sumatra', 'Giava', 'Bromo', 'Bali', 'Lombok', 'Labuan Bajo', 'Kelimutu'],
    ritorno: ['Tana Toraja', 'Manado', 'Raja Ampat'],
    legenda: 'Non è un percorso: le zone sono intercambiabili. La linea piena unisce l\'arco occidentale da Sumatra a Flores, il tratteggio quello orientale da Sulawesi a Raja Ampat. Mentawai, Nusa Penida e Borneo stanno fuori dalle linee. Le sigle Z1-Z10 sono le zone delle schede.',
    notaTempi: 'Tempi su strada stimati senza traffico (OSRM su OpenStreetMap): in Indonesia servono quasi sempre di più, e la colonna dei tempi annotati lo dice. Voli, treni e barche sono in linea d\'aria, con i tempi del viaggio.',
    notaTempiFonti: ['osrm'],
    scalaKm: 500,
  },
  pass: {
    nome: 'Tasse e prenotazioni',
    titolo: 'Cosa pagare e prenotare, isola per isola',
    occhiello: 'Prima di scegliere le isole',
    regola:
      "Per entrare servono l'e-VOA (500.000 IDR, 30 giorni, rinnovabile una volta) e la dichiarazione All Indonesia, da compilare nei tre giorni prima di ogni ingresso, solo sui siti ufficiali. Poi ogni zona ha le sue quote: Bali chiede 150.000 IDR a ogni turista straniero, Komodo 250.000 IDR, il Rinjani 250.000 IDR al giorno, Raja Ampat 1.000.000 IDR di tassa del distretto più la quota del parco marino. Nusa Penida e le Mentawai (solo per chi surfa) hanno tasse locali da pagare sul posto. Alcune cose vanno prenotate presto: la salita su Borobudur, il Bromo e l'Ijen (solo online), il Rinjani, il tour a Komodo, che ha una quota giornaliera di visitatori.",
    scenari: [
      { situazione: 'Viaggio di più di 30 giorni', scelta: 'e-VOA più rinnovo online almeno 7 giorni prima della scadenza, oppure un visto più lungo chiesto prima di partire' },
      { situazione: 'Passi per Bali, anche solo in transito verso altre isole', scelta: 'Tassa di Bali su lovebali.baliprov.go.id: vale per ogni turista straniero, anche arrivando da altre isole' },
      { situazione: 'Vuoi salire su Borobudur', scelta: 'Biglietto «Temple Structure» sul sito ufficiale InJourney: i turni finiscono presto' },
      { situazione: 'Bromo e Ijen', scelta: 'Biglietti solo online sui siti dei parchi, non rimborsabili: controlla le chiusure prima di comprare' },
      { situazione: 'Rinjani', scelta: 'Operatore autorizzato che registra sull\'app ufficiale eRinjani; evita gennaio-marzo e controlla lo stato del parco' },
      { situazione: 'Raja Ampat', scelta: 'Tassa del distretto e quota del parco online prima di partire, ricevute da tenere fino a fine viaggio' },
    ],
    esito: 'Ogni giorno oltre il visto costa 1.000.000 IDR di multa, con rischio di espulsione. E diffida dei siti che fanno pagare la dichiarazione All Indonesia: è gratuita.',
    fonti: ['vs-id', 'evisa', 'allindonesia', 'lovebali', 'injourney', 'tnbts', 'ijen', 'rinjani-tariffa', 'rinjani-2026', 'komodo', 'komodo-quota', 'raja-ampat-tassa', 'kkp-raja-ampat'],
  },
  primaDiPartire: [
    { titolo: 'Documenti e ingresso', righe: [...sezione('Documenti e ingresso'), bsr.primaDiPartire[0].righe.find((r) => r.voce === 'Papua')!] },
    {
      titolo: 'Il calendario delle isole',
      righe: [
        { voce: 'Bali e Nusa', valore: 'Aprile-ottobre. Nyepi a marzo; piogge da novembre a marzo.' },
        { voce: 'Lombok e Gili', valore: 'Stagione secca, aprile-ottobre. Il Rinjani chiude nei primi mesi dell\'anno (nel 2026 dal 1° gennaio al 31 marzo).', fonti: ['rinjani-chiusura'] },
        { voce: 'Giava', valore: 'Maggio-settembre, con i cieli più tersi per l\'alba al Bromo.' },
        { voce: 'Sumatra', valore: 'Giugno-settembre; con le piogge sentieri nel fango.' },
        { voce: 'Mentawai', valore: 'Maggio-settembre; da novembre a gennaio piove molto.' },
        { voce: 'Komodo', valore: 'Aprile-dicembre; mare più mosso nei mesi delle piogge.' },
        { voce: 'Flores', valore: 'Maggio-ottobre; strade e sentieri fangosi con le piogge.' },
        { voce: 'Sulawesi', valore: 'Maggio-ottobre; strade lunghe per Toraja in ogni stagione.' },
        { voce: 'Raja Ampat', valore: 'Ottobre-aprile; da maggio a settembre più vento, ma meno gente.' },
        { voce: 'Borneo indonesiano', valore: 'Di massima maggio-settembre, la stagione più secca; piove molto anche fuori stagione.' },
        { voce: 'In pratica', valore: 'Tra luglio e agosto vanno bene Bali, le Nusa, Komodo, Sulawesi, Sumatra e le Mentawai. A ottobre si uniscono Sulawesi o Komodo con Raja Ampat. Tra dicembre e marzo, se si vuole il mare, la scelta più sicura è Raja Ampat.' },
      ],
    },
    {
      titolo: 'Come combinarle',
      righe: [
        { voce: 'Quante isole', valore: 'Con due settimane, due isole sono il massimo per non correre. Con tre o quattro settimane se ne aggiungono una o due.' },
        { voce: 'Gli snodi aerei', valore: 'Da Bali si vola su Labuan Bajo e Lombok, e su Manado e Sorong diretti o con scalo secondo la stagione; da Makassar su Toraja, Manado e Sorong; da Giacarta su Yogyakarta, Medan e Padang.' },
        { voce: 'Itinerari pronti', valore: 'Giava, Bali e Gili (due settimane, maggio-settembre) · Bali, Nusa e Komodo (due settimane, aprile-ottobre) · Bali, Sulawesi e Raja Ampat (dodici giorni) · Sumatra e Mentawai (due settimane, maggio-settembre) · Indonesia in 35 giorni, da Sumatra a Sulawesi. Sono tutti sul sito.' },
        { voce: 'Cosa funziona meno', valore: 'Raja Ampat con le isole dell\'ovest in pieno inverno, quando piove a Bali e Giava. Toraja e Raja Ampat insieme in pochi giorni, perché la strada per Toraja si mangia due giorni. Il Rinjani tra gennaio e marzo, quando è chiuso.' },
      ],
    },
    {
      titolo: 'Clima, fuso, telefono, soldi',
      righe: [
        { voce: 'Fuso orario', valore: 'Tre fusi. WIB (UTC+7) per Sumatra, Mentawai, Giava e il Borneo occidentale e centrale; WITA (UTC+8) per Bali, Lombok, Komodo, Flores e Sulawesi; WIT (UTC+9) per Raja Ampat e la Papua. Con l\'ora solare italiana (da fine ottobre a fine marzo) +6, +7 e +8 ore; con l\'ora legale un\'ora in meno. L\'Indonesia non cambia l\'ora.', fonti: ['vs-id'] },
        ...sezione('Clima, fuso, telefono, soldi').filter((r) => !['Quando andare', 'Fuso orario', 'Carte e contanti'].includes(r.voce)),
        { voce: 'Carte e contanti', valore: 'Carte accettate a Bali, nelle città di Giava e nei resort. Altrove servono contanti, e i bancomat sono rari: a Flores, alle Mentawai e sulle isole di Raja Ampat non contarci.', fonti: ['vs-id'] },
      ],
    },
    {
      titolo: 'Muoversi',
      righe: [
        ...sezione('Muoversi'),
        { voce: 'Dall\'aeroporto di Giacarta', valore: 'Il treno dell\'aeroporto va a BNI City e Manggarai in 45-55 minuti, circa 70.000 IDR (nel viaggio), con biglietti alle macchinette o sull\'app Access by KAI. Taxi Blue Bird dalla fila ufficiale, con tassametro e pedaggi.', fonti: ['kai'] },
      ],
    },
    { titolo: 'Salute', righe: sezione('Salute') },
    {
      titolo: 'Sicurezza',
      righe: [
        ...sezione('Sicurezza lungo il percorso'),
        bsr.primaDiPartire.find((s) => s.titolo === 'Sicurezza lungo il percorso')!.righe.find((r) => r.voce === 'Papua e Raja Ampat')!,
      ],
    },
    { titolo: 'Galateo', righe: sezione('Galateo') },
  ],
  emergenze: {
    numeri: id.emergenze.numeri,
    ambasciata: id.emergenze.ambasciata,
    ospedali: [...id.emergenze.ospedali, ...bsr.emergenze.ospedali.filter((o) => !o.nome.startsWith('BIMC'))],
  },
  contatti: [
    {
      gruppo: 'Siti ufficiali',
      voci: [
        ...id.contatti[0].voci,
        bsr.contatti[0].voci.find((v) => v.nome === 'Autorità delle aree marine di Raja Ampat')!,
      ],
    },
    id.contatti[1],
    {
      gruppo: 'Operatori citati nel viaggio',
      nota: 'Per Sulawesi consiglio Wale Adventure: «sono gentili e bravi». Per trasparenza, il loro sito l\'ho fatto io. Alle Mentawai sono andato con Mentawai Tribe.',
      voci: [
        id.contatti[2].voci[0],
        { nome: 'Mentawai Tribe', cosa: 'Soggiorni nella giungla di Siberut con guide mentawai', stato: 'usato', avviso: 'Nessun contatto pubblico nel viaggio.', fonti: [] },
        { nome: 'Mentawai Fast', cosa: 'Traghetto veloce da Padang per Siberut e Tuapejat', web: 'mentawaifast.com', stato: 'non-provato', fonti: [] },
        { nome: 'Stay Raja Ampat', cosa: 'Portale degli homestay locali di Raja Ampat', web: 'stayrajaampat.com', stato: 'non-provato', fonti: [] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Visto e dichiarazione d\'arrivo', costo: '500.000 IDR', nota: 'All Indonesia gratuita' },
      { voce: 'Tassa di Bali', costo: '150.000 IDR a persona' },
      { voce: 'Parco di Komodo', costo: '250.000 IDR a persona', nota: 'possibile aumento a 350.000 IDR' },
      { voce: 'Rinjani', costo: '250.000 IDR al giorno', nota: 'più guida, portatori e campo: 150-250 € nel viaggio' },
      { voce: 'Bromo e Ijen', costo: '255.000 + 150.000 IDR' },
      { voce: 'Raja Ampat', costo: '1.000.000 IDR', nota: 'tassa del distretto; quota del parco marino a parte' },
      { voce: 'Monkey Forest di Ubud', costo: '130.000 IDR' },
      { voce: 'Voli interni', nota: 'la voce più pesante: più isole, più voli' },
      { voce: 'Alloggi', nota: 'economici a Sumatra, Flores e Mentawai, medi a Bali, Lombok e Sulawesi, più cari a Raja Ampat' },
      { voce: 'Pasti', nota: 'pochi euro a piatto nei warung' },
    ],
    nota: 'Le tariffe dei parchi cambiano spesso, e quasi sempre in salita: controllale sui siti ufficiali prima di partire. I prezzi indicati «nel viaggio» non sono confermati da fonti ufficiali.',
    cambio: id.budget.cambio,
    cambioFonti: id.budget.cambioFonti,
  },
  valigia: [
    ...id.valigia.filter((v) => v.gruppo !== 'Documenti'),
    { gruppo: 'Documenti', voci: ['Passaporto integro con 6 mesi di validità e due pagine bianche', 'Ricevuta e-VOA e dichiarazione All Indonesia', 'Voucher della tassa di Bali', 'Ricevute delle quote di Raja Ampat, se ci vai', 'Patente internazionale valida per le moto', 'Polizza con spese mediche, evacuazione e immersioni', 'Copia del passaporto da tenere sempre addosso', 'Certificato medico recente per l\'Ijen'] },
  ],
  lingua: id.lingua,
  frasario: id.frasario,
  numeri: id.numeri,
  pagineSito: [
    { titolo: 'La guida completa sul sito', path: '/viaggi/indonesia-isola-per-isola' },
    { titolo: 'Indonesia, scheda paese', path: '/destinazioni/indonesia' },
    { titolo: 'Giava, Bali e Gili in 14 giorni', path: '/viaggi/giava-bali-gili' },
    { titolo: 'Bali, Nusa e Komodo in 14 giorni', path: '/viaggi/bali-nusa-komodo' },
    { titolo: 'Bali, Sulawesi e Raja Ampat', path: '/viaggi/bali-sulawesi-raja-ampat' },
    { titolo: 'Sumatra e Mentawai', path: '/viaggi/sumatra-mentawai' },
    { titolo: 'Indonesia in 35 giorni', path: '/viaggi/indonesia-itinerario' },
  ],
  nonVerificato: [
    'Tassa locale di Nusa Penida e Lembongan per il 2026: Klungkung ha modificato il regolamento a luglio 2026, l\'importo in vigore per gli stranieri non è stato trovato',
    'Tassa surf delle Mentawai: importo non trovato su fonti ufficiali',
    'Importo della quota del parco marino di Raja Ampat: kkprajaampat.id lo mostra solo durante l\'ordine',
    'Stato del Rinjani a dicembre 2026: prenotazioni eRinjani sospese dal 1° settembre, nessuna notizia di riapertura; la chiusura di inizio 2027 non è ancora annunciata',
    'Ingressi a Tangkoko, Bunaken, Gunung Leuser e Tanjung Puting: nessuna tariffa ufficiale 2026 trovata',
    'Tariffe per stranieri di Borobudur e Prambanan: il sito InJourney le mostra solo in fase d\'acquisto',
    'Orari e prezzi di Mentawai Fast, delle barche per Nusa Penida, Lombok e le Gili e del traghetto Sorong-Waisai',
    'Coordinate di Tanjung Puting e del porto di Kumai: approssimate, perché i servizi di geocodifica non rispondevano il giorno della verifica. Le altre vengono dalla guida Indonesia e dalle schede del sito',
    'Contatti di Mentawai Tribe: il viaggio non li riporta',
  ],
  consultate: 'Consultate il 2 dicembre 2026. Tasse locali, chiusure dei parchi e rotte dei voli interni cambiano spesso: prima di pagare, guarda sempre la fonte ufficiale.',
  fonti: [
    ...id.fonti,
    ...bsr.fonti.filter((f) => fontiRajaAmpat.includes(f.id)),
    { id: 'tanjung-puting', titolo: 'Wikipedia, Parco nazionale di Tanjung Puting', url: 'https://en.wikipedia.org/wiki/Tanjung_Puting_National_Park' },
  ],
}
