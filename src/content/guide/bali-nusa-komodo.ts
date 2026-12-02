import type { Guida } from './types'
import { guidaIndonesia as id } from './indonesia-itinerario'

/**
 * Guida PDF «Bali, Nusa e Komodo in due settimane». Il racconto viene da
 * src/content/viaggi/84-bali-nusa-komodo.md (14 giorni in autonomia).
 * Il markdown è in lavorazione: la prima persona resta solo per ciò che la «Nota su questa bozza»
 * attribuisce a Rick (Kecak, tre notti su Penida, Padar all'alba, Rinca e i draghi, i contatti
 * Villa Jacques, Pande Wirta, Feby Yastika, Hendra, Kanha Loka). Il resto è impersonale.
 * Dei contatti privati (guide, noleggio) non si riportano i numeri: stanno sulla pagina Bali del sito.
 *
 * Le parti di Paese (ingresso, salute, sicurezza, emergenze, frasario, cambio) vengono dalla guida
 * Indonesia (indonesia-itinerario.ts, verificata il 2 dicembre 2026), importata e non modificata.
 * Komodo: tariffa 250.000 IDR, quota di 1.000 visitatori al giorno dal 1/4/2026 e possibile aumento,
 * dalle fonti di quella guida. Tassa delle Nusa: sistema «One Gate One Destination» dal 1/9/2026
 * (Perda Klungkung 4/2026), importi riportati dalla stampa e non da una fonte ufficiale.
 *
 * Distanze su strada: OSRM su OpenStreetMap, traffico libero. Voli e barche: linea d'aria.
 * Coordinate: OpenStreetMap e le coordinate già usate nella guida Indonesia e nelle schede del sito.
 */

const fontiUsate = [
  'vs-id', 'evisa', 'allindonesia', 'lovebali', 'bce', 'magma', 'monkeyforest', 'komodo', 'komodo-tariffa',
  'komodo-quota', 'ukgov-med', 'bimc', 'prese-id', 'osm', 'osrm',
]

const vociUfficiali = ['e-Visa Imigrasi', 'All Indonesia', 'Love Bali', 'Parco Nazionale di Komodo', 'MAGMA Indonesia', 'Sacred Monkey Forest Sanctuary']

export const guidaBaliNusaKomodo: Guida = {
  ...id,
  slug: 'bali-nusa-komodo',
  tripSlug: 'bali-nusa-komodo',
  titolo: 'Bali, Nusa e Komodo',
  sottotitolo: 'Ubud e le risaie, tre giorni tra Nusa Lembongan e Nusa Penida, due notti in barca nel Parco di Komodo e la danza Kecak a Uluwatu. Due settimane.',
  intro: [
    'Bali, le due Nusa e Komodo stanno bene insieme: le Nusa sono a mezz\'ora di barca da Sanur, Labuan Bajo a un volo diretto breve da Denpasar. In due settimane si mettono in fila risaie, scogliere e draghi senza passare più tempo in viaggio che fermi.',
    'Di Bali mi è rimasta impressa la danza Kecak a Uluwatu al tramonto, più di qualsiasi risaia o spiaggia: per questo il viaggio finisce lì. Su Nusa Penida ho fatto tre notti, e a Komodo ho dormito in barca per essere a Padar all\'alba.',
    'Regole d\'ingresso, parco di Komodo e contatti sono quelli verificati il 2 dicembre 2026 per la guida completa dell\'Indonesia. Orari e prezzi delle barche per le Nusa e la tassa delle isole cambiano spesso: dove non ho trovato una fonte ufficiale lo dico.',
  ],
  cosaInPiu: [
    'Una scheda per ogni giorno con distanze, tempi, coordinate GPS e un QR verso la pagina del sito',
    'e-VOA, All Indonesia, tassa di Bali e tassa delle Nusa: cosa pagare e dove',
    'Parco di Komodo: tariffa, quota di 1.000 visitatori al giorno e cosa chiedere all\'operatore della barca',
    'Le regole di sicurezza in mare tra correnti, mante e draghi',
    'Ambasciata, consolato onorario a Bali, ospedali di Bali, numeri di emergenza',
    'Frasario indonesiano di base',
  ],
  tappe: [
    { nome: 'Aeroporto di Denpasar', gps: [-8.74652, 115.16737], giorno: 'G1 · G7 · G12 · G14', etichetta: 'sinistra' },
    { nome: 'Ubud', gps: [-8.50672, 115.26271], giorno: 'G1-G3', etichetta: 'sopra' },
    { nome: 'Nusa Lembongan', gps: [-8.69076, 115.42929], giorno: 'G4', etichetta: 'sotto' },
    { nome: 'Nusa Penida', gps: [-8.74559, 115.53468], giorno: 'G5-G7', etichetta: 'destra' },
    { nome: 'Labuan Bajo', gps: [-8.48993, 119.87646], giorno: 'G7 · G10-G12', etichetta: 'destra' },
    { nome: 'Padar · Parco di Komodo', gps: [-8.6627, 119.55574], giorno: 'G8-G10', etichetta: 'sotto' },
    { nome: 'Uluwatu', gps: [-8.82937, 115.08434], giorno: 'G12-G14', etichetta: 'sotto' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrivo a Bali e strada per Ubud',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'Si atterra a Denpasar e si sale verso Ubud, la base dei primi tre giorni. Con tassa di Bali, e-VOA e dichiarazione All Indonesia già fatte online, ai controlli si passa più in fretta. Dall\'aeroporto a Ubud ci sono una quarantina di chilometri, ma con il traffico del sud servono da una a due ore: transfer dell\'alloggio, driver prenotato o app, controllando il punto di ritiro. A Ubud ho dormito a Villa Jacques, ed era bellissima. Se resta energia, una passeggiata tra Jalan Monkey Forest e il Palazzo di Ubud, dove la sera ci sono spesso danze balinesi. Cena in un warung con un nasi campur e a letto presto.',
      tratte: [{ da: 'Aeroporto di Denpasar', a: 'Ubud', km: 35, minuti: 36, nelMioViaggio: '1-2 ore secondo il traffico' }],
      luoghi: [
        { nome: 'Aeroporto Ngurah Rai (DPS)', indirizzo: 'Tuban, Kuta, Badung', gps: [-8.74652, 115.16737], nota: 'Niente treni. Taxi a tariffa fissa dal banco ufficiale (Ubud circa 300.000-450.000 IDR nel viaggio) o Grab e Gojek dal punto di ritiro dell\'app. Gli autisti che si offrono negli arrivi chiedono di più.', fonti: ['osm'] },
        { nome: 'Puri Saren Agung (Palazzo di Ubud)', indirizzo: 'Jl. Raya Ubud, Ubud', gps: [-8.50672, 115.26271], nota: 'Biglietti per le danze serali in vendita sul posto.', fonti: ['osm'] },
      ],
      mangiare: [{ nome: 'Warung di Ubud', cosa: 'Nasi campur, riso con piccoli assaggi di carne e verdure', indirizzo: 'Ubud', stato: 'non-provato', fonti: [] }],
      dormire: 'Ubud, Villa Jacques (si prenota sui portali di affitto delle ville).',
      nota: 'Fuso con l\'Italia: +7 ore in inverno, +6 in estate. Rupie dal bancomat dell\'aeroporto o di Ubud. Driver e guida per i giorni 2 e 3 da fissare già oggi.',
      costiNoti: ['Tassa turistica di Bali 150.000 IDR a persona, online su Love Bali'],
    },
    {
      numero: 2,
      titolo: 'Ubud e le risaie di Tegalalang',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'Le risaie di Tegalalang si vedono meglio prima delle otto, con la luce bassa sui terrazzamenti e i gruppi non ancora arrivati. Si scende su sentieri di terra e ponticelli di bambù; in alcuni punti i contadini chiedono una piccola offerta per passare. Altalene e nidi per le foto sono attrazioni private a pagamento. Chi sale sul Gunung Batur per l\'alba vede Tegalalang al ritorno. Poi la Monkey Forest, un parco con tre templi tra alberi enormi e centinaia di macachi: borsa chiusa, le scimmie non si toccano né si nutrono. A piedi il Pura Taman Saraswati con lo stagno di loto e il mercato. Il pomeriggio caldo è per una pausa.',
      tratte: [
        { da: 'Ubud', a: 'Tegalalang', km: 14, minuti: 17, nelMioViaggio: 'circa mezz\'ora' },
        { da: 'Ubud', a: 'Gunung Batur (partenza trekking)', km: 45, minuti: 38 },
      ],
      luoghi: [
        { nome: 'Risaie di Tegalalang', indirizzo: 'Kedisan, Tegallalang, Gianyar', gps: [-8.42855, 115.27988], biglietto: 'Circa 25.000 IDR, variabile secondo l\'accesso (nel viaggio)', fonti: ['osm'] },
        { nome: 'Gunung Batur', indirizzo: 'Kintamani, Bangli', gps: [-8.23942, 115.37796], nota: 'Ritiro in hotel tra le 2 e le 3, circa due ore di salita, con agenzia o alloggio.', fonti: ['osm'] },
        { nome: 'Sacred Monkey Forest Sanctuary', indirizzo: 'Jl. Monkey Forest, Padangtegal, Ubud 80571', telefono: '+62 361 972774', web: 'monkeyforestubud.com', gps: [-8.51873, 115.25832], orari: 'Tutti i giorni 9-18, ultimo ingresso alle 17', biglietto: 'Adulti 130.000 IDR, bambini 100.000 IDR', nota: 'A Bali c\'è la rabbia: niente contatto con le scimmie.', fonti: ['osm', 'monkeyforest', 'vs-id'] },
        { nome: 'Pura Taman Saraswati', indirizzo: 'Jl. Kajeng, Ubud', gps: [-8.50586, 115.26152], fonti: ['osm'] },
        { nome: 'Pasar Ubud (mercato)', indirizzo: 'Jl. Raya Ubud, Ubud', gps: [-8.50781, 115.26346], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Ubud, Villa Jacques.',
      nota: 'Nei templi spalle e gambe coperte; il sarong si presta o si noleggia all\'ingresso. Per lo scooter a Ubud Rick indica Feby Yastika, ma solo per chi lo sa già guidare bene.',
    },
    {
      numero: 3,
      titolo: 'Sidemen e la valle del Gunung Agung',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'Gita a Sidemen, ai piedi del Gunung Agung. Le terrazze sono meno turistiche di Tegalalang e i pullman quasi non arrivano. La strada scende verso Klungkung e risale nella valle con molte curve. Conviene partire presto: la cima dell\'Agung, il vulcano sacro di Bali, si vede meglio al mattino. Si cammina tra le risaie e ci si ferma in un warung con vista sul vulcano; i sentieri non sono segnati, e una guida del villaggio evita di finire nei cortili delle case. A Klungkung la Kerta Gosa, l\'antica sala di giustizia del regno, con i soffitti dipinti nello stile di Kamasan. Nella valle i laboratori del songket. Rientro prima del buio.',
      tratte: [
        { da: 'Ubud', a: 'Kerta Gosa (Klungkung)', km: 22, minuti: 17 },
        { da: 'Klungkung', a: 'Sidemen', km: 10, minuti: 16, nelMioViaggio: 'Ubud-Sidemen 1-1,5 ore' },
      ],
      luoghi: [
        { nome: 'Valle di Sidemen', indirizzo: 'Sidemen, Karangasem', gps: [-8.48443, 115.43867], fonti: ['osm'] },
        { nome: 'Kerta Gosa', indirizzo: 'Semarapura, Klungkung', gps: [-8.5355, 115.4039], biglietto: 'Biglietto modesto', nota: 'Coordinate dalla scheda Bali del sito.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Ubud. Chi vuole rallentare trova guesthouse tra le risaie di Sidemen.',
      nota: 'Nella valle pochi bancomat. Con il driver chiedi prima se benzina e parcheggi sono compresi. La Farnesina ricorda che l\'Agung resta attivo e può far chiudere l\'aeroporto con poco preavviso.',
    },
    {
      numero: 4,
      titolo: 'In barca veloce da Sanur a Nusa Lembongan',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'Al porto di Sanur con un driver, partendo presto: la mattina il traffico verso la costa si concentra proprio lì, e dentro il porto le app non caricano. Check-in al banco della compagnia almeno mezz\'ora prima. In circa mezz\'ora di barca si arriva a Nusa Lembongan, la più tranquilla delle Nusa; spesso si sbarca sulla spiaggia con i piedi in acqua. Il pomeriggio le mangrovie della costa nord-est, in barchetta quando la marea è alta, e Devil\'s Tear, la scogliera dove le onde esplodono contro la roccia: si resta dietro le rocce più alte. Al tramonto lo Yellow Bridge verso Nusa Ceningan e la Blue Lagoon. Dalla scogliera ci si tuffa solo con il mare calmo e mai da soli.',
      tratte: [
        { da: 'Ubud', a: 'Porto di Sanur', km: 20, minuti: 20, nelMioViaggio: '45 minuti-1 ora la mattina' },
        { da: 'Sanur', a: 'Nusa Lembongan', km: 19, minuti: 30, mezzo: 'barca veloce (linea d\'aria)', nelMioViaggio: 'circa mezz\'ora' },
      ],
      luoghi: [
        { nome: 'Porto di Sanur', indirizzo: 'Sanur, Denpasar', gps: [-8.66962, 115.26088], nota: 'Più compagnie e più corse al giorno; orari e prezzi cambiano. Prenota il giorno prima.', fonti: ['osm'] },
        { nome: 'Devil\'s Tear', indirizzo: 'Jungutbatu, Nusa Lembongan', gps: [-8.69076, 115.42929], nota: 'Le onde grandi arrivano senza preavviso.', fonti: ['osm'] },
        { nome: 'Mangrovie di Lembongan', indirizzo: 'Costa nord-est di Nusa Lembongan', nota: 'Giro di circa un\'ora, prezzo da concordare sul posto.', fonti: [] },
        { nome: 'Yellow Bridge e Blue Lagoon', indirizzo: 'Tra Nusa Lembongan e Nusa Ceningan', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Nusa Lembongan (nome non annotato).',
      nota: 'Sulle Nusa i turisti stranieri pagano una tassa all\'arrivo, separata da quella di Bali: dal 1° settembre 2026 il sistema «One Gate One Destination» la fa pagare al porto, più un biglietto per ogni sito principale, da comprare anche prima di partire con QR. Gli importi li dà la compagnia della barca.',
      costiNoti: ['Tassa delle Nusa circa 25.000 IDR per gli adulti stranieri (nel viaggio e stampa, non confermato)'],
    },
    {
      numero: 5,
      titolo: 'Da Lembongan a Nusa Penida: snorkeling con le mante',
      paginaSito: '/esperienze/indonesia/giornata-nusa-penida',
      racconto:
        'In mattinata una barca locale, organizzata con l\'alloggio, porta in pochi minuti a Nusa Penida. Giorno di mare: l\'uscita di snorkeling verso Manta Point tocca di solito anche Crystal Bay, Gamat Bay e la parete di Toyapakeh. Le uscite partono la mattina, con il mare più calmo, e decide l\'equipaggio se si va. Le mante ci sono spesso, ma non sempre; non si toccano e si guardano da qualche metro. A Manta Point c\'è spesso onda e l\'acqua è più fresca del previsto: chi non è sicuro chiede il giubbotto. Il pomeriggio per sistemarsi, sulla costa nord tra Toyapakeh e Ped o sul lato ovest. Su Penida ho fatto tre notti e la consiglio così: qui sono due per stare nei 14 giorni.',
      tratte: [{ da: 'Nusa Lembongan', a: 'Nusa Penida (Toyapakeh)', km: 4, minuti: 15, mezzo: 'barca locale (stima)', nelMioViaggio: 'pochi minuti' }],
      luoghi: [
        { nome: 'Crystal Bay', indirizzo: 'Sakti, Nusa Penida', gps: [-8.71552, 115.45749], nota: 'Tramonto e snorkeling vicino a riva.', fonti: ['osm'] },
        { nome: 'Manta Point', indirizzo: 'Costa sud-ovest di Nusa Penida', nota: 'Solo in uscita organizzata, con il mare buono. Chiedi se maschera, pinne e giubbotto sono compresi.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Nusa Penida, costa nord o lato ovest (nome non annotato).',
      nota: 'Pochi bancomat, sulla costa nord: arriva con i contanti. La sera si fissa il driver per domani, con partenza prima dell\'alba.',
    },
    {
      numero: 6,
      titolo: 'Nusa Penida: Kelingking, Broken Beach e Angel\'s Billabong',
      paginaSito: '/esperienze/indonesia/giornata-nusa-penida',
      racconto:
        'Partenza verso le sei per Kelingking Beach, la baia a forma di T-Rex: a metà giornata è una coda di persone su un sentiero ripido, all\'alba il belvedere è quasi vuoto. La discesa alla spiaggia richiede 30-45 minuti tra gradini, rocce e corrimano di bambù, e la risalita è più dura. Con la pioggia non si scende, e in spiaggia ci si bagna solo i piedi per le correnti. Poi Broken Beach, l\'arco di roccia sul mare, e Angel\'s Billabong, la piscina naturale sulla scogliera: bagno solo con la bassa marea e il mare calmo, perché le onde scavalcano il bordo. Chi preferisce la costa est va a Diamond Beach e Atuh: le due coste nello stesso giorno sono troppe.',
      tratte: [{ da: 'Toyapakeh', a: 'Kelingking', km: 14, minuti: 18, nelMioViaggio: 'strade lente: anche pochi km chiedono molto tempo' }],
      luoghi: [
        { nome: 'Kelingking Beach', indirizzo: 'Bunga Mekar, Nusa Penida', gps: [-8.75126, 115.47313], nota: 'Scarpe chiuse e acqua: sul sentiero non c\'è ombra.', fonti: ['osm'] },
        { nome: 'Angel\'s Billabong', indirizzo: 'Sakti, Nusa Penida', gps: [-8.73353, 115.44899], nota: 'Se il mare frange, si guarda e basta.', fonti: ['osm'] },
        { nome: 'Broken Beach', indirizzo: 'Sakti, Nusa Penida', nota: 'A pochi minuti a piedi da Angel\'s Billabong.', fonti: [] },
        { nome: 'Diamond Beach e Atuh', indirizzo: 'Pejukutan, costa est di Nusa Penida', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Nusa Penida, stesso alloggio.',
      nota: 'Strade strette, ripide e piene di buche: un driver con l\'auto toglie molti pensieri, con l\'elenco delle tappe concordato prima. Piccoli ingressi e parcheggi ai panorami, in contanti o con QR secondo il nuovo sistema.',
      costiNoti: ['Biglietto per sito principale circa 25.000 IDR per gli stranieri, dal 2026 (stampa, non confermato)'],
    },
    {
      numero: 7,
      titolo: 'Rientro a Sanur e volo per Labuan Bajo',
      paginaSito: '/destinazioni/indonesia/komodo',
      racconto:
        'Barca del mattino da Penida a Sanur e poi dritti all\'aeroporto di Denpasar per il volo su Labuan Bajo. Con il mare mosso le barche ritardano: meglio un volo nel primo pomeriggio, e in aeroporto un\'ora e mezza o due prima. Nei voli interni la franchigia del bagaglio da stiva può essere più bassa: controllala se viaggi con maschera, pinne e attrezzatura. Il volo diretto dura poco più di un\'ora, e l\'aeroporto di Labuan Bajo è a pochi minuti dal centro. Si passa dall\'operatore della barca a confermare orario e cosa è compreso. La sera il mercato serale di Kampung Ujung sul lungomare: il pesce si sceglie al banco, si paga a peso, il prezzo si chiede prima della griglia.',
      tratte: [
        { da: 'Nusa Penida', a: 'Sanur', km: 25, minuti: 40, mezzo: 'barca veloce (linea d\'aria)', nelMioViaggio: '30-45 minuti' },
        { da: 'Sanur', a: 'Aeroporto di Denpasar', km: 18, minuti: 19, nelMioViaggio: '30-60 minuti' },
        { da: 'Denpasar', a: 'Labuan Bajo (LBJ)', km: 520, minuti: 75, mezzo: 'volo (linea d\'aria)', nelMioViaggio: 'circa 1 ora e 15' },
      ],
      luoghi: [
        { nome: 'Aeroporto Komodo (LBJ)', indirizzo: 'Labuan Bajo, Manggarai Barat', nota: 'A pochi minuti dal porto e dagli hotel; quasi tutti organizzano il ritiro.', fonti: [] },
      ],
      mangiare: [{ nome: 'Mercato serale di Kampung Ujung', cosa: 'Pesce del giorno alla griglia, molto meno caro dei ristoranti sul porto', indirizzo: 'Lungomare di Labuan Bajo', stato: 'non-provato', fonti: [] }],
      dormire: 'Labuan Bajo, vicino al porto (nome non annotato).',
      nota: 'La Farnesina segnala molestie e aggressioni a turiste a Labuan Bajo e Flores: attenzione la sera nelle zone poco illuminate.',
    },
    {
      numero: 8,
      fino: 10,
      titolo: 'Tre giorni in barca nel Parco di Komodo',
      paginaSito: '/esperienze/indonesia/trekking-draghi-komodo',
      racconto:
        'Tre giorni e due notti a bordo: dormire in barca è l\'unico modo per essere a Padar all\'alba, prima dei gruppi. Io il liveaboard l\'ho fatto con Kanha Loka, e lo consiglio. Il primo giorno Kelor, con una salita breve e un bagno, poi Rinca, più selvaggia di Komodo, da chiedere espressamente: un\'ora a piedi con il ranger, che ha in mano solo un bastone biforcuto. I draghi stanno quasi sempre fermi, ma impressionano le dimensioni. Al tramonto la barca si ferma davanti a Kalong, da cui escono in volo le volpi volanti. Il secondo giorno si sbarca a Padar col buio: mezz\'ora di gradini fino alla cresta, sotto tre baie con tre sabbie diverse. Poi Pink Beach, dove lo snorkeling vale più della spiaggia, e nel pomeriggio l\'isola di Komodo da Loh Liang, con un percorso breve, medio o lungo dietro al ranger. Il terzo giorno, se correnti e stagione lo permettono, Manta Point, dove si snorkella con la guida lasciandosi portare dalla corrente mentre la barca segue, poi Taka Makassar, il banco di sabbia che emerge con la bassa marea, e Kanawa, con la barriera vicino a riva. Rientro a Labuan Bajo nel pomeriggio.',
      tratte: [
        { da: 'Labuan Bajo', a: 'Rinca (Loh Buaya)', km: 26, minuti: 120, mezzo: 'barca (linea d\'aria, via Kelor)' },
        { da: 'Rinca', a: 'Padar', km: 19, minuti: 90, mezzo: 'barca (linea d\'aria, via Kalong)' },
        { da: 'Padar', a: 'Pink Beach', km: 8, minuti: 40, mezzo: 'barca (linea d\'aria)' },
        { da: 'Pink Beach', a: 'Komodo (Loh Liang)', km: 4, minuti: 20, mezzo: 'barca (linea d\'aria)' },
        { da: 'Komodo', a: 'Kanawa', km: 29, minuti: 120, mezzo: 'barca (linea d\'aria, via Manta Point e Taka Makassar)' },
        { da: 'Kanawa', a: 'Labuan Bajo', km: 14, minuti: 50, mezzo: 'barca (linea d\'aria)' },
      ],
      luoghi: [
        { nome: 'Parco Nazionale di Komodo', indirizzo: 'Manggarai Barat, Nusa Tenggara Orientale', web: 'komodonationalpark.org', gps: [-8.58919, 119.46241], biglietto: 'Stranieri 250.000 IDR a persona al giorno, trekking, osservazione degli animali e snorkeling compresi; immersioni 25.000 IDR per attività. Il parco ha chiesto di salire a 350.000 IDR, senza data.', nota: 'Dal 1° aprile 2026 al massimo 1.000 visitatori al giorno: l\'operatore prenota per te, anche i turni di Padar.', fonti: ['komodo', 'komodo-tariffa', 'komodo-quota'] },
        { nome: 'Isola di Rinca (Loh Buaya)', indirizzo: 'Parco Nazionale di Komodo', gps: [-8.65927, 119.7256], nota: 'Solo con il ranger. Chi ha ferite aperte o il ciclo lo dice prima. Coordinate dalla scheda Komodo del sito.', fonti: [] },
        { nome: 'Pulau Padar', indirizzo: 'Parco Nazionale di Komodo', gps: [-8.6627, 119.55574], nota: 'Salita circa 30 minuti, ripida: frontale, scarpe chiuse e acqua.', fonti: ['osm'] },
        { nome: 'Pink Beach', indirizzo: 'Parco Nazionale di Komodo', gps: [-8.60137, 119.52052], nota: 'Si entra in acqua dove indica l\'equipaggio. Coordinate dalla scheda Komodo del sito.', fonti: [] },
        { nome: 'Isola di Komodo (Loh Liang)', indirizzo: 'Parco Nazionale di Komodo', gps: [-8.56831, 119.5069], nota: 'In fila dietro al ranger, niente avvicinamenti per le foto. Coordinate dalla scheda Komodo del sito.', fonti: [] },
        { nome: 'Manta Point e Taka Makassar', indirizzo: 'Parco Nazionale di Komodo', nota: 'Le mante non si inseguono e non si toccano; con le pinne si resta sopra il corallo, mai appoggiati.', fonti: [] },
        { nome: 'Kelor, Kalong e Kanawa', indirizzo: 'Parco Nazionale di Komodo', nota: 'Spot e orari dipendono dalle maree: li decide l\'equipaggio.', fonti: [] },
      ],
      mangiare: [{ nome: 'Cucina di bordo', cosa: 'Riso, pesce e verdure dell\'equipaggio', stato: 'non-provato', fonti: [] }],
      dormire: 'Due notti a bordo, poi Labuan Bajo (alloggio da prenotare prima di imbarcarsi).',
      nota: 'Prima di pagare chiedi com\'è la cabina, se l\'attrezzatura da snorkeling è compresa, chi paga i biglietti del parco, e controlla i giubbotti. La Farnesina chiede di evitare le traversate dopo il tramonto. Contanti per le mance all\'equipaggio e ai ranger.',
      costiNoti: ['Tour di 3 giorni e 2 notti: prezzo variabile secondo barca e cabina (nel viaggio)'],
    },
    {
      numero: 11,
      titolo: 'Labuan Bajo, giorno di margine',
      paginaSito: '/destinazioni/indonesia/komodo',
      racconto:
        'Un giorno tenuto libero apposta. Se il meteo ha fatto saltare un\'uscita, qui si recupera. Se tutto è andato liscio, è il giorno per un\'immersione con un centro diving della città, con brevetto e libretto: le uscite partono la mattina presto, con due o tre immersioni e rientro nel pomeriggio. Tra l\'ultima immersione e il volo le linee guida più diffuse chiedono almeno 18 ore dopo più immersioni: con il volo di domani si scende solo al mattino e solo se il volo è nel pomeriggio. Chi non si immerge va alla grotta di Batu Cermin, a pochi chilometri dal centro, o a Cunca Wulang, un canyon con le pozze a circa un\'ora d\'auto.',
      tratte: [
        { da: 'Labuan Bajo', a: 'Grotta di Batu Cermin', km: 4, minuti: 5 },
        { da: 'Labuan Bajo', a: 'Cunca Wulang', km: 30, minuti: 60, nelMioViaggio: 'circa un\'ora (stima del viaggio)' },
      ],
      luoghi: [
        { nome: 'Grotta di Batu Cermin', indirizzo: 'Labuan Bajo, Komodo, Manggarai Barat', gps: [-8.48374, 119.89796], nota: 'Dentro con una guida locale e il casco. Coordinate dalla scheda Komodo del sito.', fonti: [] },
        { nome: 'Cascata di Cunca Wulang', indirizzo: 'Entroterra di Labuan Bajo', nota: 'Bagno nelle pozze nella stagione secca, con guida o autista.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Labuan Bajo (nome non annotato).',
      costiNoti: ['Immersioni: tassa del parco 25.000 IDR per attività, più il centro diving'],
    },
    {
      numero: 12,
      titolo: 'Volo per Bali e arrivo a Uluwatu',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'Volo di metà giornata da Labuan Bajo a Denpasar e strada verso Uluwatu, sulla punta sud di Bali, vicina all\'aeroporto. Le distanze tra spiagge, tempio e alloggi non si fanno a piedi: servono un driver, le app o uno scooter per chi ha esperienza. Il sud attorno a Seminyak e Canggu è cemento e traffico; Uluwatu ha la stessa costa con più carattere. Per dormire la zona tra Bingin, Padang Padang e Suluban. Il pomeriggio è per riposare dopo i giorni in barca, la sera un warung sulle scogliere di Bingin al tramonto.',
      tratte: [
        { da: 'Labuan Bajo', a: 'Denpasar', km: 520, minuti: 75, mezzo: 'volo (linea d\'aria)', nelMioViaggio: 'circa 1 ora e 15' },
        { da: 'Aeroporto di Denpasar', a: 'Uluwatu', km: 21, minuti: 29, nelMioViaggio: '45 minuti-1 ora' },
      ],
      luoghi: [{ nome: 'Spiaggia di Bingin', indirizzo: 'Pecatu, Kuta Selatan', gps: [-8.80567, 115.11307], fonti: ['osm'] }],
      mangiare: [{ nome: 'Warung sulla scogliera di Bingin', cosa: 'Cena guardando il sole scendere sull\'oceano', indirizzo: 'Bingin, Uluwatu', stato: 'non-provato', fonti: [] }],
      dormire: 'Uluwatu, tra Bingin, Padang Padang e Suluban (nome non annotato).',
      nota: 'Informati oggi su orari e biglietti della Kecak di domani.',
    },
    {
      numero: 13,
      titolo: 'Uluwatu: spiagge e danza Kecak al tramonto',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'Le spiagge di Uluwatu stanno in fondo a scalinate nella roccia: Padang Padang, Bingin, Suluban con il bar nella grotta. Si va la mattina, con le scale in ombra e la bassa marea, perché a Suluban e Bingin con l\'alta la sabbia quasi sparisce. Il reef è affilato e vicino alla superficie: si entra dove entrano gli altri. Per una lezione di surf Rick indica Hendra, che insegna a Kuta. Nel tardo pomeriggio il Pura Luhur Uluwatu, sul bordo di una falesia a picco sull\'oceano, con il sarong dato all\'ingresso e il sentiero lungo la scogliera. Al tramonto la danza Kecak, decine di uomini in cerchio che fanno tutta la musica con la voce: di Bali è la cosa che mi è rimasta più impressa. Arriva con un\'ora di anticipo.',
      tratte: [],
      senzaStrada: 'Driver, app o scooter tra spiagge e tempio.',
      luoghi: [
        { nome: 'Pura Luhur Uluwatu', indirizzo: 'Jl. Raya Uluwatu, Pecatu, Kuta Selatan', gps: [-8.82937, 115.08434], nota: 'Ingresso al tempio e Kecak separati. Kecak circa 150.000 IDR, verso le 18 (nel viaggio). Le scimmie rubano occhiali, telefoni e cappelli.', fonti: ['osm'] },
        { nome: 'Spiaggia di Padang Padang', indirizzo: 'Pecatu, Kuta Selatan', gps: [-8.84388, 115.18928], biglietto: 'Circa 15.000 IDR per gli stranieri, in contanti (nel viaggio)', fonti: ['osm'] },
        { nome: 'Spiaggia di Suluban', indirizzo: 'Pecatu, Kuta Selatan', gps: [-8.81555, 115.08832], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Uluwatu.',
      nota: 'La Farnesina segnala forti correnti sulle spiagge dell\'Oceano Indiano e casi mortali di metanolo in alcolici contraffatti e arak: bottiglie sigillate e locali autorizzati.',
    },
    {
      numero: 14,
      titolo: 'Partenza da Denpasar',
      paginaSito: '/viaggi/bali-nusa-komodo',
      racconto:
        'Da Uluwatu all\'aeroporto la strada è breve, ma il traffico del sud è imprevedibile: per i voli internazionali in aeroporto almeno tre ore prima. Se il volo parte la sera resta una mattina di mare, con un late check-out per la doccia dopo l\'ultimo bagno. Chi ha il pomeriggio libero si ferma a Jimbaran, sulla strada per l\'aeroporto, per il pesce alla griglia sulla spiaggia al tramonto. Le rupie avanzate si spendono prima dei controlli.',
      tratte: [{ da: 'Uluwatu', a: 'Aeroporto di Denpasar', km: 21, minuti: 29, nelMioViaggio: '30 minuti-1 ora' }],
      luoghi: [{ nome: 'Aeroporto Ngurah Rai (DPS)', indirizzo: 'Tuban, Kuta, Badung', gps: [-8.74652, 115.16737], fonti: ['osm'] }],
      mangiare: [{ nome: 'Ristoranti sulla spiaggia di Jimbaran', cosa: 'Pesce alla griglia al tramonto', indirizzo: 'Jimbaran', stato: 'non-provato', fonti: [] }],
      dormire: 'Nessun pernottamento.',
    },
  ],
  mappa: {
    percorso: ['Aeroporto', 'Ubud', 'Nusa Lembongan', 'Nusa Penida', 'Labuan Bajo', 'Padar'],
    ritorno: ['Padar', 'Labuan Bajo', 'Uluwatu'],
    legenda: 'Linea piena: Bali, le Nusa e il volo per Labuan Bajo. Tratteggio: il giro in barca nel parco e il volo di ritorno verso Uluwatu.',
    notaTempi: 'Tempi su strada stimati senza traffico (OSRM su OpenStreetMap): nel sud di Bali servono quasi sempre di più, e la colonna dei tempi annotati lo dice. Voli e barche sono in linea d\'aria, con i tempi del viaggio o stimati.',
    notaTempiFonti: ['osrm'],
    scalaKm: 100,
  },
  pass: {
    nome: 'Documenti, tasse e prenotazioni',
    titolo: 'Cosa compilare, pagare e prenotare prima',
    occhiello: 'La prima decisione',
    regola:
      'Per entrare servono il visto all\'arrivo (e-VOA, 500.000 IDR, 30 giorni: per due settimane basta) e la dichiarazione All Indonesia, nei tre giorni prima dell\'arrivo. A Bali si pagano 150.000 IDR di tassa turistica online, sulle Nusa una tassa locale al porto e i biglietti dei siti. Il Parco di Komodo ha una quota di 1.000 visitatori al giorno: la barca con le notti a bordo va prenotata presto, con i turni di Padar già fissati dall\'operatore.',
    scenari: [
      { situazione: 'Barca per le Nusa', scelta: 'Prenota il giorno prima, dalla compagnia; arriva al porto di Sanur mezz\'ora prima con un driver' },
      { situazione: 'Liveaboard a Komodo', scelta: 'Prenota prima di partire e chiedi per iscritto cosa è incluso: cabina, attrezzatura, biglietti del parco, turni di Padar' },
      { situazione: 'Immersioni', scelta: 'Centro diving prenotato in anticipo; tassa del parco 25.000 IDR per attività; almeno 18 ore prima del volo' },
      { situazione: 'Volo per Labuan Bajo', scelta: 'Primo pomeriggio del giorno 7, per avere margine sulla barca da Penida' },
    ],
    esito: 'Il giorno 11 a Labuan Bajo è il cuscinetto del viaggio: non riempirlo prima di sapere come è andato il mare.',
    fonti: ['vs-id', 'evisa', 'allindonesia', 'lovebali', 'komodo-quota', 'komodo-tariffa', 'nusa-onegate'],
  },
  primaDiPartire: id.primaDiPartire.map((sez) => ({
    ...sez,
    righe: sez.righe
      .filter((r) => !['Uscita', 'Nyepi', 'Sulawesi', 'Sumatra', 'Villaggi'].includes(r.voce))
      .map((r) => {
        if (r.voce === 'Quando andare') return { ...r, valore: 'Da aprile a ottobre, la stagione secca di Bali e delle Nusa; a Komodo dura fino a dicembre. Per le traversate conta il mare più della pioggia: con il mare mosso le barche ritardano o non partono. Piogge da ottobre ad aprile.' }
        if (r.voce === 'Fuso orario') return { ...r, valore: 'Bali, le Nusa e Flores sono tutte in WITA: +7 ore con l\'ora solare italiana (da fine ottobre a fine marzo), +6 con l\'ora legale. L\'Indonesia non cambia l\'ora.' }
        if (r.voce === 'Carte e contanti') return { ...r, valore: 'A Bali le carte passano quasi ovunque, ma non perderle di vista durante il pagamento. Sulle Nusa e a Labuan Bajo servono contanti: su Penida i bancomat sono pochi e sulla costa nord. Contanti anche per le mance in barca.' }
        if (r.voce === 'Malaria') return { ...r, valore: 'Flores e il Parco di Komodo sono nelle province orientali indicate come endemiche: profilassi da valutare con il medico. Bali non è indicata dalla Farnesina.' }
        if (r.voce === 'Voli interni') return { ...r, valore: 'Due voli, Denpasar-Labuan Bajo e ritorno, diretti con più compagnie che cambiano: controlla le rotte quando prenoti. Le eruzioni possono chiudere gli aeroporti con poco preavviso.' }
        return r
      }),
  })).concat([
    {
      titolo: 'Mare, Nyepi e varianti',
      righe: [
        { voce: 'Correnti', valore: 'Forti tra le isole di Komodo e attorno a Penida: si nuota solo dove dice l\'equipaggio, mai da soli, e prima di salire si controllano i giubbotti.', fonti: ['vs-id'] },
        { voce: 'Tassa delle Nusa', valore: 'Dal 1° settembre 2026 i turisti stranieri pagano al porto l\'ingresso all\'isola e un biglietto per ogni sito principale, anche online con QR prima di partire da Bali. Importi da confermare con la compagnia della barca.', fonti: ['nusa-onegate', 'nusa-tassa'] },
        { voce: 'Nyepi', valore: 'Il capodanno balinese, a marzo con data variabile: Bali si ferma per 24 ore e l\'aeroporto chiude. Se cade nelle tue date, sposta i voli per Labuan Bajo.' },
        { voce: 'Con un giorno in più', valore: 'Una terza notte su Nusa Penida, per l\'altra costa.' },
        { voce: 'Con un giorno in meno', valore: 'Salta Sidemen; il giorno di margine a Labuan Bajo conviene tenerlo.' },
      ],
    },
  ]),
  emergenze: {
    numeri: id.emergenze.numeri,
    ambasciata: id.emergenze.ambasciata,
    ospedali: id.emergenze.ospedali.filter((o) => o.nome.startsWith('BIMC')),
  },
  contatti: [
    { gruppo: 'Siti ufficiali', voci: id.contatti[0].voci.filter((v) => vociUfficiali.includes(v.nome)) },
    { gruppo: 'Trasporti', voci: id.contatti[1].voci.filter((v) => v.nome !== 'KAI e app Access by KAI') },
    {
      gruppo: 'Contatti citati nel viaggio',
      nota: 'Sono i contatti che Rick consiglia. I numeri di guide e privati non sono in questa guida: li trovi nella pagina Bali del sito.',
      voci: [
        { nome: 'Villa Jacques', cosa: 'Ubud, dove ha dormito Rick: «era bellissima». Si prenota sui portali di affitto delle ville', indirizzo: 'Ubud', stato: 'usato', fonti: [] },
        { nome: 'Pande Wirta', cosa: 'Guida che parla italiano a Bali: «bravo e professionale»', stato: 'usato', fonti: [] },
        { nome: 'Feby Yastika', cosa: 'Noleggio scooter a Ubud', stato: 'usato', fonti: [] },
        { nome: 'Hendra', cosa: 'Lezioni di surf a Kuta', stato: 'usato', fonti: [] },
        { nome: 'Kanha Loka', cosa: 'Liveaboard nel Parco di Komodo, consigliato da Rick', indirizzo: 'Labuan Bajo', stato: 'usato', avviso: 'Contatti non riportati nel viaggio: cercali sui canali ufficiali dell\'operatore.', fonti: [] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Voli Italia-Denpasar e ritorno' },
      { voce: 'Voli Denpasar-Labuan Bajo e ritorno' },
      { voce: 'Visto e tassa di Bali', costo: '500.000 IDR + 150.000 IDR', nota: 'Viaggiare Sicuri e Love Bali' },
      { voce: 'Tassa delle Nusa e biglietti dei siti', costo: 'circa 25.000 IDR ciascuno', nota: 'stampa, non confermato' },
      { voce: 'Barche veloci Sanur-Lembongan e Penida-Sanur', nota: 'variabile secondo compagnia e stagione' },
      { voce: 'Monkey Forest', costo: '130.000 IDR' },
      { voce: 'Parco di Komodo', costo: '250.000 IDR al giorno', nota: 'immersioni 25.000 IDR per attività; possibile aumento a 350.000 IDR' },
      { voce: 'Barca con 2 notti a bordo', nota: 'variabile secondo barca e cabina' },
      { voce: 'Driver a Bali', costo: '300.000-600.000 IDR a tratta', nota: 'indicativo, dal viaggio Giava-Bali-Gili' },
      { voce: 'Kecak a Uluwatu', costo: 'circa 150.000 IDR', nota: 'indicativo, dal viaggio' },
      { voce: 'Alloggi', nota: 'nella media a Bali e sulle Nusa, ampia scelta a Labuan Bajo' },
      { voce: 'Pasti', nota: 'pochi euro nei warung e al mercato serale, di più nei locali turistici' },
    ],
    nota: 'I prezzi «indicativi» sono quelli annotati nel viaggio: controllali prima di pagare. Barche e tasse delle Nusa cambiano spesso.',
    cambio: id.budget.cambio,
    cambioFonti: id.budget.cambioFonti,
  },
  valigia: [
    { gruppo: 'Documenti', voci: ['Passaporto integro con 6 mesi di validità e due pagine bianche', 'Ricevuta e-VOA e dichiarazione All Indonesia', 'Voucher della tassa di Bali', 'Brevetto e libretto, se ti immergi', 'Patente internazionale valida per le moto, se guidi lo scooter', 'Polizza con spese mediche, rimpatrio e immersioni'] },
    { gruppo: 'Mare e barca', voci: ['Maschera personale', 'Crema solare reef safe', 'Maglietta per lo snorkeling', 'Sacca stagna', 'Scarpette da scoglio', 'Cappello', 'Contanti per le mance'] },
    { gruppo: 'Camminate', voci: ['Scarpe chiuse con buona presa per Kelingking e Padar', 'Frontale', 'Borraccia'] },
    { gruppo: 'Templi e salute', voci: ['Sarong o pantaloni lunghi leggeri', 'Repellente', 'Farmaci personali e antidiarroico', 'Profilassi antimalarica, se decisa con il medico'] },
  ],
  pagineSito: [
    { titolo: 'Il viaggio completo', path: '/viaggi/bali-nusa-komodo' },
    { titolo: 'Bali', path: '/destinazioni/indonesia/bali' },
    { titolo: 'Komodo', path: '/destinazioni/indonesia/komodo' },
    { titolo: 'Una giornata a Nusa Penida', path: '/esperienze/indonesia/giornata-nusa-penida' },
    { titolo: 'I draghi di Komodo', path: '/esperienze/indonesia/trekking-draghi-komodo' },
  ],
  nonVerificato: [
    'Importi della tassa delle Nusa e dei biglietti dei siti: circa 25.000 IDR secondo viaggio e stampa, nessun testo ufficiale del Comune di Klungkung consultato',
    'Orari e prezzi delle barche veloci Sanur-Lembongan e Penida-Sanur, e delle uscite di snorkeling',
    'Rotte e compagnie dei voli Denpasar-Labuan Bajo',
    'Prezzi di Tegalalang, Padang Padang, Kerta Gosa e della Kecak di Uluwatu: solo viaggio e stampa',
    'Ospedali a Nusa Penida e a Labuan Bajo: l\'elenco del governo britannico non ne riporta',
    'Coordinate dal sito, non da OpenStreetMap: Kerta Gosa, Rinca, Pink Beach, Loh Liang, Batu Cermin. Mancano Yellow Bridge, Blue Lagoon, mangrovie, Toyapakeh, Broken Beach, Diamond Beach, Manta Point, Kelor, Kalong, Taka Makassar, Kanawa, Cunca Wulang, aeroporto di Labuan Bajo, Kampung Ujung e Jimbaran: la geocodifica non rispondeva il giorno della verifica. Nusa Lembongan è segnata su Devil\'s Tear',
    'Tratte in barca nel parco: distanze in linea d\'aria tra coordinate approssimate, tempi stimati',
    'Contatti di Kanha Loka: nel viaggio e nella pagina dei consigli non ci sono',
  ],
  consultate: 'Consultate il 2 dicembre 2026. Prezzi, tasse locali e regole del parco cambiano spesso: prima di pagare, guarda sempre la fonte ufficiale.',
  fonti: [
    ...id.fonti.filter((f) => fontiUsate.includes(f.id)),
    { id: 'nusa-onegate', titolo: 'Bali.live, a Nusa Penida il sistema «One Gate One Destination» (1/9/2026)', url: 'https://bali.live/p/jams-of-cars-and-people-a-new-tourist-fee-system-is-up-and-running-on-nusa-penida' },
    { id: 'nusa-tassa', titolo: 'Stamped Nomad, Nusa Penida: 25.000 IDR per sito dal 1° agosto 2026', url: 'https://www.stampednomad.com/updates/indonesia-charges-tourists-idr-25000-per-stop-in-nusa-penida-as-of-aug-1' },
  ],
}
