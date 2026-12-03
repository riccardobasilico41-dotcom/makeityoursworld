import type { Destinazione } from '@/lib/types'

// La Francia è organizzata per temi e per regioni-carattere: vedi il commento
// in src/content/paesi/francia.ts. Nessun nome di hotel, ristorante, operatore
// o domaine è stato inventato. Prezzi, contingentamenti e regole di accesso
// cambiano ogni stagione e sono la parte che invecchia più in fretta: vanno
// riverificati prima di partire.

export const destinazioniFrancia: Destinazione[] = [
  {
    slug: 'costa-azzurra',
    paeseSlug: 'francia',
    ordine: 1,
    nome: 'Costa Azzurra',
    tipologia: ['mare', 'città', 'arte'],
    giorniConsigliati: '7-10 giorni usando una sola base',
    visitataPersonalmente: true,
    introduzione:
      'Centoventi chilometri di costa tra Cassis e Mentone. Uno dietro l\'altro ci stanno una città di mezzo milione di abitanti che l\'UNESCO ha riconosciuto per aver inventato la villeggiatura, il porto turistico più importante del Mediterraneo, tre musei di Picasso, una fondazione d\'arte moderna tra le più importanti d\'Europa e un parco nazionale alpino a un\'ora e mezza dalla spiaggia. È anche il pezzo di Francia che più soffre la propria fama: in luglio e agosto la costa è un ingorgo continuo e i prezzi non hanno rapporto con niente.',
    percheAndarci:
      'Nessun\'altra costa mediterranea ha così tante cose diverse a venti minuti l\'una dall\'altra, ed è uno dei pochi posti al mondo dove a febbraio si può sciare al mattino e stare al sole in riva al mare nel pomeriggio. I mesi migliori sono maggio, ottobre e, a sorpresa, gennaio. Agosto molto meno.',
    cosaVedere: [
      '**Antibes**: la città vecchia dentro i bastioni, il **Marché Provençal** al mattino sul Cours Masséna, il **Musée Picasso** nel Château Grimaldi, dove Picasso lavorò nell\'autunno del 1946, e **Port Vauban**, il porto più grande del Mediterraneo per tonnellaggio, con il molo degli yacht enormi',
      '**Il Cap d\'Antibes** e il sentiero del litorale che ne gira la punta: gratuito, sul mare, e quasi nessuno lo fa',
      '**Nizza**: la Promenade des Anglais, il Vieux Nice, il mercato del **Cours Saleya**, la Colline du Château e i musei **Matisse** e **Chagall** a Cimiez. Dal 2021 la città è patrimonio UNESCO come luogo in cui è nata la villeggiatura invernale',
      '**Villefranche-sur-Mer** con la rada profonda e la cappella decorata da **Cocteau**, e **Saint-Jean-Cap-Ferrat** con la **Villa Ephrussi de Rothschild** e i suoi nove giardini tematici',
      '**Èze**, villaggio arroccato con il giardino esotico in cima, e il **Sentier Nietzsche** che ci sale dal mare',
      '**Cannes** con Le Suquet e il mercato Forville, e davanti le **Isole di Lerino**: Sainte-Marguerite con il forte della Maschera di Ferro e Saint-Honorat con l\'abbazia dove i monaci coltivano la vigna',
      '**Saint-Paul-de-Vence** e la **Fondation Maeght**, e a Vence la **Chapelle du Rosaire**, che Matisse progettò in ogni dettaglio (vetrate, ceramiche, paramenti) e considerava il proprio capolavoro',
      '**Mentone**, il punto più caldo della costa, con i giardini botanici e la Festa del Limone di febbraio',
      '**Grasse** per il profumo, **Biot** per il vetro soffiato, **Vallauris** per le ceramiche di Picasso',
      '**Il Mercantour e la Valle delle Meraviglie**, con migliaia di incisioni rupestri dell\'età del Bronzo sotto il Monte Bego, a un\'ora e mezza dal mare',
    ],
    cosaFare: [
      'Il **sentiero del litorale del Cap d\'Antibes**: è la cosa migliore della costa e non costa niente (c\'è una scheda esperienza dedicata)',
      'Il **mercato di Antibes** o il **Cours Saleya** al mattino, che è dove la costa vive la sua giornata normale',
      'Le **Isole di Lerino** in traghetto da Cannes, per capire cosa c\'era prima degli alberghi',
      'La **Grande Corniche** in auto da Nizza a Mentone, con le tre corniches a quote diverse',
      'Sciare a **Isola 2000, Auron o Valberg** e scendere al mare nel pomeriggio: si può fare sul serio',
      'Il **Train des Pignes** da Nizza verso l\'entroterra, una ferrovia a scartamento ridotto che lascia la costa e sale',
    ],
    doveDormire:
      'Conta più la base della struttura, ed è il tema del primo confronto qui sotto. In generale **il treno regionale lungo la costa è ottimo**: si dorme in un posto e ci si muove ovunque senza auto, che in estate è un vantaggio enorme. Antibes e Villefranche sono i compromessi migliori tra prezzo, posizione e vivibilità. Nizza ha l\'offerta più ampia e l\'aeroporto. Cannes costa di più, e nella settimana del festival è impraticabile. Mentone è la più economica e la più lontana da tutto.',
    doveMangiare:
      'La cucina nizzarda è mediterranea e povera, e con quella francese classica c\'entra poco: **socca** (una focaccia di farina di ceci cotta nel forno a legna e servita bollente, a pezzi, in coppette di carta), **pissaladière** (cipolle, acciughe, olive), **pan bagnat**, **petits farcis**, **ratatouille**, e la **salade niçoise**, che nella versione locale **non ha né patate né fagiolini cotti**: è un\'insalata cruda, e la questione qui è presa molto sul serio. Poi la **daube** di manzo, la **bouillabaisse** più a ovest verso Marsiglia, e i **vini di Bellet**, la denominazione minuscola che sta dentro il comune di Nizza. In generale **il menù di mezzogiorno** costa la metà di quello della sera, e sui lungomare si paga la posizione.',
    comeArrivare: "L'aeroporto di **Nizza Costa Azzurra** è il secondo di Francia e sta sulla costa: il **tram linea 2** porta al centro e al porto in circa 30 minuti, con una corsa da circa 1,70 € più 2 € per la tessera ricaricabile, fino a tarda sera. Per **Antibes** si prende il treno regionale dalla stazione Nice Aéroport, circa 20 minuti. In treno l'alta velocità arriva da Parigi in circa sei ore; dall'Italia la linea costiera passa da Ventimiglia. In auto c'è l'autostrada A8, a pedaggio, lungo tutta la costa.",
    comeSpostarsi:
      '**Quasi sempre la risposta giusta è il treno regionale lungo la costa**: collega Cannes, Antibes, Nizza, Monaco e Mentone con corse frequenti, costa pochissimo e salta il traffico, che d\'estate è quello che rovina le giornate. Gli autobus regionali del dipartimento hanno tariffe molto basse e coprono anche l\'entroterra; **le formule tariffarie cambiano spesso, conviene controllarle prima**. L\'auto serve solo per l\'entroterra e per il Mercantour, e ovunque altrove è un peso: **in tutte le città costiere il parcheggio è caro, scarso e d\'estate una battaglia**.',
    periodoMigliore:
      '**maggio-giugno e da metà settembre a ottobre.** **Luglio e agosto sono il momento peggiore**: traffico, spiagge piene, prezzi al massimo, e una città come Antibes triplica gli abitanti. **L\'inverno è il segreto meglio custodito della costa**: da dicembre a marzo il clima è mite e i sentieri sul mare sono vuoti; a febbraio ci sono la mimosa in fiore, la Festa del Limone a Mentone e il Carnevale di Nizza, e le stazioni di sci del Mercantour sono a un\'ora e mezza. Aprile e ottobre sono i mesi ideali per i sentieri costieri.',
    costi: "In alta stagione è tra le zone più care di Francia; da ottobre a marzo i prezzi tornano normali. I musei costano poco (il Picasso di Antibes e i musei municipali di Nizza hanno prezzi contenuti), i trasporti regionali pochissimo, gli alloggi molto. Le due voci che sfuggono di mano sono **il parcheggio** e **gli stabilimenti balneari privati**, dove in alta stagione un lettino costa quanto una cena. Budget indicativo al giorno a persona, con la doppia divisa in due: basso 80-110 €, medio 150-220 €, alto oltre 350 € (luglio e agosto in cima alla forbice).",
    erroriDaEvitare: [
      '**Venire in luglio o agosto con l\'auto e senza aver prenotato il parcheggio.** È l\'errore che rovina più soggiorni: si passa la giornata in coda sulla costiera e a girare in cerca di un posto',
      'Prenotare a Cannes nella settimana del festival senza saperlo: la città diventa impraticabile e i prezzi si moltiplicano',
      'Non usare il treno costiero, che è frequente, economico e nelle ore di punta più veloce dell\'auto',
      'Aspettarsi spiagge di sabbia: **gran parte della costa, Nizza compresa, è di ciottoli**. Le scarpette di gomma cambiano la giornata; le spiagge di sabbia vera stanno più a ovest, verso Antibes-Juan e Cannes',
      'Fermarsi sulla fascia costiera. **L\'entroterra comincia a dieci chilometri dal mare** ed è lì che la Costa Azzurra è ancora sé stessa',
      'Ordinare una salade niçoise aspettandosi le patate, e discuterne con un nizzardo',
      'Dare per scontato che il Mercantour sia sempre raggiungibile: **la tempesta Alex del 2020 ha devastato le valli della Roya e della Vésubie** e la viabilità è stata ricostruita a tappe. Prima di salire conviene controllare lo stato delle strade',
    ],
    confronti: [
      {
        titolo: 'Dove mettere base sulla Costa Azzurra',
        introduzione:
          'In treno la costa si attraversa da un capo all\'altro in un\'ora e mezza, quindi la base non limita quello che si vede. Cambia quanto si spende, quanta gente si ha intorno e che serate si fanno. È la decisione più importante del viaggio, e quasi sempre si prende a caso.',
        opzioni: [
          {
            nome: 'Nizza',
            sintesi: 'La città vera: mezzo milione di abitanti, aeroporto, tram, musei, un centro storico che vive tutto l\'anno e la scelta di alloggi più ampia della costa.',
            costo: 'media-alta, con la forbice più ampia della costa: si trova di tutto',
            durata: 'ottima anche per soggiorni lunghi',
            pro: [
              'L\'unica base che funziona del tutto senza auto: aeroporto, stazione, tram e treni costieri',
              'Musei di primo livello (Matisse, Chagall, MAMAC) a prezzi contenuti',
              'Il Vieux Nice e il Cours Saleya sono vivi tutto l\'anno, anche fuori stagione',
              'La scelta di alloggi più ampia, e la più facile da trovare fuori stagione',
            ],
            contro: [
              'È una città, con i problemi di una città: traffico, rumore, borseggi nelle zone turistiche',
              'La spiaggia è di ciottoli grossi, e per molti è una delusione',
              'In alta stagione la Promenade è satura',
            ],
            perChi: 'Chi viaggia senza auto, chi vuole musei e vita cittadina, chi arriva in aereo per pochi giorni.',
          },
          {
            nome: 'Antibes e Juan-les-Pins',
            sintesi: 'Il compromesso migliore della costa: una città vecchia dentro i bastioni, un mercato vero, spiagge di sabbia, il Cap con i sentieri, e il treno per tutto il resto.',
            costo: 'media, parecchio sotto Cannes e Saint-Jean-Cap-Ferrat',
            durata: 'la base ideale per 7-10 giorni',
            pro: [
              'La città vecchia è abitata e il Marché Provençal è un mercato di quartiere, non una scenografia',
              'Spiagge di sabbia, che su questa costa non sono scontate',
              'Il Cap d\'Antibes con il sentiero del litorale a venti minuti a piedi dal centro',
              'Il Musée Picasso nel castello dove Picasso ha lavorato, con la vista sul mare dalla terrazza',
              'Posizione centrale: Cannes a un quarto d\'ora di treno, Nizza a venti minuti',
            ],
            contro: [
              'D\'estate Juan-les-Pins è rumorosa fino a notte fonda: chi cerca silenzio stia dalla parte del Cap o del centro storico',
              'In agosto la popolazione si moltiplica e parcheggiare diventa impossibile',
              'Meno musei di Nizza',
            ],
            perChi: 'Chi vuole una base per una settimana o più, chi viaggia in famiglia, chi cerca l\'equilibrio tra prezzo, mare e posizione. È la scelta che consiglio.',
          },
          {
            nome: 'Cannes',
            sintesi: 'Croisette, Palais des Festivals, Le Suquet in collina e il mercato Forville. Più ordinata e più cara di Antibes, con le Isole di Lerino davanti.',
            costo: 'alta, e fuori scala nelle settimane degli eventi',
            durata: '3-5 giorni',
            pro: [
              'Spiagge di sabbia lungo tutta la Croisette',
              'Le Suquet, la collina della città vecchia, con la vista sul porto',
              'Le Isole di Lerino a quindici minuti di traghetto, il contrasto migliore con la città',
              'Il mercato Forville, uno dei migliori della costa',
            ],
            contro: [
              '**Nella settimana del festival la città è impraticabile** e i prezzi si moltiplicano: prima di prenotare conviene guardare il calendario',
              'Fuori dagli eventi è meno viva di Nizza e meno abitata di Antibes',
              'Il rapporto qualità-prezzo degli alloggi è il peggiore della costa',
            ],
            perChi: 'Chi vuole le spiagge di sabbia e un contesto ordinato, e non capita nelle settimane sbagliate.',
          },
          {
            nome: 'Villefranche, Beaulieu e Saint-Jean-Cap-Ferrat',
            sintesi: 'Il tratto più bello e più raccolto della costa, tra Nizza e Monaco: una rada profondissima, un borgo di case ocra e la penisola delle ville.',
            costo: 'da media (Villefranche) a molto alta (Saint-Jean-Cap-Ferrat)',
            durata: '3-5 giorni',
            pro: [
              'Villefranche è forse il borgo più bello della costa, con la rue Obscure medievale e la cappella di Cocteau',
              'La Villa Ephrussi de Rothschild e i sentieri del litorale del Cap Ferrat',
              'Nizza e Monaco a pochi minuti di treno',
              'Molto più tranquilla della costa a ovest',
            ],
            contro: [
              'Pochi alloggi e cari, soprattutto sul Cap Ferrat',
              'Poca vita serale: chi cerca movimento deve spostarsi',
              'In stagione le spiagge sono piccole e affollate',
            ],
            perChi: 'Chi cerca la costa più scenografica e accetta di pagarla, chi viaggia in coppia, chi vuole Monaco a portata.',
          },
          {
            nome: 'L\'entroterra: Valbonne, Mougins, Vence, Tourrettes',
            sintesi: 'Dieci o quindici chilometri dentro e cambia tutto: villaggi in pietra, uliveti, prezzi normali, e il mare a venti minuti di auto.',
            costo: 'media-bassa, la più economica di tutte le opzioni',
            durata: 'ottima per soggiorni lunghi e per chi ha l\'auto',
            pro: [
              'A parità di struttura i prezzi sono parecchio più bassi',
              'Il caldo è più sopportabile e le sere sono fresche',
              'Si è vicini a Grasse, alle Gorges du Loup, a Saint-Paul-de-Vence e alla Fondation Maeght',
              'È la Provenza collinare, diversa dalla costa e spesso più bella',
            ],
            contro: [
              '**Serve l\'auto**, e sulla costa l\'auto è un peso: parcheggio caro e traffico',
              'Ogni volta che si va al mare bisogna mettere in conto traffico e sosta',
              'I mezzi pubblici ci sono, ma sono lenti',
            ],
            perChi: 'Chi ha l\'auto, chi si ferma a lungo, chi viene in estate e vuole scappare dal caos della costa, chi ha un budget da rispettare.',
          },
        ],
        raccomandazione:
          'Per la maggior parte delle persone la risposta giusta è **Antibes**: è l\'unica base della costa che sia abitata, economica rispetto alle vicine, con spiagge di sabbia, in posizione centrale sulla ferrovia e a piedi da un sentiero costiero che vale il viaggio. **Nizza** la batte solo per chi non ha l\'auto e va per i musei, **l\'entroterra** solo per chi viene in agosto o resta un mese.',
      },
      {
        titolo: 'Quanto entrare nell\'entroterra, e dove',
        introduzione:
          'La Costa Azzurra è larga dieci chilometri e profonda cento. Quello che sta dietro la prima fila di colline costa meno, è meno affollato e spesso è più interessante della costa. Però sono posti molto diversi tra loro, e il tempo che chiedono cambia di un ordine di grandezza.',
        opzioni: [
          {
            nome: 'I villaggi arroccati vicini: Èze, Saint-Paul-de-Vence, Mougins',
            sintesi: 'Borghi in pietra a mezz\'ora dal mare, con vicoli stretti, gallerie d\'arte e panorami. Sono i più belli e i più visitati.',
            costo: 'bassi (i borghi sono gratis), a pagamento i giardini e le fondazioni',
            durata: 'mezza giornata ciascuno',
            pro: [
              'Èze ha in cima al villaggio il giardino esotico, con la vista più alta della costa',
              'Saint-Paul-de-Vence ospita la **Fondation Maeght**, una delle raccolte d\'arte moderna più importanti d\'Europa, con il cortile di Giacometti e il labirinto di Miró',
              'A Vence, poco sopra, c\'è la **Chapelle du Rosaire** di Matisse, che la progettò in ogni dettaglio e la considerava il proprio capolavoro',
              'Si raggiungono facilmente anche senza fermarsi a dormire',
            ],
            contro: [
              'Nelle ore centrali sono pieni di pullman: conviene andarci presto al mattino o nel tardo pomeriggio',
              'Le vie principali sono file di negozi per turisti',
              '**La Chapelle du Rosaire apre pochi giorni e con orari molto limitati**: conviene controllarli prima, perché chi si presenta a caso la trova chiusa',
            ],
            perChi: 'Tutti, purché ci si vada fuori dalle ore centrali.',
          },
          {
            nome: 'Grasse e le colline del profumo',
            sintesi: 'La capitale storica della profumeria, con il museo internazionale e le case storiche dove si prova a comporre una fragranza.',
            costo: 'contenuto per il museo, medio per i laboratori di composizione',
            durata: 'mezza giornata o una giornata',
            pro: [
              'Il **Musée International de la Parfumerie** racconta una storia industriale e agricola vera, non è una vetrina',
              'Le colline intorno sono coltivate a rosa centifolia e gelsomino, con la raccolta a maggio e in agosto',
              'La città vecchia è meno turistica di quanto ci si aspetti',
            ],
            contro: [
              'Grasse città è meno bella dei villaggi vicini e in parte trascurata',
              'I laboratori «crea il tuo profumo» sono un prodotto turistico: piacevoli, ma con l\'artigianato c\'entrano poco',
            ],
            perChi: 'Chi vuole capire come una valle agricola è diventata un distretto industriale globale.',
          },
          {
            nome: 'Le Gorges du Loup e Tourrettes-sur-Loup',
            sintesi: 'Una gola scavata nella roccia con una strada a strapiombo, cascate e piscine naturali, e sopra un villaggio noto per la coltivazione della violetta.',
            costo: 'gratis, salvo i parcheggi',
            durata: 'una giornata',
            pro: [
              'La strada della gola è una delle più belle del dipartimento e si fa in auto o in bici',
              'Lungo il torrente ci sono piscine naturali e cascate, che d\'estate sono una vera alternativa al mare',
              'Tourrettes-sur-Loup è un borgo abitato, con botteghe artigiane e senza folla',
            ],
            contro: [
              'Serve l\'auto, e la strada è stretta con pochi punti di sosta',
              'In agosto le piscine naturali sono affollate, e l\'acqua è gelida tutto l\'anno',
            ],
            perChi: 'Chi vuole una giornata lontano dal mare senza allontanarsi troppo.',
          },
          {
            nome: 'Il Mercantour e la Valle delle Meraviglie',
            sintesi: 'Un parco nazionale alpino con cime sopra i tremila metri a un\'ora e mezza dalla spiaggia, e sotto il Monte Bego decine di migliaia di incisioni rupestri dell\'età del Bronzo.',
            costo: 'accesso al parco gratuito; visite accompagnate alla zona delle incisioni a pagamento',
            durata: '2-3 giorni minimo',
            pro: [
              'È quello che più stupisce chi conosce solo la costa: alta montagna vera, marmotte, camosci e laghi glaciali',
              'La **Valle delle Meraviglie** ha una delle maggiori concentrazioni di arte rupestre preistorica d\'Europa',
              'Il Train des Pignes e il treno per Tenda risalgono le valli senza bisogno di guidare',
            ],
            contro: [
              '**La zona delle incisioni è accessibile solo d\'estate** (indicativamente da luglio a settembre), si raggiunge con lunghe camminate in quota e **le aree principali si visitano solo con una guida autorizzata**: le regole cambiano, conviene controllarle ogni stagione',
              'Serve un abbigliamento completamente diverso: è alta montagna, non mare',
              '**La tempesta Alex del 2020 ha devastato le valli della Roya e della Vésubie**: strade e servizi sono stati ricostruiti a tappe, ed è meglio informarsi sul loro stato prima di partire',
            ],
            perChi: 'Chi resta almeno una settimana e vuole vedere l\'altra faccia della Costa Azzurra.',
          },
        ],
        raccomandazione:
          'In una settimana il minimo è **mezza giornata a Saint-Paul-de-Vence con la Fondation Maeght e la Chapelle du Rosaire a Vence**: insieme raccontano l\'arte del Novecento su questa costa meglio di qualunque museo. Chi ha dieci giorni aggiunga **due giorni nel Mercantour**, il contrasto più forte che la regione offra.',
      },
    ],
    miaEsperienza:
      'In due anni ad Antibes ho imparato una cosa che le guide non scrivono: la Costa Azzurra ha due stagioni, ed è il contrario di come la si immagina. Da giugno a settembre è un posto difficile. Il traffico sulla costiera non si ferma mai, trovare parcheggio è una battaglia quotidiana, le spiagge sono piene e i prezzi salgono ovunque. Da ottobre a maggio è uno dei posti più piacevoli d\'Europa: c\'è il sole, i sentieri sul mare sono deserti, i mercati tornano a essere mercati di quartiere, e a febbraio la mimosa è in fiore mentre a un\'ora e mezza di macchina si scia. Chi ci vive, in agosto, parte o sale nell\'entroterra. La seconda cosa è il treno. La linea costiera passa ogni pochi minuti, costa pochi euro, collega tutto da Cannes a Mentone e non conosce ingorghi, eppure quasi nessun turista lo usa: noleggiano l\'auto e passano la vacanza a cercare posto. La terza è che la costa si esaurisce in fretta, l\'entroterra no. Dieci chilometri più in là ci sono villaggi in pietra dove si mangia spendendo la metà, e a un\'ora e mezza c\'è un parco nazionale con i camosci. E poi il Cap d\'Antibes, che finisci per rifare cento volte: un sentiero pubblico e gratuito che gira la punta del capo sul mare, con le onde sotto e le ville nascoste dietro i muri. D\'inverno non c\'è nessuno.',
    luoghi: [
      {
        "nome": "Nizza: Vieux Nice e Cours Saleya",
        "testo": "Il centro storico color ocra, fra vicoli stretti, chiese barocche e il mercato dei fiori e della frutta sul Cours Saleya. Da qui si sale alla Colline du Château per la vista sulla Promenade des Anglais.",
        "come": "A piedi dalla stazione tram o dal lungomare. La salita alla collina è gratuita, anche con l'ascensore.",
        "quando": "Il mercato è la mattina; il lunedì sul Cours Saleya si tiene il mercato delle antichità.",
        "tempo": "mezza giornata",
        "costo": "gratuito",
        "orari": "Mercato dei fiori e della frutta la mattina dal martedì alla domenica; il lunedì antiquariato.",
        "lat": 43.69561,
        "lng": 7.2751,
        "consiglio": "Per un pranzo economico: socca e pissaladière nelle botteghe del Vieux Nice."
      },
      {
        "nome": "Musée Matisse, Nizza",
        "testo": "Una villa genovese rossa sulla collina di Cimiez, tra gli ulivi e i resti romani, con dipinti, disegni, carte ritagliate e oggetti dello studio di Matisse, che a Nizza visse quasi quarant'anni. È la collezione che fa capire il rapporto del pittore con questa luce.",
        "come": "Bus dal centro fino a Cimiez; il museo sta nel parco delle Arènes, accanto al sito archeologico.",
        "quando": "Mattina, poi una passeggiata nell'uliveto di Cimiez.",
        "tempo": "1,5 ore",
        "costo": "10 € (2026); compreso nel pass Musées de Nice di 4 giorni, 15 €",
        "orari": "10-17 da novembre a marzo, 10-18 da aprile a ottobre; chiuso il martedì, il 25 dicembre, il 1 gennaio, la domenica di Pasqua e il 1 maggio.",
        "lat": 43.71945,
        "lng": 7.27597,
        "url": "https://www.musee-matisse-nice.org/",
        "consiglio": "Con il pass di 4 giorni si entrano tutti i musei municipali di Nizza: conviene già con due ingressi."
      },
      {
        "nome": "Musée national Marc Chagall, Nizza",
        "testo": "Un museo costruito apposta, mentre Chagall era vivo, per il ciclo del Messaggio Biblico: diciassette grandi tele sull'Antico Testamento, con le vetrate dell'auditorium disegnate dallo stesso pittore. È a dieci minuti a piedi dal centro, sotto Cimiez.",
        "come": "A piedi dalla stazione Nice Ville in circa 15 minuti, oppure in bus verso Cimiez; si abbina al Musée Matisse.",
        "quando": "Mattina, o il pomeriggio d'inverno quando la luce entra dalle vetrate.",
        "tempo": "1-1,5 ore",
        "orari": "10-17 dal 1 novembre al 30 aprile, 10-18 dal 2 maggio al 31 ottobre; chiuso il martedì, il 1 gennaio, il 1 maggio e il 25 dicembre.",
        "lat": 43.70914,
        "lng": 7.26953,
        "url": "https://musees-nationaux-alpesmaritimes.fr/chagall/"
      },
      {
        "nome": "Antibes e Cap d'Antibes",
        "testo": "Città vecchia dentro i bastioni, con il Marché Provençal al mattino e il Musée Picasso nel Château Grimaldi. Sul Cap parte un sentiero costiero gratuito che gira la punta, vicino al mare.",
        "come": "Antibes ha la stazione dei treni; il sentiero parte dalla spiaggia della Garoupe, sul Cap, raggiungibile con i bus urbani Envibus.",
        "quando": "Mercato di mattina, sentiero con la luce del pomeriggio.",
        "tempo": "mezza giornata per ciascuno; il sentiero circa 1h30",
        "costo": "sentiero gratuito",
        "orari": "Marché Provençal la mattina, chiuso il lunedì fuori stagione; sentiero sempre accessibile, chiuso con mare grosso.",
        "lat": 43.56434,
        "lng": 7.13272,
        "consiglio": "Il sentiero è gratuito e quasi deserto fuori stagione: scarpe chiuse, in alcuni punti è roccioso. Non ci sono né ombra né acqua."
      },
      {
        "nome": "Musée Picasso, Antibes",
        "testo": "Il Château Grimaldi sui bastioni, dove Picasso lavorò nell'autunno del 1946 e lasciò in deposito le opere fatte qui, fra cui La Joie de vivre. La terrazza con le sculture guarda il mare.",
        "come": "A piedi nella città vecchia di Antibes, a dieci minuti dalla stazione.",
        "quando": "Al mattino, poi il mercato sul Cours Masséna, a due passi.",
        "tempo": "1 ora",
        "costo": "circa 12 € (2026)",
        "orari": "Chiuso il lunedì; orario continuato solo d'estate.",
        "lat": 43.58071,
        "lng": 7.12826
      },
      {
        "nome": "Èze e Sentier Nietzsche",
        "testo": "Un borgo medievale arroccato a 427 metri, con un giardino botanico di cactus e piante grasse sulla cima. Dal mare sale il sentiero Nietzsche, ripido.",
        "come": "Bus da Nizza fino a Èze-Village, oppure treno fino a Èze-sur-Mer e poi il sentiero: circa 400 metri di dislivello.",
        "quando": "Mattina presto in estate.",
        "tempo": "2-3 ore",
        "costo": "Jardin Exotique circa 10 € (2026); il borgo e il sentiero sono gratuiti",
        "lat": 43.7282,
        "lng": 7.36125,
        "url": "https://www.jardinexotique-eze.fr/",
        "consiglio": "Il sentiero si fa in salita al mattino: scendere con il bus. I biglietti del giardino si comprano online, ma in cima il telefono prende poco: meglio salvarli prima."
      },
      {
        "nome": "Trophée d'Auguste, La Turbie",
        "testo": "Il monumento che Augusto fece costruire nel 6 a.C. per celebrare la sottomissione delle tribù alpine, a 480 metri sopra Monaco. Resta in piedi una parte del colonnato, e dalla terrazza si vede tutto il Principato.",
        "come": "In bus da Èze o da Monaco, con poche corse; in auto dalla Grande Corniche.",
        "quando": "In una giornata limpida, insieme a Èze.",
        "tempo": "1 ora",
        "costo": "circa 7 € (2026)",
        "orari": "Chiuso il lunedì.",
        "lat": 43.74483,
        "lng": 7.40228
      },
      {
        "nome": "Villefranche e Cap Ferrat",
        "testo": "La rada profonda di Villefranche, con la cappella di Saint-Pierre decorata da Cocteau, e la penisola di Saint-Jean-Cap-Ferrat con il sentiero costiero che ne gira la punta.",
        "come": "Bus da Nizza o treno fino a Villefranche-sur-Mer.",
        "quando": "Mattina.",
        "tempo": "mezza giornata",
        "lat": 43.70305,
        "lng": 7.31191,
        "consiglio": "Il sentiero costiero che gira intorno a Cap Ferrat è il modo migliore per vedere la punta: scarpe comode."
      },
      {
        "nome": "Villa Ephrussi de Rothschild",
        "testo": "La villa rosa che Béatrice Ephrussi de Rothschild si fece costruire a inizio Novecento sull'istmo del Cap Ferrat, con le sue collezioni d'arte e nove giardini a tema affacciati sulle due rade. Ogni venti minuti, d'estate, le fontane del giardino alla francese si muovono con la musica.",
        "come": "Bus da Nizza fino a Saint-Jean-Cap-Ferrat, oppure a piedi dalla stazione di Beaulieu-sur-Mer in circa 20 minuti in salita. Biglietti anche online.",
        "quando": "All'apertura, prima dei gruppi; la primavera per i roseti.",
        "tempo": "2 ore",
        "costo": "18 € intero, 12 € ridotto (2026)",
        "orari": "Dal lunedì al venerdì 10-16:30; nel weekend e nelle vacanze scolastiche 10-18.",
        "lat": 43.6966,
        "lng": 7.3285,
        "url": "https://www.villa-ephrussi.com/"
      },
      {
        "nome": "Monaco: la Rocca e il Musée océanographique",
        "testo": "Monaco-Ville è il vecchio borgo sulla Rocca, con il Palazzo del Principe, la cattedrale e, a strapiombo sul mare, il Museo oceanografico fondato da Alberto I nel 1910, con gli acquari nel seminterrato e la terrazza panoramica.",
        "come": "Treno costiero fino a Monaco-Monte-Carlo, poi a piedi o in bus fino alla Rocca.",
        "quando": "Mattina; si evita il weekend del Gran Premio.",
        "tempo": "mezza giornata",
        "costo": "museo 20,50 € dai 18 anni (2026)",
        "orari": "Museo: 10-18 da ottobre a marzo, 10-19 da aprile a giugno e a settembre, 9:30-20 a luglio e agosto; chiuso il 25 dicembre e nel weekend del Gran Premio di Formula 1.",
        "lat": 43.73068,
        "lng": 7.42551,
        "url": "https://www.oceano.org/"
      },
      {
        "nome": "Isole di Lerino",
        "testo": "Di fronte a Cannes: Sainte-Marguerite con il Fort Royal e la cella della «Maschera di ferro», e Saint-Honorat, dove vivono i monaci cistercensi.",
        "come": "Traghetti dal porto vecchio di Cannes, circa 15 minuti: per Sainte-Marguerite ci sono diverse compagnie, per Saint-Honorat c'è il battello dei monaci. Di solito non si passa da un'isola all'altra con lo stesso biglietto.",
        "quando": "Primavera e autunno; in estate le barche sono piene.",
        "tempo": "mezza giornata",
        "costo": "battelli intorno ai 19 € andata e ritorno; per Saint-Honorat 19,50 € con la tariffa web (2026)",
        "orari": "Il battello per Saint-Honorat parte tutti i giorni dell'anno; orari sul sito.",
        "lat": 43.51945,
        "lng": 7.04932,
        "url": "https://www.cannes-ilesdelerins.com/",
        "consiglio": "Portare cibo: ci sono pochi punti ristoro."
      },
      {
        "nome": "Cannes: Le Suquet e il mercato Forville",
        "testo": "Le Suquet è la collina della città vecchia, con la chiesa e la vista sul porto e sulla Croisette. Sotto c'è il mercato coperto Forville, uno dei migliori della costa per verdura, formaggi e pesce.",
        "come": "Treno regionale da Antibes in 10-15 minuti o da Nizza in circa 30; dalla stazione si sale a piedi.",
        "quando": "La mattina, quando il mercato è aperto.",
        "tempo": "2-3 ore",
        "costo": "gratuito",
        "orari": "Mercato Forville la mattina dal martedì alla domenica; il lunedì mercatino delle pulci.",
        "lat": 43.55213,
        "lng": 7.01214,
        "consiglio": "Nella settimana del festival del cinema la città è bloccata: meglio evitarla."
      },
      {
        "nome": "Saint-Paul-de-Vence e Fondation Maeght",
        "testo": "Un borgo fortificato con le mura intere e gallerie d'arte in ogni vicolo, e nel cimitero la tomba di Chagall. Appena fuori c'è la Fondation Maeght, una delle raccolte d'arte moderna più importanti d'Europa, con il cortile di Giacometti e il labirinto di Miró.",
        "come": "Treno fino a Cagnes-sur-Mer e poi bus 655, che sale a Saint-Paul e prosegue per Vence; biglietto del bus a parte.",
        "quando": "Fondazione la mattina, borgo a fine mattina o a metà pomeriggio: a mezzogiorno è pieno di pullman.",
        "tempo": "mezza giornata",
        "costo": "Fondation Maeght 18 € (2026); il borgo è gratuito",
        "orari": "Fondation Maeght tutti i giorni 10-18, a luglio e agosto 10-19; il 24 e il 31 dicembre chiude alle 16.",
        "lat": 43.70087,
        "lng": 7.1149,
        "url": "https://www.fondation-maeght.com/"
      },
      {
        "nome": "Chapelle du Rosaire, Vence",
        "testo": "La cappella delle domenicane che Matisse progettò in ogni dettaglio tra il 1948 e il 1951: vetrate gialle, verdi e blu, ceramiche bianche disegnate a tratto nero, paramenti. Lui la considerava il proprio capolavoro.",
        "come": "Bus 655 da Saint-Paul-de-Vence o da Cagnes-sur-Mer; la cappella è sulla strada appena fuori dal centro di Vence.",
        "quando": "In un giorno di sole, quando le vetrate colorano il pavimento.",
        "tempo": "45 minuti",
        "costo": "circa 7 € (2026)",
        "orari": "Chiusa la domenica; orari ridotti e variabili, da controllare sul sito della cappella prima di partire.",
        "lat": 43.72751,
        "lng": 7.11286,
        "consiglio": "Controllare l'ultimo bus per Cagnes prima di salire a Vence."
      },
      {
        "nome": "Grasse e il Musée International de la Parfumerie",
        "testo": "La capitale storica del profumo, con un museo che racconta tremila anni di profumeria tra materie prime, alambicchi e flaconi. Intorno, le colline coltivate a rosa centifolia e gelsomino.",
        "come": "Treno da Cannes in circa 30 minuti, poi navetta o un quarto d'ora a piedi in salita fino al centro.",
        "quando": "Maggio per la raccolta della rosa, agosto per il gelsomino.",
        "tempo": "mezza giornata",
        "costo": "museo circa 6 € (2026)",
        "lat": 43.65805,
        "lng": 6.92185,
        "url": "https://www.museesdegrasse.com/",
        "consiglio": "Per le Gorges du Loup e Tourrettes-sur-Loup, poco lontano, serve l'auto."
      },
      {
        "nome": "Mentone",
        "testo": "L'ultima città francese prima dell'Italia, la più calda della costa, con le case color ocra a gradoni sotto la basilica di Saint-Michel e i giardini botanici. A febbraio ospita la Festa del Limone.",
        "come": "Treno costiero da Nizza in circa 35 minuti, o da Ventimiglia in pochi minuti.",
        "quando": "D'inverno e a febbraio, per la Festa del Limone.",
        "tempo": "mezza giornata",
        "costo": "gratuito il centro storico",
        "lat": 43.77691,
        "lng": 7.50711
      }
    ],
    programmi: [
      {
        "titolo": "1 giorno",
        "tappe": ["Vieux Nice e Cours Saleya al mattino", "Colline du Château", "Pranzo con socca", "Musée Chagall o Musée Matisse", "Tramonto sulla Promenade des Anglais"]
      },
      {
        "titolo": "2 giorni",
        "tappe": ["Giorno 1: Nizza, Cours Saleya, Colline du Château, Musei Matisse o Chagall", "Giorno 2: Villefranche, Villa Ephrussi e Cap Ferrat, poi Èze e il Trophée d'Auguste"]
      },
      {
        "titolo": "3 giorni",
        "tappe": ["Giorno 1: Nizza", "Giorno 2: Villefranche, Cap Ferrat, Èze", "Giorno 3: Antibes con il mercato e il Musée Picasso, sentiero del Cap d'Antibes nel pomeriggio"]
      },
      {
        "titolo": "5 giorni con base ad Antibes",
        "tappe": ["Giorno 1: Antibes e Cap d'Antibes", "Giorno 2: Nizza e i musei di Cimiez", "Giorno 3: Saint-Paul-de-Vence, Fondation Maeght e Chapelle du Rosaire", "Giorno 4: Èze, La Turbie e Monaco", "Giorno 5: Cannes, Le Suquet e le Isole di Lerino"]
      }
    ],
    zone: [
      {
        "nome": "Nizza",
        "testo": "Treni e tram per tutta la costa, ristoranti e musei. Più caro in estate; il centro è rumoroso la sera.",
        "perChi": "chi non ha l'auto",
        "fascia": "100-280 €"
      },
      {
        "nome": "Antibes",
        "testo": "Mura, porto e spiagge, con treno diretto per Nizza e Cannes. Alloggi cari in luglio e agosto.",
        "perChi": "chi vuole una città di mare più raccolta",
        "fascia": "90-190 €"
      },
      {
        "nome": "Villefranche e Beaulieu",
        "testo": "Rada, borgo e sentieri del Cap Ferrat, con Nizza e Monaco a pochi minuti di treno. Pochi alloggi, e la sera è tranquilla.",
        "perChi": "chi cerca il tratto più scenografico",
        "fascia": "110-300 €"
      },
      {
        "nome": "Menton",
        "testo": "Verso il confine con l'Italia, più tranquilla e meno cara, con il treno della costa per Nizza.",
        "perChi": "chi cerca prezzi più bassi e calma",
        "fascia": "80-190 €"
      }
    ],
    gite: [
      {
        "nome": "Ventimiglia e il mercato del venerdì",
        "testo": "Il venerdì il lungofiume si riempie di bancarelle; il resto della settimana resta la città alta medievale e, poco oltre, i giardini Hanbury alla Mortola.",
        "come": "Treno regionale lungo la costa, che prosegue oltre il confine.",
        "distanza": "circa 40 minuti in treno da Nizza"
      },
      {
        "nome": "Gorges du Loup e Tourrettes-sur-Loup",
        "testo": "Una gola con cascate e piscine naturali, e sopra un borgo di pietra noto per la violetta. D'estate è un'alternativa fresca al mare.",
        "come": "In auto: la strada della gola è stretta, con pochi punti di sosta.",
        "distanza": "circa 30 km da Antibes"
      },
      {
        "nome": "Mercantour e Valle delle Meraviglie",
        "testo": "Alta montagna con laghi glaciali e decine di migliaia di incisioni rupestri dell'età del Bronzo sotto il Monte Bego. Le aree principali si visitano d'estate e con una guida autorizzata.",
        "come": "In auto, oppure con il treno Nizza-Tenda che risale la valle della Roya.",
        "distanza": "circa 1 ora e mezza dalla costa"
      },
      {
        "nome": "Saint-Tropez",
        "testo": "Il porto dei pescatori diventato mito negli anni Cinquanta, la cittadella e le spiagge di Pampelonne. Fuori stagione torna un paese.",
        "come": "In auto lungo la costa dell'Esterel; d'estate il traffico all'ingresso del paese è pesante.",
        "distanza": "circa 70 km da Cannes"
      }
    ],
    faq: [
      {
        "domanda": "Quanti giorni servono per la Costa Azzurra?",
        "risposta": "Tre giorni bastano per Nizza, Villefranche ed Èze. Con una settimana e una base fissa si aggiungono Antibes, Cannes con le Isole di Lerino, Monaco e l'entroterra di Saint-Paul-de-Vence."
      },
      {
        "domanda": "Meglio dormire a Nizza o ad Antibes?",
        "risposta": "Nizza è la scelta per chi arriva in aereo, non ha l'auto e vuole i musei. Antibes costa meno, ha spiagge di sabbia e sta al centro della linea ferroviaria: per una settimana è la base più equilibrata."
      },
      {
        "domanda": "Serve l'auto in Costa Azzurra?",
        "risposta": "Per la costa no: il treno regionale collega Cannes, Antibes, Nizza, Monaco e Mentone con corse frequenti. L'auto serve solo per l'entroterra e il Mercantour, e d'estate in città è un peso."
      },
      {
        "domanda": "Le spiagge di Nizza sono di sabbia?",
        "risposta": "No, sono di ciottoli grossi: servono scarpette di gomma. Le spiagge di sabbia sono più a ovest, ad Antibes, Juan-les-Pins e Cannes."
      },
      {
        "domanda": "Quando andare per evitare la folla?",
        "risposta": "Maggio, giugno e da metà settembre a ottobre. D'inverno il clima è mite e i sentieri sono vuoti; luglio e agosto sono i mesi più cari e affollati."
      },
      {
        "domanda": "Si può visitare Monaco in giornata da Nizza?",
        "risposta": "Sì: il treno costiero impiega circa 20 minuti. Mezza giornata basta per la Rocca e il Museo oceanografico, e si può unire a Èze o a La Turbie."
      }
    ],
    sapori: [
      {
        nome: "Socca",
        testo: "Frittella di farina di ceci cotta nel forno a legna, il cibo di strada di Nizza."
      },
      {
        nome: "Pissaladière",
        testo: "Focaccia con cipolle caramellate, acciughe e olive."
      },
      {
        nome: "Salade niçoise",
        testo: "Pomodori, uova, tonno, acciughe e olive, senza patate nella versione tradizionale."
      },
      {
        nome: "Pan bagnat",
        testo: "Panino rotondo con gli stessi ingredienti della salade niçoise."
      }
    ],
    attenzioni: [
      "Da giugno a settembre il traffico sulla costa è lento e i parcheggi sono pieni: meglio treno e bus.",
      "Furti di borse e telefoni sul lungomare e nei treni locali: tenere tutto davanti.",
      "Sul lungomare di Nizza lasciare l'auto vuota di oggetti visibili: i furti sono frequenti.",
      "Le spiagge libere sono poche e piccole: nelle spiagge private lettino e ombrellone costano molto."
    ],
    esperienzeSlugs: ['sentiero-cap-antibes', 'mercato-provenzale-antibes', 'museo-picasso-antibes', 'sentiero-nietzsche-eze', 'fondation-maeght', 'isole-lerino'],
    tripSlugs: ['costa-azzurra'],
    imageAlt: 'Il bastione di pietra della città vecchia di Antibes affacciato sul mare sotto un cielo limpido, Costa Azzurra',
    immagine: '/images/francia/costa-azzurra.jpg',
  },
  {
    slug: 'parigi',
    paeseSlug: 'francia',
    ordine: 2,
    nome: 'Parigi',
    tipologia: ['città', 'arte', 'architettura'],
    giorniConsigliati: '5 giorni, con versioni da 3 e da 2',
    visitataPersonalmente: true,
    introduzione:
      'Venti arrondissement disposti a spirale a partire dal primo, due isole sulla Senna, il museo più visitato del mondo e una concentrazione di grandi collezioni che in Europa ha pochi confronti. È anche la città dove si sbaglia più spesso il programma: sulla mappa tutto sembra vicino e non lo è, e i musei chiudono in giorni diversi.',
    percheAndarci:
      'In nessun\'altra città, nello stesso giorno, si passa da una vetrata gotica del Duecento a una collezione impressionista dentro una stazione ferroviaria del 1900, e poi a un quartiere senza niente di monumentale dove si mangia meglio che in centro. E la Parigi che resta in testa è quella dei quartieri, più che quella dei monumenti.',
    cosaVedere: [
      'Il **Louvre**, il museo più grande del mondo, con la Vittoria di Samotracia in cima allo scalone Daru, la Venere di Milo, la Zattera della Medusa e gli appartamenti di Napoleone III. **La prenotazione con fascia oraria è di fatto obbligatoria; chiuso il martedì**',
      'Il **Musée d\'Orsay** dentro l\'ex stazione ferroviaria del 1900, con gli impressionisti all\'ultimo piano. **Chiuso il lunedì**',
      'L\'**Orangerie**, con le due sale ovali delle **Ninfee** progettate da Monet stesso per quello spazio',
      'La **Sainte-Chapelle**, con quindici vetrate alte quindici metri e oltre mille pannelli istoriati, costruita in circa sette anni per custodire la Corona di Spine',
      '**Notre-Dame**, riaperta nel dicembre 2024 dopo l\'incendio del 2019: la pietra ripulita ha restituito un interno chiarissimo. **Ingresso gratuito, con prenotazione a fasce orarie: il sistema cambia, conviene controllarlo prima**',
      'La **Tour Eiffel**, e soprattutto i punti da cui guardarla: Trocadéro, l\'Arc de Triomphe, Montparnasse, le terrazze dei grandi magazzini (gratuite), il Parc de Belleville',
      '**Versailles**, con la Galleria degli Specchi, il Trianon e l\'Hameau de la Reine. **Prenotazione obbligatoria, chiuso il lunedì**',
      'Il **Marais** con Place des Vosges, la piazza pianificata più antica di Parigi, e il **Musée Picasso** nell\'Hôtel Salé',
      'Le **Catacombe**, un chilometro e mezzo di gallerie con i resti di milioni di persone, a quattordici gradi costanti. **Su prenotazione**',
      'Il **Père-Lachaise**, gratuito, e i quartieri che non stanno sulle cartoline: Canal Saint-Martin, Belleville, Buttes-Chaumont, la **Coulée verte René-Dumont**, il parco lineare sopra un viadotto ferroviario che ha anticipato di vent\'anni la High Line di New York',
    ],
    cosaFare: [
      'Il **Louvre con una strategia decisa prima**, invece di percorrerlo tutto (c\'è una scheda esperienza dedicata)',
      'La **Sainte-Chapelle in una giornata di sole**, l\'unica condizione in cui ha senso (c\'è una scheda esperienza dedicata)',
      'Salire a **Montmartre all\'alba**, quando il quartiere è di chi ci abita (c\'è una scheda esperienza dedicata)',
      'Camminare nei **passages couverts** del secondo arrondissement, gallerie commerciali ottocentesche con i lucernari in vetro',
      'Prendere il caffè **al banco** invece che al tavolo: i due prezzi sono diversi, esposti per legge, e al banco si paga la metà',
      'Comprare una **baguette de tradition** in una boulangerie di quartiere: è una categoria regolata per legge, non un nome commerciale',
    ],
    doveDormire:
      'La regola è una sola: stare **dentro i venti arrondissement e vicino a una stazione della metropolitana**. Il resto conta poco. Il **Marais** (3° e 4°) e **Saint-Germain** (6°) sono i più belli e i più cari; il **quartiere latino** (5°) è centrale e più economico; **Canal Saint-Martin e République** (10° e 11°) hanno il miglior rapporto tra prezzo, vita di quartiere e collegamenti; **Montmartre** (18°) è bellissimo e in salita, e la parte bassa verso Pigalle è molto diversa da quella alta. Per un primo viaggio meglio evitare le zone fuori dal Périphérique: sulla mappa sembrano vicine, ma costano quaranta minuti a tratta.',
    doveMangiare:
      'A Parigi è facilissimo mangiare male spendendo molto, e c\'è una sola difesa: **allontanarsi dai monumenti**. Il **menù di mezzogiorno** (formule entrée-plat o plat-dessert) costa una frazione della stessa cucina la sera. I **bouillon**, ristoranti popolari nati nell\'Ottocento per dare da mangiare agli operai, esistono ancora e servono cucina classica a prezzi bassissimi. Da provare: **steak-frites**, **confit de canard**, **soupe à l\'oignon gratinée**, le **ostriche** da settembre, i formaggi di una fromagerie vera e la **baguette de tradition** appena sfornata. Il **servizio è compreso per legge**: la mancia è facoltativa e simbolica.',
    comeArrivare:
      'Tre aeroporti: **Charles-de-Gaulle** (collegato dal treno regionale RER B), **Orly** (collegato dal prolungamento della **linea 14** della metropolitana, inaugurato nel 2024, oggi il modo più semplice per arrivare in centro) e **Beauvais**, lontano, che serve i voli low cost. In treno l\'alta velocità collega Parigi a tutta Europa; il diretto da Milano e Torino è rimasto a lungo interrotto per una frana in Savoia, quindi **prima di prenotare conviene controllare se è tornato in servizio**. Dall\'aeroporto il biglietto Paris Région-Aéroports costa 14 € sia sulla RER B da Charles-de-Gaulle (30-40 minuti per Gare du Nord e Châtelet) sia sulla metro 14 da Orly (circa 25 minuti per Châtelet); i taxi hanno tariffe fisse di 56-65 € da CDG e circa 36-44 € da Orly.',
    comeSpostarsi:
      'La **metropolitana** ha sedici linee e passa di continuo: quasi sempre è la risposta giusta. **I carnet di biglietti di carta non ci sono più**: si usa una carta ricaricabile o il telefono, e **dal 2025 c\'è una tariffa unica semplificata per la rete di Parigi e dell\'Île-de-France**, con un prezzo a parte per gli aeroporti. **Importi e condizioni cambiano, conviene controllarli sul sito ufficiale**. Parigi si gira benissimo anche a piedi, e negli ultimi anni le piste ciclabili sono aumentate moltissimo, con un sistema di bici pubbliche capillare.',
    periodoMigliore:
      '**aprile-giugno e settembre-ottobre.** L\'estate è calda e affollata, e **in agosto molti ristoranti e negozi di quartiere chiudono per settimane**: la città è più vuota, ma anche più difficile da vivere. L\'inverno è freddo e umido, con le giornate corte, però ha le code più brevi e i prezzi più bassi. Per chi viene soprattutto per i musei è un\'ottima scelta.',
    costi:
      'Alti, e la voce che pesa di più è l\'alloggio. I singoli musei costano poco. Il **Paris Museum Pass** da 2, 4 o 6 giorni conviene da circa tre musei al giorno, ma **non salta i controlli di sicurezza e non sostituisce la prenotazione oraria dove è richiesta** (Louvre e Versailles su tutti): è l\'equivoco più comune. Diversi musei municipali, come Carnavalet e Petit Palais, hanno la **collezione permanente gratuita**. Budget indicativo al giorno a persona, con la doppia divisa in due: basso 90-120 €, medio 180-250 €, alto oltre 350 €.',
    erroriDaEvitare: [
      '**Non prenotare Louvre e Versailles.** Il pass da solo non basta: serve la fascia oraria, e nei periodi di punta si esaurisce',
      'Non controllare i giorni di chiusura: **il Louvre chiude il martedì, Orsay il lunedì, Versailles il lunedì**, e il martedì la folla si riversa su Orsay e Versailles',
      'Mettere in programma il **Centre Pompidou** senza controllare: è entrato in una lunga chiusura per ristrutturazione e la riapertura è prevista a fine decennio',
      'Salire sulla Tour Eiffel per vedere Parigi: da lassù al panorama manca proprio la torre',
      'Fermarsi a Place du Tertre, la parte più turistica di Montmartre, a duecento metri da vie in cui non c\'è nessuno',
      'Sedersi al tavolo per un caffè veloce: al banco costa circa la metà, e i due prezzi sono esposti per legge',
      'Sottovalutare le distanze: la mappa della metropolitana comprime tutto, e Parigi è larga dieci chilometri',
    ],
    confronti: [
      {
        titolo: 'Quali musei scegliere',
        introduzione:
          'Parigi ha più grandi musei di quanti se ne possano vedere in una settimana, e viene la tentazione di infilarne tre al giorno. Dopo il secondo si smette di guardare. La domanda utile è quali reggono il tempo che hai, più che quali sono i più importanti.',
        opzioni: [
          {
            nome: 'Il Louvre',
            sintesi: 'Il museo più grande e più visitato del mondo, con decine di migliaia di opere esposte su chilometri di sale.',
            costo: 'biglietto singolo contenuto rispetto alla dimensione; incluso nel Museum Pass, ma la prenotazione oraria serve comunque',
            durata: 'mezza giornata come minimo, e non lo si finisce mai',
            pro: [
              'Copre cinquemila anni, dall\'Egitto al Settecento francese: nessun altro museo ha questa ampiezza',
              'La Vittoria di Samotracia in cima allo scalone Daru è forse l\'allestimento più riuscito di qualunque museo al mondo',
              'Le antichità mesopotamiche ed egizie sono di primo livello e semivuote',
              'L\'edificio stesso, con le fondazioni del castello medievale visitabili nei sotterranei',
            ],
            contro: [
              'La sala della Gioconda è un imbuto di folla in cui si guarda da lontano un quadro piccolo, e per molti è una delusione annunciata',
              'È faticoso: si camminano chilometri',
              'Chiuso il martedì, e senza fascia oraria prenotata si rischia di restare fuori',
            ],
            perChi: 'Chi ha almeno tre giorni in città e accetta di sceglierne due o tre ali invece di percorrerlo tutto.',
          },
          {
            nome: 'Il Musée d\'Orsay',
            sintesi: 'Impressionismo e post-impressionismo dentro una stazione ferroviaria del 1900 rimasta intatta come contenitore.',
            costo: 'contenuto, incluso nel Museum Pass',
            durata: 'mezza giornata',
            pro: [
              'La collezione impressionista più importante al mondo, concentrata all\'ultimo piano',
              'L\'edificio: la navata della stazione con il grande orologio fa parte della visita',
              'Ha una dimensione umana: lo si finisce, e rispetto al Louvre questo cambia tutto',
            ],
            contro: [
              'Molto affollato, soprattutto il martedì quando il Louvre è chiuso',
              'Chiuso il lunedì',
            ],
            perChi: 'Quasi tutti. Se a Parigi si sceglie un solo grande museo, per molti è questo.',
          },
          {
            nome: 'L\'Orangerie e il Musée Marmottan Monet',
            sintesi: 'Due musei piccoli e monografici: le Ninfee nelle sale ovali volute da Monet, e la più ampia raccolta di Monet al mondo.',
            costo: 'contenuti; l\'Orangerie è nel Museum Pass, il Marmottan di solito no',
            durata: 'un\'ora e mezza ciascuno',
            pro: [
              'Le due sale ovali dell\'Orangerie sono uno spazio progettato dall\'artista per le sue opere, e si vivono più che visitarle',
              'Il Marmottan, fuori dal circuito, conserva il quadro da cui l\'impressionismo prende il nome ed è quasi sempre tranquillo',
              'Sono corti: stanno in mezza giornata senza stancare',
            ],
            contro: [
              'L\'Orangerie, pur piccola, ha code lunghe nelle ore centrali',
              'Il Marmottan è decentrato e bisogna andarci apposta',
            ],
            perChi: 'Chi ha già visto Orsay e vuole approfondire, o chi ha poco tempo e preferisce una cosa breve e intensa.',
          },
          {
            nome: 'I musei gratuiti e sottovalutati',
            sintesi: 'Carnavalet per la storia di Parigi, Petit Palais per la pittura dell\'Ottocento, la Maison de Victor Hugo: collezioni permanenti a ingresso gratuito.',
            costo: 'gratuiti (collezioni permanenti; le mostre temporanee si pagano)',
            durata: 'un\'ora o due ciascuno',
            pro: [
              'Il **Carnavalet** racconta la storia della città in modo molto concreto, con insegne, interni ricostruiti e oggetti della Rivoluzione',
              'Il **Petit Palais** ha un cortile-giardino interno che quasi nessuno conosce',
              'Rispetto ai grandi musei sono vuoti, e si entra senza code',
            ],
            contro: [
              'Non hanno capolavori famosi in tutto il mondo: per alcuni è il bello, per altri un limite',
            ],
            perChi: 'Chi torna a Parigi, chi ha un budget stretto, chi vuole capire la città oltre che attraversarla.',
          },
        ],
        raccomandazione:
          'In cinque giorni: **Orsay e Louvre in due mezze giornate separate**, mai nello stesso giorno, **l\'Orangerie** come terza visita breve e almeno **un museo gratuito di quartiere**. In tre giorni: **Orsay e basta**, più la Sainte-Chapelle, che non è un museo ed è l\'interno più bello della città.',
      },
      {
        titolo: 'Versailles, Fontainebleau o Chantilly?',
        introduzione:
          'Sono tre regge raggiungibili in giornata da Parigi, molto diverse per folla, dimensioni e tipo di visita. Versailles è la più famosa e la più faticosa; le altre due sono quasi vuote e quasi nessuno ci pensa.',
        opzioni: [
          {
            nome: 'Versailles',
            sintesi: 'La reggia che ha fissato il modello della corte europea, con la Galleria degli Specchi, i giardini di Le Nôtre, il Trianon e l\'Hameau de la Reine.',
            costo: 'biglietto per il castello, supplemento nelle giornate con le fontane in funzione; il parco è in gran parte gratuito',
            durata: 'una giornata intera, e non basta',
            pro: [
              'La Galleria degli Specchi e gli appartamenti reali non hanno equivalenti',
              'Il **Domaine de Marie-Antoinette**, con il Petit Trianon e l\'**Hameau de la Reine** (un finto villaggio agricolo costruito per la regina), è la parte che sorprende di più ed è la meno visitata',
              'Il parco è enorme e si gira in bici, in barca sul Grand Canal o con il trenino',
              'Nei fine settimana, da primavera ad autunno, **le fontane funzionano con accompagnamento musicale**: è lo spettacolo per cui il giardino è stato progettato',
            ],
            contro: [
              '**Folla estrema**: negli appartamenti si procede in fila indiana',
              'Prenotazione obbligatoria con fascia oraria, e **chiuso il lunedì**',
              'Il Trianon apre più tardi del castello: sbagliare l\'ordine costa ore',
              'Il martedì, con il Louvre chiuso, è ancora peggio',
            ],
            perChi: 'Chi è a Parigi per la prima volta e non vuole perderla, mettendo in conto la folla e arrivando all\'apertura.',
          },
          {
            nome: 'Fontainebleau',
            sintesi: 'La residenza reale abitata più a lungo in Francia, da otto secoli di sovrani, con una foresta enorme intorno.',
            costo: 'contenuto, parecchio meno di Versailles',
            durata: 'mezza giornata per il castello, una giornata con la foresta',
            pro: [
              'Ha una stratificazione che Versailles non ha: otto secoli di re, e ognuno ha costruito il suo pezzo',
              'La Galleria di Francesco I è uno dei capolavori del Rinascimento in Francia',
              'C\'è molta meno gente',
              'La **foresta di Fontainebleau** è famosa in tutto il mondo per l\'arrampicata sui massi ed è bellissima da camminare',
            ],
            contro: [
              'I giardini sono meno spettacolari di quelli di Versailles',
              'È meno noto, e chi cerca «la cosa da vedere» resta indeciso',
            ],
            perChi: 'Chi torna a Parigi, chi odia la folla, chi vuole unire un castello a una giornata nella natura.',
          },
          {
            nome: 'Chantilly',
            sintesi: 'Un castello su uno specchio d\'acqua, con una pinacoteca che per numero di dipinti antichi è tra le più importanti di Francia dopo il Louvre, e le grandi scuderie settecentesche.',
            costo: 'contenuto, con biglietti cumulativi castello-parco-scuderie',
            durata: 'una giornata',
            pro: [
              'Il **Musée Condé** ha una collezione di pittura straordinaria, esposta secondo l\'allestimento ottocentesco originale per volontà testamentaria del donatore',
              'Le **Grandes Écuries**, scuderie monumentali costruite per un principe convinto di reincarnarsi in cavallo: oggi sono il museo del cavallo, con spettacoli equestri',
              'Il parco disegnato da Le Nôtre, con il giardino all\'inglese e il borgo rustico',
              'Quasi nessun turista internazionale',
            ],
            contro: [
              'È meno collegato: si arriva con il treno regionale più una camminata o una navetta',
              'A chi viene da fuori il nome dice poco, e per questo è il più trascurato dei tre',
            ],
            perChi: 'Chi ama la pittura antica, chi è già stato a Versailles, chi vuole una giornata fuori città senza la calca.',
          },
        ],
        raccomandazione:
          'Alla prima visita **Versailles**, ma fatta bene: prenotazione all\'apertura, subito gli appartamenti, e poi il resto della giornata nel parco e al Trianon, dove la folla si disperde. Alla seconda visita a Parigi, **Chantilly** senza esitare.',
      },
    ],
    miaEsperienza:
      'A Parigi i primi due giorni li ho passati nei posti che conoscevo già prima di arrivare, e il viaggio vero è cominciato il terzo. Il momento in cui la città cambia è quasi sempre lo stesso: esci da un museo grande, sei stanco, prendi una direzione a caso invece di andare verso il monumento successivo e finisci in un quartiere dove non c\'è niente da vedere. Belleville, il Canal Saint-Martin, la parte alta del decimo: la gente seduta sul bordo dell\'acqua, la fila davanti alle boulangerie, nessuno che fotografa niente. Da lì in poi la città funziona. La seconda cosa che ho imparato è la gestione del tempo. Sulla mappa della metropolitana tutto sembra vicino, perché comprime le distanze e inganna, e tre grandi musei in un giorno vogliono dire non vederne nessuno. Due cose grandi al giorno, mai tre. Poi ci sono le regole piccole che cambiano il rapporto con la città: si dice bonjour entrando ovunque, il caffè si beve al banco, dove costa la metà, e la Tour Eiffel si guarda da lontano. Da lassù al panorama manca proprio la torre.',
    luoghi: [
      {
        "nome": "Louvre",
        "testo": "Uno dei musei più grandi del mondo, in un palazzo reale. Il percorso essenziale tocca la Vittoria di Samotracia, la Venere di Milo e la Gioconda. Impossibile vederlo tutto: meglio scegliere due o tre ali.",
        "come": "Metro Palais Royal-Musée du Louvre. Conviene prenotare online l'orario d'ingresso, anche per chi entra gratis; si entra dalla Pyramide o dalla galleria del Carrousel.",
        "quando": "Chiuso il martedì, il 1° gennaio, il 1° maggio e il 25 dicembre. Il mercoledì e il venerdì resta aperto fino alle 21. Arrivare all'apertura (9) o nel tardo pomeriggio.",
        "tempo": "3-4 ore",
        "costo": "32 € per chi viene da fuori dello Spazio economico europeo, 22 € per i cittadini e residenti UE/SEE (2026). Gratis sotto i 18 anni.",
        "orari": "9-18, mercoledì e venerdì fino alle 21. Chiuso il martedì.",
        "lat": 48.8606,
        "lng": 2.3376,
        "url": "https://www.louvre.fr/",
        "consiglio": "La Gioconda è nella sala più affollata: andarci subito all'apertura o a fine giornata."
      },
      {
        "nome": "Musée d'Orsay",
        "testo": "Una vecchia stazione ferroviaria finita per l'Esposizione universale del 1900 e trasformata in museo, con una delle più grandi raccolte al mondo di capolavori impressionisti e postimpressionisti: Monet, Renoir, Degas, Van Gogh.",
        "come": "Metro Solférino o RER C Musée d'Orsay. Prenotare l'orario è consigliato in alta stagione e obbligatorio la prima domenica del mese.",
        "quando": "Chiuso il lunedì. Aperto dalle 9.30 alle 18, il giovedì fino alle 21.45: la sera è il momento più tranquillo.",
        "tempo": "2-3 ore",
        "costo": "16 € online, 14 € in biglietteria; il giovedì sera tariffa ridotta (2026). Gratis la prima domenica del mese, solo prenotando un orario.",
        "orari": "9:30-18, giovedì fino alle 21:45. Chiuso il lunedì.",
        "lat": 48.86,
        "lng": 2.3266,
        "url": "https://www.musee-orsay.fr/",
        "consiglio": "Dall'orologio gigante dell'ultimo piano si vede il Sacré-Cœur."
      },
      {
        "nome": "Sainte-Chapelle",
        "testo": "Una cappella gotica del Duecento con quindici grandi vetrate alte fino a oltre 15 metri, costruita per custodire le reliquie della Passione di Luigi IX. Con il sole di mattina il colore è unico.",
        "come": "Sull'Île de la Cité, dentro il Palais de Justice; si passa un controllo di sicurezza.",
        "quando": "Mattina, con il sole che attraversa le vetrate.",
        "tempo": "45 minuti",
        "costo": "22 € per chi viene da fuori dello Spazio economico europeo, 16 € per UE/SEE (2026).",
        "orari": "Tutti i giorni dalle 9; chiusura alle 17 d'inverno e alle 19 d'estate.",
        "lat": 48.8554,
        "lng": 2.345,
        "url": "https://www.sainte-chapelle.fr/",
        "consiglio": "Prenotare l'orario: le file sono lunghe."
      },
      {
        "nome": "Notre-Dame",
        "testo": "Riaperta nel dicembre 2024 dopo l'incendio del 2019. L'interno, ripulito, è chiaro e luminoso. L'ingresso è gratuito.",
        "come": "Sull'Île de la Cité. Si può prenotare la visita online per saltare la coda.",
        "quando": "Mattina presto.",
        "tempo": "1 ora",
        "costo": "Ingresso gratuito alla cattedrale; torri 16 € (424 gradini), gratis per i residenti UE sotto i 26 anni.",
        "orari": "Tutti i giorni dal mattino presto alle 19 circa, il giovedì fino alle 22.",
        "lat": 48.853,
        "lng": 2.3499,
        "url": "https://www.notredamedeparis.fr/",
        "consiglio": "Le torri e il tesoro hanno biglietti a parte."
      },
      {
        "nome": "Tour Eiffel",
        "testo": "Il monumento simbolo di Parigi, 330 metri di ferro. La salita in ascensore o a piedi arriva al secondo piano o alla cima.",
        "come": "Metro Bir-Hakeim o RER C Champ de Mars. Biglietti online con orario.",
        "quando": "Tramonto per la luce; i punti panoramici migliori per guardarla sono il Trocadéro e l'Arc de Triomphe.",
        "tempo": "2-3 ore",
        "costo": "36,70 € fino alla cima in ascensore, 14,80 € fino al secondo piano a piedi (tariffe dal 12 gennaio 2026).",
        "orari": "Tutti i giorni dalle 9:30 a tarda sera, con orari estesi in estate.",
        "lat": 48.8584,
        "lng": 2.2945,
        "url": "https://www.toureiffel.paris/",
        "consiglio": "Chi vuole la vista senza fila può salire sulla Tour Montparnasse."
      },
      {
        "nome": "Reggia di Versailles",
        "testo": "La residenza dei re di Francia fino al 1789, con la Galleria degli Specchi, gli appartamenti reali e i giardini. Il parco è immenso.",
        "come": "RER C da Parigi fino a Versailles-Château Rive Gauche. L'ingresso alla reggia è a orario e va prenotato online.",
        "quando": "Chiusa il lunedì, il 25 dicembre, il 1° gennaio e il 1° maggio. La reggia apre alle 9; Trianon da mezzogiorno. Nei giorni dei giardini musicali (in stagione) il parco è a pagamento.",
        "tempo": "giornata intera",
        "costo": "Passaporto (reggia, Trianon e giardini) 35 € da aprile a ottobre e 25 € in bassa stagione per chi viene da fuori dello Spazio economico europeo; 32 € e 22 € per UE/SEE (2026).",
        "orari": "Dalle 9; chiusura alle 18:30 da aprile a ottobre e alle 17:30 d'inverno. Chiusa il lunedì.",
        "lat": 48.8049,
        "lng": 2.1204,
        "url": "https://www.chateauversailles.fr/",
        "consiglio": "Prenotare l'ingresso e portare un pranzo al sacco per il parco."
      },
      {
        "nome": "Montmartre e Sacré-Cœur",
        "testo": "La collina a nord, con la basilica bianca del Sacré-Cœur in cima e la vista su tutta Parigi dalla scalinata. Dietro, Place du Tertre con i pittori e vie in salita che conservano l'aria da villaggio. Più in basso c'è il Moulin Rouge.",
        "come": "Metro Anvers o Abbesses, poi a piedi o con la funicolare, che si prende con un biglietto della metro.",
        "quando": "Mattina presto, prima dei gruppi; al tramonto la scalinata è piena ma la luce è bella.",
        "tempo": "mezza giornata",
        "costo": "Basilica gratuita; la salita alla cupola è a pagamento.",
        "orari": "Basilica aperta tutti i giorni dalle 6:30 alle 22:30.",
        "lat": 48.8867,
        "lng": 2.3431,
        "url": "https://www.sacre-coeur-montmartre.com/",
        "consiglio": "Attenzione a chi offre braccialetti di filo sulla scalinata: è una trappola per chiedere soldi."
      },
      {
        "nome": "Arc de Triomphe e Champs-Élysées",
        "testo": "L'arco voluto da Napoleone in cima agli Champs-Élysées, con la tomba del Milite Ignoto e la fiamma riaccesa ogni sera alle 18:30. Dalla terrazza si vedono le dodici avenue che partono a stella e l'asse fino alla Défense.",
        "come": "Metro 1, 2 o 6 o RER A a Charles de Gaulle-Étoile; si arriva all'arco solo dal sottopassaggio, mai attraversando la rotonda. In cima si sale a piedi, 284 gradini.",
        "quando": "Al tramonto, con la Tour Eiffel che si illumina.",
        "tempo": "1 ora, più la passeggiata sugli Champs-Élysées",
        "costo": "terrazza circa 16 € (2026), inclusa nel Paris Museum Pass; gratis la prima domenica del mese da novembre a marzo",
        "orari": "Tutti i giorni dalle 10 alle 23 da aprile a settembre, fino alle 22:30 da ottobre a marzo.",
        "lat": 48.8738,
        "lng": 2.295,
        "url": "https://www.paris-arc-de-triomphe.fr/"
      },
      {
        "nome": "Musée de l'Orangerie",
        "testo": "Nelle due sale ovali progettate con Monet stanno le otto Ninfee, pannelli lunghi fino a diciassette metri che avvolgono chi guarda. Al piano inferiore c'è la collezione Walter-Guillaume con Renoir, Cézanne e Modigliani.",
        "come": "Nel giardino delle Tuileries, lato Concorde; metro 1, 8 o 12 Concorde. Prenotazione oraria consigliata.",
        "quando": "All'apertura o nell'ultima ora, quando le sale delle Ninfee sono quasi vuote.",
        "tempo": "1-1h30",
        "costo": "circa 12,50 € (2026), incluso nel Paris Museum Pass",
        "orari": "9-18. Chiuso il martedì.",
        "lat": 48.8638,
        "lng": 2.3227,
        "url": "https://www.musee-orangerie.fr/"
      },
      {
        "nome": "Musée Rodin",
        "testo": "L'Hôtel Biron, dove Rodin visse e lavorò, con il Pensatore, il Bacio e la Porta dell'Inferno nel giardino di rose. Ci sono anche le sculture di Camille Claudel.",
        "come": "Metro 13 Varenne, a dieci minuti a piedi dagli Invalides.",
        "quando": "Una mattina di sole, per il giardino.",
        "tempo": "1h30",
        "costo": "circa 14 € il biglietto unico per museo e giardino (2026), incluso nel Paris Museum Pass",
        "orari": "10-18:30. Chiuso il lunedì.",
        "lat": 48.8553,
        "lng": 2.3159,
        "url": "https://www.musee-rodin.fr/"
      },
      {
        "nome": "Il Marais e Place des Vosges",
        "testo": "Il quartiere dei palazzi nobiliari del Seicento, poi quartiere ebraico e oggi di gallerie e botteghe. Place des Vosges, con i portici in mattoni rossi, è la piazza più antica di Parigi; il Musée Carnavalet racconta la storia della città.",
        "come": "Metro 1 Saint-Paul o 8 Chemin Vert; si gira a piedi.",
        "quando": "La domenica, quando molti negozi sono aperti e rue des Rosiers è piena di vita.",
        "tempo": "mezza giornata",
        "costo": "passeggiata gratuita; collezione permanente del Carnavalet gratuita",
        "lat": 48.8556,
        "lng": 2.3655
      },
      {
        "nome": "Panthéon e Jardin du Luxembourg",
        "testo": "Il Panthéon è il tempio laico della Repubblica, con le tombe di Voltaire, Victor Hugo, Marie Curie e Joséphine Baker e il pendolo di Foucault. A cinque minuti c'è il Jardin du Luxembourg, con le sedie verdi, la fontana dei Medici e le barchette sul bacino.",
        "come": "RER B Luxembourg o metro 10 Cardinal Lemoine, nel Quartiere Latino.",
        "quando": "Il Panthéon al mattino; il giardino nel pomeriggio, con un libro.",
        "tempo": "2 ore",
        "costo": "Panthéon circa 13 € (2026), incluso nel Paris Museum Pass; giardino gratuito",
        "orari": "Panthéon tutti i giorni 10-18 (18:30 d'estate); giardino dall'alba al tramonto.",
        "lat": 48.8462,
        "lng": 2.3464,
        "url": "https://www.paris-pantheon.fr/"
      },
      {
        "nome": "Cimitero del Père-Lachaise",
        "testo": "Il cimitero più visitato del mondo, un parco collinare di viali e cappelle. Ci sono le tombe di Chopin, Oscar Wilde, Édith Piaf, Jim Morrison e Proust, e il Muro dei Federati della Comune.",
        "come": "Metro 2 Philippe Auguste o 3 Gambetta, entrando dall'alto per scendere. Mappa all'ingresso o sul sito del Comune.",
        "quando": "Una mattina d'autunno.",
        "tempo": "1h30-2 ore",
        "costo": "ingresso libero",
        "orari": "Dalle 8 nei giorni feriali, un po' più tardi nel fine settimana, fino al tardo pomeriggio.",
        "lat": 48.8614,
        "lng": 2.3933
      },
      {
        "nome": "Catacombe di Parigi",
        "testo": "Un chilometro e mezzo di gallerie a venti metri sotto terra, con le ossa di circa sei milioni di parigini spostate dai cimiteri a fine Settecento. È uno dei luoghi più strani della città.",
        "come": "Metro 4 o 6 e RER B Denfert-Rochereau. Biglietti solo online a orario, in vendita pochi giorni prima. Si scendono 131 gradini e se ne risalgono 112.",
        "quando": "Alla prima fascia del mattino.",
        "tempo": "1 ora",
        "costo": "circa 31 € con audioguida (2026)",
        "orari": "Chiuse il lunedì.",
        "lat": 48.8338,
        "lng": 2.3324,
        "url": "https://www.catacombes.paris.fr/"
      },
      {
        "nome": "Palais Garnier",
        "testo": "Il teatro dell'Opera del Secondo Impero, con lo scalone in marmi colorati, il Grand Foyer dorato e il soffitto della sala dipinto da Chagall. È l'ambientazione del Fantasma dell'Opera.",
        "come": "Metro 3, 7 o 8 Opéra. Visita libera o guidata; la sala può essere chiusa per prove.",
        "quando": "In mattinata, poi le Galeries Lafayette e la terrazza panoramica gratuita.",
        "tempo": "1 ora",
        "orari": "Tutti i giorni 10-17 circa, salvo spettacoli e matinée.",
        "lat": 48.872,
        "lng": 2.3316,
        "url": "https://www.operadeparis.fr/"
      }
    ],
    programmi: [
      {
        "titolo": "1 giorno",
        "tappe": [
          "Mattina: Notre-Dame e Sainte-Chapelle sull'Île de la Cité, con fascia prenotata.",
          "Passeggiata per il Quartiere Latino e il Jardin du Luxembourg; pranzo a Saint-Germain.",
          "Pomeriggio al Louvre (o all'Orsay, se è martedì) con biglietto a orario.",
          "Tuileries e Champs-Élysées fino all'Arc de Triomphe al tramonto.",
          "Sera al Trocadéro per la Tour Eiffel illuminata."
        ]
      },
      {
        "titolo": "2 giorni",
        "tappe": [
          "Giorno 1: Île de la Cité, Louvre, Tuileries e Orangerie, Arc de Triomphe al tramonto.",
          "Giorno 2: Montmartre all'alba e Sacré-Cœur; Musée d'Orsay; il Marais e Place des Vosges nel pomeriggio; Tour Eiffel la sera."
        ]
      },
      {
        "titolo": "3 giorni",
        "tappe": [
          "Giorno 1: Notre-Dame, Sainte-Chapelle, Quartiere Latino, Panthéon e Luxembourg.",
          "Giorno 2: Louvre, Orangerie, Palais Garnier, Arc de Triomphe; Tour Eiffel la sera.",
          "Giorno 3: Versailles al mattino (non di lunedì), rientro per Montmartre al tramonto. In alternativa al terzo giorno: Orsay, Musée Rodin, Marais e Père-Lachaise."
        ]
      }
    ],
    zone: [
      {
        "nome": "Marais e Île Saint-Louis",
        "perChi": "chi vuole un quartiere vivace e centrale",
        "testo": "A piedi da molti musei, con ristoranti e vicoli. Più caro e affollato nel fine settimana.",
        "fascia": "180-320 €"
      },
      {
        "nome": "Quartiere Latino e Saint-Germain",
        "perChi": "chi vuole un'atmosfera classica",
        "testo": "Caffè, librerie e metro vicina. I prezzi sono alti e la sera c'è rumore.",
        "fascia": "170-300 €"
      },
      {
        "nome": "Canal Saint-Martin",
        "perChi": "chi cerca locali e meno turisti",
        "testo": "Quartiere giovane con bar e botteghe, a nord-est del centro, ben servito dalla metro.",
        "fascia": "120-200 €"
      },
      {
        "nome": "Montmartre e Pigalle",
        "perChi": "chi vuole un'atmosfera di paese e prezzi un po' più bassi",
        "testo": "La parte alta è tranquilla e in salita, con scale e vicoli; quella bassa verso Pigalle è più notturna. Metro 2 e 12 per il centro in 15-20 minuti.",
        "fascia": "120-220 €"
      }
    ],
    gite: [
      {
        "nome": "Giverny",
        "distanza": "75 km, 1h15 tra treno e navetta",
        "come": "Treno da Saint-Lazare a Vernon-Giverny in circa 50 minuti, poi navetta o bici fino al paese. Casa di Monet aperta da aprile a ottobre.",
        "testo": "La casa e il giardino di Monet, con lo stagno delle ninfee e il ponte giapponese. Si abbina bene all'Orangerie vista a Parigi."
      },
      {
        "nome": "Reims e lo Champagne",
        "distanza": "45 minuti in TGV",
        "come": "TGV da Gare de l'Est a Reims; le maisons del centro si raggiungono a piedi o in tram.",
        "testo": "La cattedrale dove venivano incoronati i re di Francia e le cantine di gesso delle grandi maison, con degustazione. Le visite in cantina vanno prenotate."
      },
      {
        "nome": "Fontainebleau",
        "distanza": "60 km, 40 minuti in treno",
        "come": "Treno da Gare de Lyon a Fontainebleau-Avon, poi bus fino al castello.",
        "testo": "Il castello abitato da tutti i re di Francia per otto secoli, meno affollato di Versailles, e una foresta enorme di massi e sentieri."
      },
      {
        "nome": "Chantilly",
        "distanza": "40 km, 25 minuti in treno",
        "come": "Treno regionale da Gare du Nord a Chantilly-Gouvieux, poi 30 minuti a piedi o navetta.",
        "testo": "Un castello sull'acqua con la seconda collezione di pittura antica di Francia dopo il Louvre e le Grandi Scuderie per i cavalli."
      }
    ],
    sapori: [
      {
        nome: "Croissant e pain au chocolat",
        testo: "Dalle boulangerie di quartiere, appena sfornati."
      },
      {
        nome: "Croque-monsieur",
        testo: "Toast con prosciutto e formaggio, da caffè e brasserie."
      },
      {
        nome: "Crêpes",
        testo: "Dolci o salate, nei crêperie bretoni a Montparnasse."
      },
      {
        nome: "Soupe à l'oignon",
        testo: "Zuppa di cipolle gratinata, tipica delle brasserie."
      }
    ],
    attenzioni: [
      "Borseggi su metro, RER e davanti ai monumenti: zaino davanti e telefono fuori dalla tasca posteriore.",
      "Truffe del braccialetto ai piedi del Sacré-Cœur: rifiutare e andare avanti.",
      "Le «petizioni» presentate da persone con una tavoletta intorno alla Tour Eiffel servono a distrarre per rubare.",
      "Biglietti per i musei: comprarli solo sui siti ufficiali, non da rivenditori che ne alzano il prezzo."
    ],
    faq: [
      {
        "domanda": "Quanti giorni servono a Parigi?",
        "risposta": "Tre giorni per i grandi musei, l'Île de la Cité, Montmartre e la Tour Eiffel; quattro o cinque per aggiungere Versailles, il Marais e una gita a Giverny o Reims."
      },
      {
        "domanda": "Bisogna prenotare il Louvre?",
        "risposta": "Sì, l'ingresso è a fascia oraria anche con il Paris Museum Pass. Il museo è chiuso il martedì; il mercoledì e il venerdì resta aperto fino alle 21."
      },
      {
        "domanda": "Conviene il Paris Museum Pass?",
        "risposta": "Conviene da circa tre musei al giorno, ma non salta i controlli di sicurezza e non sostituisce la prenotazione oraria dove è richiesta. Non comprende la Tour Eiffel né le Catacombe."
      },
      {
        "domanda": "Conviene salire in cima alla Tour Eiffel?",
        "risposta": "Il secondo piano a piedi costa meno e ha la vista migliore sulla città; la cima in ascensore costa 36,70 € (2026). I biglietti online a orario evitano le code più lunghe."
      },
      {
        "domanda": "Dove dormire a Parigi la prima volta?",
        "risposta": "Dentro i venti arrondissement e vicino alla metro: il Marais o il Quartiere Latino per stare in centro, Canal Saint-Martin per spendere meno. Una doppia costa da circa 120 € a oltre 300 € nelle zone più centrali."
      },
      {
        "domanda": "Come si va da Charles de Gaulle al centro?",
        "risposta": "Con la RER B fino a Gare du Nord o Châtelet in 30-40 minuti, biglietto Paris Région-Aéroports da 14 €. Il taxi ha una tariffa fissa di 56 € per la riva destra e 65 € per la riva sinistra."
      }
    ],
    esperienzeSlugs: ['louvre-strategia', 'sainte-chapelle', 'montmartre-alba', 'catacombe-parigi', 'pere-lachaise'],
    tripSlugs: ['parigi-5-giorni'],
    imageAlt: 'I tetti di Parigi visti dalla collina di Montmartre accanto alla cupola del Sacré-Cœur, con la Tour Eiffel all\'orizzonte',
    immagine: '/images/francia/parigi.jpg',
  },
  {
    slug: 'normandia',
    paeseSlug: 'francia',
    ordine: 3,
    nome: 'Normandia',
    tipologia: ['storia', 'costa', 'gastronomia'],
    giorniConsigliati: '5-7 giorni',
    visitataPersonalmente: true,
    introduzione:
      'La regione porta il nome di un popolo venuto dal nord, che nel 1066 conquistò l\'Inghilterra, e nel 1944 ha visto lo sbarco più grande della storia militare. Ha una costa di falesie di gesso bianco, un entroterra di pascoli e meli, ed è il posto dove è nato l\'impressionismo: il nome stesso viene da un quadro dipinto nel porto di Le Havre.',
    percheAndarci:
      'È una delle poche regioni d\'Europa dove la storia è il motivo stesso del viaggio, più che un contorno del paesaggio: le spiagge dello sbarco cambiano chi le attraversa. E il Mont-Saint-Michel, al netto della folla, resta una delle cose più straordinarie mai costruite in Europa.',
    cosaVedere: [
      'Le **spiagge dello sbarco**: Utah, Omaha, Gold, Juno e Sword, con il cimitero americano di Colleville-sur-Mer, la **Pointe du Hoc** ancora crivellata dai crateri, le batterie di Longues-sur-Mer e i cassoni del **porto artificiale di Arromanches** ancora in mare',
      'Il **Mémorial de Caen**, il museo che inquadra tutta la vicenda a partire dalla fine della Prima guerra mondiale: va visto prima di andare sulle spiagge',
      'L\'**Arazzo di Bayeux**: settanta metri di ricamo dell\'XI secolo che raccontano la conquista normanna dell\'Inghilterra, iscritto nel registro UNESCO della Memoria del Mondo. **Il museo di Bayeux è chiuso dal settembre 2025 e riaprirà, rinnovato, a fine 2027; fino all\'11 luglio 2027 l\'arazzo è esposto al British Museum di Londra**',
      'Il **Mont-Saint-Michel**, con l\'abbazia in cima alla roccia e intorno le maree più ampie dell\'Europa continentale',
      'Le **falesie di Étretat**, con le arcate di gesso, l\'ago di roccia e i sentieri in cima',
      '**Honfleur**, con il Vieux Bassin e Sainte-Catherine, la chiesa in legno più grande di Francia, costruita dai maestri d\'ascia dei cantieri navali',
      '**Rouen**, con la cattedrale che Monet ha dipinto decine di volte a ore diverse del giorno, il Gros-Horloge e il luogo del rogo di Giovanna d\'Arco',
      '**Giverny**, la casa e il giardino di Monet con lo stagno delle ninfee e il ponte giapponese',
    ],
    cosaFare: [
      'Percorrere le **spiagge dello sbarco** in un giorno solo e nell\'ordine giusto (c\'è una scheda esperienza dedicata)',
      'Vedere il **Mont-Saint-Michel con la marea**, l\'unico modo di capirlo (c\'è una scheda esperienza dedicata)',
      'Camminare sopra la **falesia di Étretat** invece di guardarla dalla spiaggia',
      'Visitare una **distilleria di calvados** o una fattoria del sidro: qui sono una filiera agricola vera',
      'Mangiare i formaggi normanni dove nascono: sono quattro e stanno tutti entro cinquanta chilometri',
    ],
    doveDormire:
      '**Bayeux** è la base migliore per le spiagge dello sbarco: piccola, bella, risparmiata dai bombardamenti del 1944 e a mezz\'ora da tutto. **Caen** ha più servizi e il Mémorial. Al Mont-Saint-Michel **si può dormire sull\'isola**, in poche strutture piccole e care: è l\'unico modo di esserci la sera e all\'alba, quando i pullman sono ripartiti. Altrimenti si dorme nei paesi della baia, molto più economici. **Honfleur** e la Côte Fleurie in stagione sono care.',
    doveMangiare:
      'La Normandia è una regione di **burro, panna e mele**, e la cucina lo dice subito: qui olio e vino contano poco. **Camembert, livarot, pont-l\'évêque e neufchâtel** sono quattro formaggi a denominazione nati tutti qui. Il **sidro** si beve a tutto pasto in scodella, il **pommeau** è l\'aperitivo locale e il **calvados** è il distillato di sidro, servito per tradizione a metà pranzo come «trou normand» per riaprire lo stomaco. Poi **ostriche e cozze**, le **capesante**, che hanno una stagione precisa (indicativamente da ottobre a maggio), l\'**agnello di pré-salé** allevato sulle praterie salmastre della baia del Mont-Saint-Michel, e la **teurgoule**, un riso al latte cotto in forno per ore.',
    comeArrivare:
      "Dall'Italia si vola quasi sempre su Parigi Charles de Gaulle, a circa due ore d'auto da Rouen: conviene ritirare lì l'auto a noleggio. Senza auto: RER B fino a Gare du Nord (circa 35 minuti, circa 13 €), metro per Saint-Lazare e treno per Rouen in circa 1h15-1h30; da Saint-Lazare partono anche i treni per Caen e Bayeux. **Per le spiagge dello sbarco e per l'entroterra serve l'auto**: i siti sono sparsi e i mezzi pubblici non li collegano. Dal 16 novembre 2026 ad agosto 2027 un tratto dell'autostrada A13 Parigi-Normandia è chiuso: controllare le deviazioni prima di partire. Al Mont-Saint-Michel si lascia l'auto nei parcheggi a pagamento sulla terraferma e si prosegue con la navetta gratuita (dalle 7:30 a mezzanotte) o a piedi.",
    comeSpostarsi:
      '**Auto**, senza vere alternative. Le strade sono buone e le distanze contenute: tutta la fascia delle spiagge dello sbarco sta in una cinquantina di chilometri. Da Bayeux e Caen partono anche tour accompagnati in giornata, che sul fronte dello sbarco hanno un vantaggio reale: il racconto è metà della visita.',
    periodoMigliore:
      '**da maggio a settembre**, e i mesi migliori sono giugno e settembre. **Il meteo resta una variabile in ogni mese**: piove in tutte le stagioni e il tempo cambia nel giro di un\'ora. Intorno al **6 giugno**, anniversario dello sbarco, ci sono commemorazioni importanti e la zona è affollatissima: è il momento più intenso e il più difficile da organizzare. L\'inverno è grigio e ventoso, e molte strutture sulla costa chiudono.',
    costi:
      "Nella media francese, più bassi che in Costa Azzurra e a Parigi. Nei luoghi dello sbarco si entra quasi sempre **gratis**: cimiteri, Pointe du Hoc e batterie non si pagano, mentre i musei costano 10-21 € (Utah Beach 10 €, Arromanches 12,90 €, Mémorial de Caen 20,80 €). L'abbazia del Mont-Saint-Michel costa 13 €, Giverny 13 €. La voce che sorprende è il parcheggio al Mont-Saint-Michel. Budget indicativo al giorno a persona, con la doppia divisa in due e l'auto a parte: basso 70-90 €, medio 120-160 €, alto oltre 250 €.",
    erroriDaEvitare: [
      'Andare sulle spiagge dello sbarco senza contesto: **il Mémorial de Caen o un museo vanno visti prima**, altrimenti si guardano delle spiagge qualunque',
      'Provare a vedere tutti e cinque i settori dello sbarco in una giornata: se ne vedono bene due o tre',
      'Arrivare al Mont-Saint-Michel a mezzogiorno in alta stagione, l\'ora peggiore',
      '**Non controllare il calendario delle maree**: le grandi maree sono pubblicate con anni di anticipo, e sono gli unici giorni in cui il Mont torna un\'isola',
      'Attraversare la baia a piedi da soli: **le sabbie mobili esistono e la marea risale in fretta. La traversata si fa solo con una guida**',
      'Aspettarsi il sole. In Normandia la giacca impermeabile serve anche a luglio',
      'Andare a Bayeux per l\'Arazzo: il museo è chiuso fino a fine 2027 e l\'arazzo è a Londra fino a luglio 2027',
    ],
    confronti: [
      {
        titolo: 'Mont-Saint-Michel: come e quando visitarlo',
        introduzione:
          'Fuori da Parigi è il monumento più visitato di Francia: milioni di persone l\'anno su una roccia larga poche centinaia di metri. Tra una visita che si ricorda e una coda in salita la differenza la fanno tre scelte: l\'orario, dove si dorme e la marea.',
        opzioni: [
          {
            nome: 'In giornata, nelle ore centrali',
            sintesi: 'È come la fanno quasi tutti: arrivo tra le 10 e le 16, parcheggio sulla terraferma, navetta, visita all\'abbazia, ripartenza.',
            costo: 'parcheggio più biglietto dell\'abbazia',
            durata: 'mezza giornata',
            pro: [
              'Semplice, senza dover prenotare per dormire',
              'L\'abbazia è aperta e tutti i servizi funzionano',
            ],
            contro: [
              'È l\'ora di punta: la Grande Rue in salita diventa una fila compatta tra i negozi di souvenir',
              'La luce di mezzogiorno è la peggiore per il Mont, che dà il meglio all\'alba e al tramonto',
              'Non si vede la baia cambiare, che è metà del senso del posto',
            ],
            perChi: 'Chi è di passaggio e non ha alternative.',
          },
          {
            nome: 'Dormendo sull\'isola',
            sintesi: 'Poche strutture piccole dentro le mura, care e da prenotare con molto anticipo, che permettono di restare quando i pullman sono ripartiti.',
            costo: 'alto: è uno dei pernottamenti più cari della Normandia',
            durata: 'una notte',
            pro: [
              'Dopo le 18 e prima delle 9 il Mont è un altro posto: vicoli vuoti, il rumore del vento, le luci sulla baia',
              'Si vede il cambio di marea senza dover incastrare gli orari',
              'In certi periodi dell\'anno l\'abbazia fa **visite serali** con musica e illuminazione: **le date cambiano ogni stagione, conviene controllarle**',
            ],
            contro: [
              'Costoso, con pochissima disponibilità',
              'Portare i bagagli su per la Grande Rue non è banale',
            ],
            perChi: 'Chi ci va una volta nella vita e vuole vederlo come va visto.',
          },
          {
            nome: 'Dormendo nella baia e andando all\'alba o alla sera',
            sintesi: 'Base in uno dei paesi a pochi chilometri, con prezzi normali, e visita fuori dalle ore centrali con la navetta o a piedi lungo la passerella.',
            costo: 'medio-basso',
            durata: 'una o due notti',
            pro: [
              'Il miglior rapporto tra costo e qualità della visita',
              'Si può tornare due volte, la sera e all\'alba, e vedere due Mont completamente diversi',
              'La camminata sulla passerella, con il Mont davanti che si fa sempre più grande, è la parte più bella dell\'arrivo',
            ],
            contro: [
              'Serve l\'auto',
              'Le navette hanno orari: chi resta fino a tardi deve controllare l\'ultima corsa, o tornare a piedi',
            ],
            perChi: 'La scelta che consiglio a quasi tutti.',
          },
          {
            nome: 'Attraversando la baia a piedi con una guida',
            sintesi: 'La traversata della baia sulla sabbia, scalzi, con una guida autorizzata, seguendo i canali e aggirando le zone instabili.',
            costo: 'contenuto a persona',
            durata: '2-4 ore a seconda del percorso',
            pro: [
              'È il modo storico di arrivarci, quello dei pellegrini, e cambia del tutto la percezione della baia',
              'Si capisce dal vivo cosa sono le sabbie mobili e perché qui la marea è pericolosa',
              'Si vede il Mont crescere dall\'orizzonte per ore',
            ],
            contro: [
              '**Da non fare mai da soli**: le sabbie mobili esistono e la marea risale molto più in fretta di quanto si immagini',
              'Dipende dalle maree e dal meteo: si prenota, e a volte si annulla',
              'Si torna bagnati e infangati: serve un cambio',
            ],
            perChi: 'Chi ha un giorno in più e vuole viverlo, oltre che fotografarlo.',
          },
        ],
        raccomandazione:
          'Dormire **nella baia**, andare **la sera e tornare all\'alba** e, se c\'è una **grande marea** vicino alle proprie date, spostare il viaggio per esserci: sono i pochi giorni all\'anno in cui il Mont torna a essere un\'isola circondata dall\'acqua, e il calendario esce con largo anticipo.',
      },
    ],
    miaEsperienza:
      'Delle spiagge dello sbarco mi ha spiazzato quanto siano normali. Omaha Beach, in una giornata di vento, è una spiaggia larghissima di sabbia chiara, con qualche bagnante e qualche cane. Nel paesaggio non c\'è niente di drammatico, ed è proprio questo che la rende difficile da reggere: guardi quella distesa piatta, pensi a cosa voleva dire attraversarla di corsa sotto il fuoco delle postazioni sulla scarpata, e capisci che non c\'è niente da vedere perché il problema era la geografia. Poi si sale alla Pointe du Hoc, dove il terreno è rimasto com\'era, con i crateri delle bombe uno dentro l\'altro e i bunker spaccati, e lì l\'effetto è opposto e immediato. L\'ordine giusto è questo: prima un museo che spieghi, poi le spiagge. Al contrario si guarda il mare e basta. Il Mont-Saint-Michel è l\'altra faccia della regione, e il suo problema sono gli orari più che la folla. Alle undici del mattino la via principale è una fila in salita tra i negozi di souvenir; alle sette di sera è vuota, con il vento e il rumore dell\'acqua. Chi ci passa mezza giornata nelle ore centrali torna dicendo che è sopravvalutato, ma ha visto un altro posto.',
    luoghi: [
      {
        "nome": "Spiagge dello sbarco e cimitero americano",
        "testo": "Utah, Omaha, Gold, Juno e Sword furono le cinque spiagge dello sbarco del 6 giugno 1944. Sopra Omaha, a Colleville-sur-Mer, c'è il cimitero americano, con quasi 9.400 tombe.",
        "come": "In auto da Bayeux. Il cimitero è gratuito e si visita da soli. Il centro visitatori è accanto.",
        "quando": "Mattina, con meno gruppi.",
        "tempo": "3-4 ore",
        "consiglio": "L'ABMC prevede una prenotazione gratuita obbligatoria per le visite a partire dall'estate 2027: controllare il sito prima di partire. Il sentiero dal cimitero alla spiaggia è chiuso dal 2016; a Omaha si scende dagli accessi pubblici vicini.",
        "costo": "gratuito",
        "orari": "Cimitero aperto tutti i giorni 9-17 (ultimo ingresso 16:30), chiuso il 25 dicembre e il 1° gennaio. L'ammainabandiera si fa un'ora prima della chiusura.",
        "lat": 49.36028,
        "lng": -0.85722,
        "url": "https://www.abmc.gov/normandy"
      },
      {
        "nome": "Pointe du Hoc",
        "testo": "Una scogliera dove i Ranger americani scalarono le pareti il 6 giugno 1944. Il terreno è ancora segnato da crateri e dai bunker tedeschi.",
        "come": "In auto, poco a ovest di Omaha. Si cammina sul prato tra i crateri.",
        "quando": "Mattina.",
        "tempo": "1 ora",
        "consiglio": "Rispettare le transenne: le scogliere franano.",
        "costo": "gratuito",
        "orari": "Centro visitatori tutti i giorni: 9-17 da aprile a settembre, 9-12:30 e 13:30-17 da ottobre a marzo.",
        "lat": 49.39786,
        "lng": -0.98939,
        "url": "https://www.abmc.gov/plan/plan-your-visit-to-pointe-du-hoc/"
      },
      {
        "nome": "Mémorial de Caen",
        "testo": "Il museo che inquadra la guerra dal 1918 alla Guerra fredda, in un edificio nuovo sopra i bunker tedeschi di Caen. Va visto prima delle spiagge, per capirne il senso.",
        "come": "In auto o con il bus dal centro di Caen.",
        "quando": "Da aprile a settembre tutti i giorni 9-19. Chiude circa tre settimane a gennaio per manutenzione, il 25 dicembre e il 1° gennaio, e alcuni mercoledì di novembre e dicembre.",
        "tempo": "3 ore",
        "costo": "20,80 € intero (2026); gratis sotto i 10 anni.",
        "consiglio": "Se il tempo è poco, vedere solo le sezioni sulla Seconda guerra mondiale.",
        "orari": "Da aprile a settembre tutti i giorni 9-19, d'inverno orari più brevi. Chiuso circa tre settimane a gennaio, il 25 dicembre e il 1° gennaio.",
        "lat": 49.19744,
        "lng": -0.38414,
        "url": "https://www.memorial-caen.fr/"
      },
      {
        "nome": "Arazzo di Bayeux (ora a Londra)",
        "testo": "Settanta metri di ricamo dell'XI secolo sulla conquista normanna dell'Inghilterra nel 1066, iscritto nel registro UNESCO Memoria del mondo. Mostra Guglielmo, Aroldo e la cometa di Halley.",
        "come": "Il museo di Bayeux è chiuso dal 1° settembre 2025 per i lavori del nuovo museo. L'arazzo è esposto al British Museum di Londra dal 10 settembre 2026 all'11 luglio 2027.",
        "quando": "A Bayeux non si vede fino alla riapertura, prevista a fine 2027. A Londra i biglietti si esauriscono presto: prenotare sul sito del British Museum.",
        "tempo": "1 ora",
        "url": "https://www.bayeuxmuseum.com/",
        "consiglio": "A Bayeux restano la cattedrale normanna e il centro risparmiato dai bombardamenti: valgono comunque la sosta.",
        "orari": "Museo di Bayeux chiuso per lavori fino alla riapertura prevista a fine 2027.",
        "lat": 49.2744,
        "lng": -0.70028
      },
      {
        "nome": "Mont-Saint-Michel",
        "testo": "Un'isola con abbazia benedettina in cima, circondata da maree con un'escursione di circa 14 metri. Il villaggio sotto è una sola via di negozi. Patrimonio UNESCO dal 1979.",
        "come": "Parcheggio sulla terraferma, a circa 2,5 km, poi a piedi o con la navetta fino al ponte-passerella.",
        "quando": "Alba o tramonto. Marea alta nei giorni di luna nuova e piena: controllare le tabelle.",
        "tempo": "mezza giornata",
        "costo": "Abbazia 13 € (2026); gratis sotto i 18 anni e per i giovani UE sotto i 26. Il villaggio è libero.",
        "url": "https://www.abbaye-mont-saint-michel.fr/",
        "consiglio": "Salire all'abbazia per le sale e le terrazze, non per i negozi.",
        "orari": "Abbazia: 9-19 dal 1° maggio al 31 agosto, 9:30-18 dal 1° settembre al 30 aprile, ultimo ingresso un'ora prima. Chiusa il 1° gennaio, il 1° maggio e il 25 dicembre. Il villaggio è sempre accessibile.",
        "lat": 48.63583,
        "lng": -1.51139
      },
      {
        "nome": "Étretat e Honfleur",
        "testo": "Étretat: falesie di gesso con tre archi e un ago di roccia, con sentieri in cima. Honfleur: un porto vecchio con case alte e strette, la chiesa di Sainte-Catherine tutta in legno.",
        "come": "In auto o in bus; conviene dedicare a ciascuno mezza giornata.",
        "quando": "Étretat al tramonto; Honfleur di mattina.",
        "tempo": "mezza giornata ciascuno",
        "consiglio": "Il sentiero in cima alle falesie di Étretat ha vento forte: tenere la distanza dal bordo.",
        "costo": "gratuito (falesie e chiesa di Sainte-Catherine)",
        "lat": 49.70734,
        "lng": 0.19354
      },
      {
        "nome": "Arromanches e il porto artificiale",
        "testo": "Davanti ad Arromanches restano in mare i cassoni di cemento del porto artificiale Mulberry, costruito dagli Alleati nel giugno 1944 per scaricare uomini e mezzi senza un porto vero. Il Musée du Débarquement, sul lungomare, è il primo museo dedicato allo sbarco e spiega con plastici e filmati come funzionava.",
        "come": "In auto, un quarto d'ora da Bayeux; parcheggi a pagamento in paese. I biglietti si comprano solo alla cassa del museo, che chiude 45 minuti prima del museo; l'audioguida è compresa.",
        "quando": "Con la bassa marea i cassoni si vedono meglio. Per la vista d'insieme conviene salire anche sulla collina a est del paese.",
        "tempo": "1 ora e mezza",
        "costo": "12,90 € intero, 8,30 € dai 6 ai 18 anni (2026)",
        "orari": "2026: 9:30-17:30 a marzo e ottobre, 9-18 ad aprile e settembre, 9-19 da maggio ad agosto, 10-17 a febbraio, novembre e dicembre; la domenica apre alle 10, tranne in estate. Chiuso a gennaio e il 24, 25 e 31 dicembre.",
        "lat": 49.34021,
        "lng": -0.62103,
        "url": "https://www.musee-arromanches.fr/"
      },
      {
        "nome": "Batteria di Longues-sur-Mer",
        "testo": "L'unica batteria costiera del Vallo Atlantico in Normandia che conserva ancora i cannoni nelle casematte: quattro pezzi da 150 mm, tra Omaha e Gold. Sul bordo della falesia c'è il posto di comando da cui si dirigeva il tiro.",
        "come": "In auto, 10 minuti da Bayeux. Il sito è all'aperto e si gira da soli.",
        "quando": "Si può fare a qualsiasi ora; al tramonto la luce sulla falesia è la più bella.",
        "tempo": "45 minuti",
        "costo": "gratuito",
        "lat": 49.34469,
        "lng": -0.69484
      },
      {
        "nome": "Cattedrale di Bayeux",
        "testo": "Cattedrale romanica e gotica consacrata nel 1077 alla presenza di Guglielmo il Conquistatore: secondo la tradizione l'arazzo fu ricamato per essere esposto in questa navata. Sotto il coro c'è la cripta dell'XI secolo con affreschi di angeli musicanti.",
        "come": "A piedi dal centro di Bayeux, risparmiato dai bombardamenti del 1944.",
        "quando": "Al mattino, poi un giro lungo il fiume Aure e nelle vie del centro.",
        "tempo": "45 minuti",
        "costo": "ingresso libero",
        "lat": 49.27556,
        "lng": -0.70333
      },
      {
        "nome": "Cattedrale di Rouen",
        "testo": "La facciata gotica che Monet dipinse una trentina di volte con luci diverse. La guglia in ghisa, 151 metri, è la più alta di Francia; dentro c'è la tomba con il cuore di Riccardo Cuor di Leone.",
        "come": "A piedi dalla stazione di Rouen Rive-Droite in circa 15 minuti. Ingresso libero fuori dagli orari delle funzioni.",
        "quando": "Al mattino o nel tardo pomeriggio, quando la luce cambia sulla facciata come nei quadri.",
        "tempo": "45 minuti",
        "costo": "ingresso libero",
        "orari": "Lunedì 14-18; da martedì a sabato 9-12 e 14-18; domenica e festivi 8-18.",
        "lat": 49.44027,
        "lng": 1.09472,
        "url": "https://www.cathedrale-rouen.net/"
      },
      {
        "nome": "Gros-Horloge e centro di Rouen",
        "testo": "L'orologio astronomico rinascimentale montato su un arco sopra la via principale, tra case a graticcio. Si sale nella torre per vedere il meccanismo e i tetti; a pochi minuti c'è la Place du Vieux-Marché, dove Giovanna d'Arco fu bruciata nel 1431.",
        "come": "A piedi dalla cattedrale lungo rue du Gros-Horloge.",
        "quando": "Al mattino, prima dei gruppi; poi pranzo intorno al Vieux-Marché.",
        "tempo": "1 ora",
        "costo": "circa 8 € (salita e museo)",
        "lat": 49.44156,
        "lng": 1.09118
      },
      {
        "nome": "Giverny, casa e giardini di Monet",
        "testo": "La casa dove Claude Monet visse dal 1883 al 1926 e i giardini che dipinse per trent'anni: il Clos Normand fiorito davanti alla casa e, oltre la strada, il giardino d'acqua con le ninfee e il ponte giapponese. Il 2026 è l'anno del centenario della morte del pittore.",
        "come": "Treno da Parigi Saint-Lazare a Vernon-Giverny, poi navetta, bici o 5 km a piedi; in auto circa un'ora da Rouen.",
        "quando": "Maggio e giugno per glicini, rose e ninfee. All'apertura, prima dei pullman.",
        "tempo": "2 ore",
        "costo": "13 € intero, 7 € dai 7 ai 17 anni (2026)",
        "orari": "Dal 1° aprile al 1° novembre, tutti i giorni 10-18 (ultimo ingresso 17:30). Chiuso da novembre a marzo.",
        "lat": 49.07536,
        "lng": 1.53375,
        "url": "https://claudemonetgiverny.fr/",
        "consiglio": "Comprare il biglietto online: in alta stagione la fila alla cassa è lunga."
      },
      {
        "nome": "Musée du Débarquement di Utah Beach",
        "testo": "Il museo sta sulla spiaggia più occidentale dello sbarco, dove il 6 giugno 1944 arrivarono oltre 23.000 soldati americani. Racconta la giornata in ordine cronologico e finisce in un hangar con un bombardiere B-26 originale.",
        "come": "In auto, circa un'ora da Bayeux. La spiaggia è davanti al museo.",
        "quando": "Abbinato alla Pointe du Hoc nella stessa giornata.",
        "tempo": "1 ora e mezza",
        "costo": "10 € intero (2026)",
        "orari": "Tutti i giorni: 10-18 da ottobre ad aprile, 9:30-19 da maggio a settembre; biglietteria fino a un'ora prima della chiusura.",
        "lat": 49.41536,
        "lng": -1.17463,
        "url": "https://www.utah-beach.com/"
      }
    ],
    programmi: [
      {
        "titolo": "1 giorno",
        "tappe": [
          "Mattina: Musée du Débarquement di Arromanches e i cassoni del porto artificiale",
          "Tarda mattinata: batteria di Longues-sur-Mer",
          "Primo pomeriggio: cimitero americano di Colleville e Omaha Beach",
          "Pomeriggio: Pointe du Hoc",
          "Sera: cattedrale e centro di Bayeux"
        ]
      },
      {
        "titolo": "2 giorni",
        "tappe": [
          "Giorno 1: Mémorial de Caen al mattino, poi Arromanches e la batteria di Longues-sur-Mer; notte a Bayeux",
          "Giorno 2: cimitero americano e Omaha Beach all'apertura, Pointe du Hoc, museo di Utah Beach nel pomeriggio"
        ]
      },
      {
        "titolo": "3 giorni",
        "tappe": [
          "Giorni 1 e 2: come il programma di due giorni",
          "Giorno 3: in auto al Mont-Saint-Michel (circa due ore da Bayeux), abbazia nel tardo pomeriggio, baia al tramonto e notte nei paesi vicini"
        ]
      },
      {
        "titolo": "5 giorni",
        "tappe": [
          "Giorno 1: Rouen (cattedrale, Gros-Horloge, Vieux-Marché) e nel pomeriggio Giverny, da aprile a ottobre",
          "Giorno 2: Étretat al mattino, sentiero sulle falesie, Honfleur nel pomeriggio",
          "Giorno 3: Mémorial de Caen, Arromanches, Longues-sur-Mer; notte a Bayeux",
          "Giorno 4: Omaha Beach e cimitero americano, Pointe du Hoc, Utah Beach",
          "Giorno 5: Mont-Saint-Michel, la sera e la mattina dopo all'alba"
        ]
      }
    ],
    zone: [
      {
        "nome": "Bayeux",
        "perChi": "chi visita le spiagge",
        "testo": "Cittadina intatta, vicina alle spiagge, con alberghi e ristoranti.",
        "fascia": "80-160 €"
      },
      {
        "nome": "Caen",
        "perChi": "chi vuole città e musei",
        "testo": "Più grande, più cara e con più servizi."
      },
      {
        "nome": "Dintorni di Mont-Saint-Michel",
        "perChi": "chi vuole vedere l'alba",
        "testo": "Case di campagna e piccoli hotel a pochi km, utili per evitare le ore dei pullman."
      },
      {
        "nome": "Rouen",
        "perChi": "chi arriva in treno da Parigi",
        "testo": "Città vera, con stazione, alberghi di ogni livello e la cattedrale a piedi. Base comoda per Giverny ed Étretat prima di scendere verso le spiagge."
      }
    ],
    gite: [
      {
        "nome": "Saint-Malo",
        "distanza": "circa 55 km dal Mont-Saint-Michel, un'ora in auto",
        "come": "In auto; l'auto si lascia nei parcheggi fuori dalle mura.",
        "testo": "La città dei corsari, chiusa nelle mura sul mare. Con la bassa marea si arriva a piedi all'isolotto del Grand Bé: gli orari del passaggio dipendono dalla marea e sono indicati all'inizio della passerella."
      },
      {
        "nome": "Le Havre",
        "distanza": "circa 30 km da Étretat, 35 minuti in auto",
        "come": "In auto, oppure in treno diretto da Rouen.",
        "testo": "La città ricostruita in cemento da Auguste Perret dopo i bombardamenti del 1944, patrimonio UNESCO dal 2005. La chiesa di Saint-Joseph, con la torre di 107 metri e le vetrate colorate, sorprende anche chi non ama l'architettura moderna."
      },
      {
        "nome": "Deauville e Trouville",
        "distanza": "circa 55 km da Caen, 45 minuti-un'ora in auto",
        "come": "In auto, o in treno da Parigi Saint-Lazare fino alla stazione comune Trouville-Deauville.",
        "testo": "Le due località balneari della Côte Fleurie, separate solo dal fiume Touques: Deauville con le Planches, la passerella in legno sulla spiaggia, Trouville con il mercato del pesce e i ristoranti sul porto."
      }
    ],
    sapori: [
      {
        nome: "Camembert",
        testo: "Formaggio a pasta molle di latte vaccino, nato a Camembert."
      },
      {
        nome: "Sidro e calvados",
        testo: "Il sidro si beve nelle crêperie; il calvados è un distillato di mela."
      },
      {
        nome: "Moules à la normande",
        testo: "Cozze con panna e sidro."
      },
      {
        nome: "Tarte normande",
        testo: "Torta di mele con crema, nelle pasticcerie."
      }
    ],
    attenzioni: [
      "Nei fine settimana d'estate Mont-Saint-Michel è pieno: andare all'alba o dopo le 17.",
      "Le maree in baia sono veloci: non camminare sulle sabbie senza guida.",
      "I bunker e le dune lungo le spiagge sono luoghi di memoria: non salire sui resti."
    ],
    faq: [
      {
        "domanda": "Quanti giorni servono in Normandia?",
        "risposta": "Due giorni bastano per le spiagge dello sbarco con il Mémorial de Caen, tre se si aggiunge il Mont-Saint-Michel. Con cinque giorni si vedono anche Rouen, Giverny, Étretat e Honfleur senza correre."
      },
      {
        "domanda": "Qual è la base migliore per le spiagge dello sbarco?",
        "risposta": "Bayeux: è piccola, ha alberghi e ristoranti ed è a meno di mezz'ora da Omaha, Gold e Arromanches. Caen ha più servizi e il Mémorial, ma è più lontana da Utah Beach e dalla Pointe du Hoc."
      },
      {
        "domanda": "Si possono visitare le spiagge dello sbarco senza auto?",
        "risposta": "Solo con un tour organizzato: da Bayeux e Caen partono escursioni in giornata con guida. I treni arrivano a Caen e Bayeux, ma i siti lungo la costa non sono collegati da mezzi regolari."
      },
      {
        "domanda": "Bisogna prenotare il cimitero americano di Colleville?",
        "risposta": "Oggi no: è gratuito e aperto tutti i giorni dalle 9 alle 17. L'ABMC prevede una prenotazione gratuita obbligatoria a partire dall'estate 2027, da controllare sul suo sito."
      },
      {
        "domanda": "Dove si può vedere l'Arazzo di Bayeux?",
        "risposta": "Fino all'11 luglio 2027 è esposto al British Museum di Londra. Il museo di Bayeux è chiuso per lavori e dovrebbe riaprire a fine 2027."
      },
      {
        "domanda": "Quando conviene andare al Mont-Saint-Michel?",
        "risposta": "La sera o all'alba, fuori dalle ore dei pullman, e se possibile in un giorno di grande marea. L'abbazia costa 13 € ed è aperta tutto l'anno, tranne il 1° gennaio, il 1° maggio e il 25 dicembre."
      }
    ],
    esperienzeSlugs: ['spiagge-sbarco', 'mont-saint-michel', 'arazzo-bayeux', 'giverny'],
    tripSlugs: ['normandia-bretagna'],
    imageAlt: 'Le falesie di gesso bianco di Étretat con l\'arco della Porte d\'Aval e una barca arancione sulla spiaggia di ciottoli, Normandia',
    immagine: '/images/francia/normandia.jpg',
  },
  {
    slug: 'bretagna',
    paeseSlug: 'francia',
    ordine: 4,
    nome: 'Bretagna',
    tipologia: ['costa', 'trekking', 'archeologia'],
    giorniConsigliati: '7-10 giorni',
    visitataPersonalmente: true,
    introduzione:
      'Una penisola che entra nell\'Atlantico per duecento chilometri, con duemilasettecento chilometri di costa, una lingua celtica ancora viva, le maree più ampie d\'Europa e allineamenti di megaliti più antichi delle piramidi. È la regione francese che somiglia meno alla Francia, e ci tiene a dirlo.',
    percheAndarci:
      'Per il **GR34**, il sentiero dei doganieri, che gira tutta la costa bretone ed è il percorso costiero più lungo di Francia. È nato perché i doganieri potessero sorvegliare i contrabbandieri, e oggi è uno dei cammini più belli d\'Europa. E per Carnac, dove ci sono tremila pietre alzate seimila anni fa per ragioni che non conosciamo.',
    cosaVedere: [
      'Gli **allineamenti di Carnac**: migliaia di menhir disposti in file parallele per chilometri, eretti nel Neolitico, **più antichi di Stonehenge e delle piramidi di Giza**',
      '**Saint-Malo**, la città corsara dentro le mura, distrutta nel 1944 e ricostruita pietra su pietra, con il camminamento sui bastioni e le isolette che con la bassa marea si raggiungono a piedi',
      'La **Côte de Granit Rose** intorno a Ploumanac\'h, con blocchi di granito rosa erosi in forme impossibili, direttamente sul mare',
      'La **Pointe du Raz**, promontorio sull\'Atlantico e uno dei punti più occidentali di Francia, e **Cap Fréhel** con il Fort la Latte',
      'Il **Golfo del Morbihan**, un mare interno con decine di isole, e il cairn di **Gavrinis** con le sue incisioni neolitiche',
      '**Locronan**, **Dinan** e **Concarneau** con la Ville Close: borghi murati che hanno conservato l\'impianto medievale',
      'La **penisola di Crozon**, con falesie, spiagge e pochissima gente',
      '**Cancale** per le ostriche e, poco più a sud, **Guérande** per le saline e la fleur de sel',
    ],
    cosaFare: [
      'Camminare un tratto del **GR34**, a tappe o in giornata da quasi ogni paese della costa (c\'è una scheda esperienza dedicata)',
      'Vedere gli **allineamenti di Carnac** sapendo cosa sono (c\'è una scheda esperienza dedicata)',
      'Fare il giro dei **bastioni di Saint-Malo** con l\'alta marea, quando le onde scavalcano il molo',
      'Prendere un traghetto per un\'isola: **Belle-Île**, **Bréhat**, **Ouessant** o l\'**Île aux Moines**',
      'Mangiare **galettes di grano saraceno** con il sidro in una crêperie di paese: è il vero pasto bretone',
    ],
    doveDormire:
      'La Bretagna si gira cambiando base, perché da est a ovest le distanze sono lunghe. **Saint-Malo** per la costa nord-orientale e il Mont-Saint-Michel; **Perros-Guirec o Ploumanac\'h** per la Côte de Granit Rose; **Quimper, Douarnenez o la penisola di Crozon** per il Finistère; **Carnac, Vannes o Auray** per il Morbihan e i megaliti. I prezzi sono molto più bassi che sulla costa mediterranea, tranne a Saint-Malo e Dinard in agosto.',
    doveMangiare:
      'C\'è una distinzione che i bretoni prendono sul serio: le **galettes** sono salate e si fanno con la **farina di grano saraceno**, le **crêpes** sono dolci e si fanno con la farina di frumento. Chi chiede una «crêpe al prosciutto» dichiara subito da dove viene. Si accompagnano con il **sidro servito in scodella** (bolée). Poi le **ostriche di Cancale**, le **cozze**, il **kouign-amann** (pasta sfoglia, burro e zucchero caramellato: forse il dolce più calorico di Francia), il **far breton**, il **caramello al burro salato** e il **burro salato** in generale, che qui è la regola.',
    comeArrivare: "Da Parigi Montparnasse l'alta velocità arriva a **Rennes** in circa un'ora e mezza; da lì treni regionali e TGV proseguono verso **Saint-Malo**, **Brest**, **Quimper** e **Vannes**, che da Parigi si raggiungono anche con TGV diretti in tre-quattro ore. Gli aeroporti utili sono Rennes, Brest e Nantes, con voli dalle principali città europee. Dal Nord Italia in auto sono più di mille chilometri, almeno una lunga giornata di strada. **Per la costa, i promontori e l'interno serve comunque l'auto**, da noleggiare a Rennes o all'aeroporto.",
    comeSpostarsi:
      '**Auto.** I treni collegano le città principali ma non la costa, che è il motivo per cui si viene. Una cosa utile da sapere: **in Bretagna le autostrade sono gratuite**, un\'eredità dei vecchi piani di sviluppo regionale. È l\'unica regione francese in cui vale su tutta la rete principale.',
    periodoMigliore:
      '**da maggio a settembre**; i mesi ideali sono **giugno e settembre**. Il meteo bretone è proverbiale, e qui dicono che il bel tempo capita più volte al giorno: piove, spiove e torna il sole nel giro di un\'ora, tutto l\'anno. Luglio e agosto hanno più sole e più gente. **Le grandi maree**, con un\'escursione tra le maggiori d\'Europa, sono uno spettacolo, e il calendario esce in anticipo.',
    costi: "Per alloggi e ristoranti è tra le regioni francesi più economiche, tranne le località di mare più note in agosto. Il GR34 è gratuito, i megaliti costano poco, i traghetti per le isole hanno prezzi contenuti e le autostrade non si pagano. Una cena in crêperie con galette, crêpe e sidro resta tra le più economiche di Francia. Budget indicativo al giorno a persona, in doppia e senza noleggio auto: basso 60-90 €, medio 110-160 €, alto oltre 250 €.",
    erroriDaEvitare: [
      'Sottovalutare le distanze: la Bretagna è grande, e per andare da Saint-Malo a Quimper ci vuole mezza giornata',
      'Contare sul meteo. L\'antipioggia serve in ogni mese dell\'anno',
      '**Sottovalutare le maree**: restare isolati su un isolotto o su una spiaggia è facilissimo. Gli orari sono affissi ovunque, e vanno letti',
      '**Sottovalutare le correnti di risacca** sulle spiagge atlantiche, la prima causa di incidenti in mare in Francia',
      'Chiamare «crêpe» una galette salata',
      'Presentarsi ai campi di menhir di Carnac aspettandosi di camminarci in mezzo: **l\'accesso ai recinti è regolato per proteggere il terreno, con visite accompagnate in alta stagione e più libertà fuori stagione**. Le regole cambiano: conviene informarsi prima',
    ],
    confronti: [
      {
        titolo: 'Normandia o Bretagna, se c\'è tempo per una sola',
        introduzione:
          'Confinano, si visitano spesso insieme e sono due viaggi completamente diversi. Chi le mette nello stesso itinerario senza saperlo finisce per trattare la seconda come un\'appendice della prima.',
        opzioni: [
          {
            nome: 'Normandia',
            sintesi: 'Un viaggio nella storia: lo sbarco del 1944, la conquista normanna dell\'Inghilterra, l\'abbazia sulla roccia, l\'impressionismo dove è nato.',
            costo: 'media',
            durata: '5-7 giorni',
            pro: [
              'Le spiagge dello sbarco cambiano chi le attraversa, e non hanno equivalenti',
              'Il Mont-Saint-Michel',
              'È più vicina a Parigi: due ore di treno, e si incastra facilmente',
              'Una gastronomia forte e riconoscibile: formaggi, sidro, calvados',
            ],
            contro: [
              'Étretat a parte, la costa è meno spettacolare di quella bretone',
              'Molto più visitata: Mont-Saint-Michel e spiagge dello sbarco sono tra i luoghi più affollati di Francia',
              'Va meno bene per chi cerca natura e cammino',
            ],
            perChi: 'Chi viaggia per la storia, chi ha pochi giorni, chi parte da Parigi.',
          },
          {
            nome: 'Bretagna',
            sintesi: 'Un viaggio di costa e di preistoria: duemila chilometri di sentiero sul mare, megaliti neolitici, isole, una lingua celtica e un tempo che cambia ogni ora.',
            costo: 'medio-bassa',
            durata: '7-10 giorni',
            pro: [
              'Il GR34 è uno dei cammini costieri più belli d\'Europa e si può fare anche a giornate singole',
              'Carnac e il Morbihan sono tra i complessi megalitici più importanti al mondo',
              'Molto meno affollata, con prezzi parecchio più bassi',
              'Ha un\'identità culturale propria (lingua, musica, feste) che si sente',
            ],
            contro: [
              'Serve più tempo: è grande e le distanze pesano',
              'Il meteo è una variabile in ogni stagione',
              'Ha meno «cose da vedere» in senso monumentale: è una regione da percorrere più che da spuntare',
            ],
            perChi: 'Chi cammina, chi cerca natura e costa, chi ha almeno una settimana e non vuole folla.',
          },
        ],
        raccomandazione:
          'Con **cinque giorni**, la Normandia: è più densa, più vicina e più facile da organizzare. Con **dieci giorni o più** si fanno entrambe, in quest\'ordine: prima la Normandia, poi la Bretagna, perché il ritmo deve andare dal denso al lento e non al contrario. Chi ha una settimana e cammina scelga la Bretagna senza rimpianti.',
      },
    ],
    miaEsperienza:
      'La Bretagna l\'ho capita il primo giorno sul GR34, quando mi sono reso conto che il sentiero non finisce. Gira tutta la penisola, un promontorio dopo l\'altro, e da qualunque paese della costa si parta ci si può mettere a camminare e andare avanti per settimane. È nato per un motivo pratico, sorvegliare i contrabbandieri, e si vede dalla traccia: sta il più vicino possibile all\'acqua, sul bordo delle falesie, e non prende mai scorciatoie. In un paio d\'ore si passa da una spiaggia a una scogliera, da un bosco di pini a un porticciolo con le barche in secca sul fango, perché la marea se n\'è andata. Ed è la marea la cosa che colpisce di più. Qui l\'escursione è tra le più ampie d\'Europa, e due volte al giorno il paesaggio cambia del tutto: un\'insenatura piena d\'acqua diventa una distesa di sabbia dove la gente raccoglie le vongole. La seconda cosa è Carnac, da affrontare sapendo cosa si sta guardando: tremila pietre alzate in file parallele per chilometri, seimila anni fa, cioè prima delle piramidi, da persone che non avevano il metallo. Non sappiamo perché. È uno dei pochi posti in Europa dove l\'unica reazione onesta è ammettere di non capire.',
    luoghi: [
      {
        nome: "Allineamenti di Carnac",
        testo: "Più di 3.000 menhir in file parallele, eretti nel Neolitico: è la più grande raccolta di pietre di questo tipo al mondo. Le tre zone principali sono Ménec, Kermario e Kerlescan.",
        come: "In auto da Auray. Dal 1991 le file principali sono recintate per proteggere la vegetazione: l'accesso tra le pietre cambia con la stagione. Il sentiero pedonale intorno ai recinti è libero tutto l'anno.",
        quando: "Mattina presto o tardo pomeriggio.",
        tempo: "2 ore",
        costo: "Sentiero intorno ai recinti libero; visita guidata dentro gli allineamenti 13 € (2026)",
        lat: 47.5933,
        lng: -3.0797,
        url: "https://www.menhirs-carnac.fr/",
        consiglio: "La Maison des Mégalithes spiega le pietre e le regole di accesso.",
      },
      {
        nome: "Saint-Malo",
        testo: "La città corsara dentro le mura, distrutta nel 1944 e ricostruita pietra su pietra. Il camminamento sui bastioni dà la vista sul mare e sulle isolette; con la bassa marea si raggiunge a piedi il Grand Bé.",
        come: "Treno diretto da Parigi. Si visita a piedi.",
        quando: "Mattina; guardare le maree prima di camminare sul Grand Bé.",
        tempo: "mezza giornata",
        costo: "Bastioni e città murata liberi",
        lat: 48.6494,
        lng: -2.0261,
        url: "https://www.saint-malo-tourisme.com/",
        consiglio: "Controllare l'orario della bassa marea: l'isolotto si raggiunge solo allora.",
      },
      {
        nome: "Côte de Granit Rose",
        testo: "Blocchi di granito rosa erosi in forme strane, tra Ploumanac'h e Perros-Guirec. Il sentiero doganiere (GR34) li attraversa.",
        come: "In auto fino a Ploumanac'h; il sentiero costiero parte dal paese.",
        quando: "Tramonto, con la luce che accende il colore.",
        tempo: "2-3 ore",
        costo: "Sentiero libero; parcheggi a pagamento in alta stagione",
        lat: 48.8311,
        lng: -3.4869,
        consiglio: "Il tratto fino al faro di Mean Ruz è facile e adatto a tutti.",
      },
      {
        nome: "Pointe du Raz",
        testo: "Un promontorio su una scogliera a picco sull'Atlantico, uno dei punti più occidentali della Francia. Sentieri sulla punta e un faro in mare.",
        come: "In auto da Quimper, fino alla punta del Cap Sizun. Dal parcheggio si cammina circa un chilometro fino alla punta.",
        quando: "Giornata limpida; con la nebbia non si vede nulla.",
        tempo: "1-2 ore",
        costo: "Accesso alla punta libero, parcheggio a pagamento",
        lat: 48.0403,
        lng: -4.7411,
        url: "https://www.pointeduraz.com/",
        consiglio: "Stare sui sentieri segnati: le scogliere sono instabili.",
      },
      {
        nome: "Golfo del Morbihan e Gavrinis",
        testo: "Un mare interno con una quarantina di isole. L'isola di Gavrinis ospita un tumulo neolitico con pietre incise in modo straordinario.",
        come: "Barca dalla cala di Pen Lannic a Larmor-Baden, circa un quarto d'ora di traversata; l'isola e il tumulo si visitano solo con la guida.",
        quando: "Primavera e autunno; prenotare prima.",
        tempo: "mezza giornata",
        lat: 47.572,
        lng: -2.8989,
        consiglio: "Controllare in anticipo come si prenota la visita a Gavrinis.",
      },
      {
        nome: "Dinan",
        testo: "Una cittadina medievale murata su un'altura sopra la Rance, con case a graticcio e quasi tre chilometri di mura. La Rue du Jerzual scende ripida e acciottolata fino al porto fluviale.",
        come: "In auto da Saint-Malo in mezz'ora, o in treno via Dol-de-Bretagne. Il centro si gira a piedi.",
        quando: "Mattina, prima dei gruppi; a fine luglio degli anni pari c'è la Fête des Remparts.",
        tempo: "mezza giornata",
        costo: "Centro e mura liberi",
        lat: 48.4564,
        lng: -2.0489,
        consiglio: "Scendere al porto per la Rue du Jerzual e risalire in navetta se le gambe protestano.",
      },
      {
        nome: "Cap Fréhel e Fort la Latte",
        testo: "Falesie di arenaria rosa alte una settantina di metri sopra il mare, con il faro e la brughiera di erica e ginestre. A quattro chilometri, sul GR34, il Fort la Latte è un castello del Trecento su uno sperone a picco sull'acqua.",
        come: "In auto da Saint-Malo in circa 50 minuti. Tra il capo e il forte si va a piedi sul sentiero costiero, circa un'ora.",
        quando: "Da aprile a ottobre, quando il forte è aperto tutti i giorni; il tramonto sul capo.",
        tempo: "mezza giornata",
        costo: "Fort la Latte 8,50 € (2026), biglietti solo sul posto",
        orari: "Fort la Latte aperto tutti i giorni da aprile a ottobre; chiuso il 25 dicembre e il 1° gennaio",
        lat: 48.6683,
        lng: -2.2847,
        url: "https://www.lefortlalatte.com/",
      },
      {
        nome: "Locronan",
        testo: "Un borgo di granito grigio rimasto quasi intatto dal Settecento, quando si arricchì con le tele per le vele. La piazza con il pozzo e la chiesa di Saint-Ronan è tra le più fotografate di Bretagna.",
        come: "In auto da Quimper in circa 20 minuti; parcheggio fuori dal borgo, che è pedonale.",
        quando: "Mattina presto o fuori stagione; a dicembre le luci di Natale attirano molta gente.",
        tempo: "1-2 ore",
        costo: "Borgo libero, parcheggio a pagamento",
        lat: 48.0985,
        lng: -4.206,
      },
      {
        nome: "Concarneau, la Ville Close",
        testo: "Un isolotto fortificato dentro il porto di pesca, chiuso da mura di granito e collegato alla terraferma da un ponte. Dentro ci sono viuzze, botteghe e il museo della pesca.",
        come: "In auto o in bus da Quimper, circa mezz'ora. Si entra a piedi dalla porta principale.",
        quando: "Sera, quando le comitive sono ripartite.",
        tempo: "2 ore",
        costo: "Ingresso alla Ville Close libero",
        lat: 47.8717,
        lng: -3.9163,
        consiglio: "Il camminamento sulle mura dà la vista sul porto dei pescherecci.",
      },
      {
        nome: "Penisola di Crozon e Pointe de Pen-Hir",
        testo: "Una penisola a forma di croce tra la rada di Brest e la baia di Douarnenez, con falesie, spiagge vuote e i Tas de Pois, tre faraglioni allineati davanti alla Pointe de Pen-Hir. È uno dei tratti più selvaggi del GR34.",
        come: "In auto da Quimper o Brest, circa un'ora; da Camaret-sur-Mer alla punta pochi minuti.",
        quando: "Primavera e settembre, con il cielo pulito.",
        tempo: "1 giorno",
        costo: "Punte e sentieri liberi",
        lat: 48.2509,
        lng: -4.6236,
        consiglio: "Il tratto di GR34 tra Camaret e Morgat si divide bene in due mezze giornate.",
      },
      {
        nome: "Cancale",
        testo: "Il paese delle ostriche, con il porto della Houle e i parchi di allevamento che con la bassa marea emergono nella baia del Mont-Saint-Michel. Sul molo i banchi vendono le ostriche da mangiare sul posto.",
        come: "In auto da Saint-Malo, circa 20 minuti; il sentiero costiero porta alla Pointe du Grouin.",
        quando: "A pranzo; con la bassa marea si vedono i parchi.",
        tempo: "2-3 ore",
        costo: "Paese libero; le ostriche al banco si pagano alla dozzina",
        lat: 48.6767,
        lng: -1.8519,
        consiglio: "I gusci si buttano sulla spiaggia sotto il molo: si fa così da sempre.",
      },
      {
        nome: "Quimper",
        testo: "Il capoluogo della Cornovaglia bretone, con la cattedrale gotica di Saint-Corentin, le case a graticcio e le maioliche dipinte a mano. È la città dove la cultura bretone si sente di più, soprattutto a luglio con il Festival de Cornouaille.",
        come: "TGV diretto da Parigi in circa quattro ore. Il centro si gira a piedi.",
        quando: "Tutto l'anno; a fine luglio per il festival.",
        tempo: "mezza giornata",
        costo: "Cattedrale a ingresso libero",
        lat: 47.9956,
        lng: -4.1022,
      },
      {
        nome: "Belle-Île-en-Mer",
        testo: "La più grande delle isole bretoni, con la cittadella di Le Palais, le Aiguilles de Port-Coton dipinte da Monet e una costa selvaggia esposta all'oceano. Si gira in bici, scooter o auto.",
        come: "Traghetto da Quiberon, meno di un'ora di traversata, tutto l'anno; in estate anche altri porti.",
        quando: "Da maggio a settembre; in agosto prenotare traghetto e alloggio.",
        tempo: "1-2 giorni",
        lat: 47.3331,
        lng: -3.187,
        url: "https://oceane.breizhgo.bzh/",
        consiglio: "In giornata conviene noleggiare una bici elettrica al porto: l'isola è collinare.",
      },
      {
        nome: "Île de Bréhat",
        testo: "Un arcipelago di granito rosa senza auto, con giardini fioriti grazie al clima mite, case di pescatori e scogli che con la marea cambiano disegno. Si gira a piedi o in bici in poche ore.",
        come: "Barca dalla Pointe de l'Arcouest, vicino a Paimpol: pochi minuti di traversata, in stagione ogni mezz'ora al mattino.",
        quando: "Primavera e inizio autunno; d'estate arrivare con le prime barche.",
        tempo: "1 giorno",
        costo: "Traversata andata e ritorno da circa 10,50 € (2026)",
        lat: 48.8469,
        lng: -2.9986,
        url: "https://www.vedettesdebrehat.com/",
      },
      {
        nome: "Vannes",
        testo: "Una città murata sul golfo del Morbihan, con i giardini sotto i bastioni, i vecchi lavatoi e un centro di case a graticcio. È la base più comoda per il golfo e per Carnac.",
        come: "TGV da Parigi in circa due ore e mezza; centro a piedi dalla stazione.",
        quando: "Mattina, con il mercato del mercoledì e del sabato.",
        tempo: "mezza giornata",
        costo: "Centro e giardini liberi",
        lat: 47.6559,
        lng: -2.7603,
        consiglio: "Dal porto partono le barche per il giro del golfo e per l'Île aux Moines.",
      },
      {
        nome: "Saline di Guérande",
        testo: "Duemila ettari di vasche d'argilla dove i paludiers raccolgono a mano il sale e la fleur de sel, come nel medioevo. Al bordo c'è la cittadina murata di Guérande.",
        come: "In auto da Vannes in circa un'ora; le saline si attraversano in bici o a piedi sui sentieri tra le vasche.",
        quando: "Da giugno a settembre, quando si raccoglie il sale, nel tardo pomeriggio.",
        tempo: "mezza giornata",
        costo: "Sentieri tra le saline liberi; visite guidate a pagamento",
        lat: 47.2963,
        lng: -2.4536,
      },
    ],
    programmi: [
      {
        titolo: "1 giorno",
        tappe: [
          "Saint-Malo al mattino: bastioni e, con la bassa marea, il Grand Bé",
          "Cancale per le ostriche al banco del molo",
          "Sentiero costiero fino alla Pointe du Grouin",
          "Rientro per la costa, cena in crêperie",
        ],
      },
      {
        titolo: "2 giorni",
        tappe: [
          "Giorno 1: Saint-Malo e Dinan",
          "Giorno 2: Cap Fréhel e Fort la Latte a piedi sul GR34, poi la Côte de Granit Rose al tramonto",
        ],
      },
      {
        titolo: "3 giorni",
        tappe: [
          "Giorno 1: Saint-Malo",
          "Giorno 2: Côte de Granit Rose e GR34",
          "Giorno 3: Carnac e Golfo del Morbihan",
        ],
      },
      {
        titolo: "7 giorni",
        tappe: [
          "Giorni 1-2: Saint-Malo, Cancale, Dinan e Cap Fréhel",
          "Giorno 3: Côte de Granit Rose e Bréhat",
          "Giorno 4: penisola di Crozon",
          "Giorno 5: Locronan, Pointe du Raz e Quimper",
          "Giorno 6: Concarneau e Carnac",
          "Giorno 7: Vannes e il golfo del Morbihan",
        ],
      },
    ],
    zone: [
      {
        nome: "Saint-Malo",
        perChi: "chi vuole una città murata",
        testo: "Alberghi e appartamenti dentro le mura; d'estate è affollata. È la base per Cancale, Dinan e il Mont-Saint-Michel.",
      },
      {
        nome: "Perros-Guirec",
        perChi: "chi vuole il granito rosa",
        testo: "Paese di mare, sentiero GR34 e spiagge, più tranquillo. Comodo anche per Bréhat.",
      },
      {
        nome: "Quimper o la penisola di Crozon",
        perChi: "chi vuole il Finistère",
        testo: "Quimper ha più servizi e treni; Crozon e Camaret sono piccoli porti sul sentiero, per chi cammina.",
      },
      {
        nome: "Vannes o Auray",
        perChi: "chi vuole Carnac e il Morbihan",
        testo: "Basi comode per i megaliti e il golfo.",
      },
    ],
    gite: [
      {
        nome: "Mont-Saint-Michel",
        distanza: "circa 1 ora da Saint-Malo",
        come: "In auto fino ai parcheggi del continente, poi navetta gratuita o 45 minuti a piedi sulla passerella.",
        testo: "L'abbazia sull'isolotto di roccia nella baia, appena oltre il confine con la Normandia. Si unisce bene a una mattina a Cancale.",
      },
      {
        nome: "Rennes",
        distanza: "circa 1 ora da Saint-Malo in treno",
        come: "TER diretti da Saint-Malo; il centro si gira a piedi dalla stazione.",
        testo: "Il capoluogo della Bretagna, con le case a graticcio storte, il Parlamento di Bretagna e il mercato del sabato dei Lices, tra i più grandi di Francia.",
      },
      {
        nome: "Île aux Moines",
        distanza: "5 minuti di barca da Port-Blanc",
        come: "Barche frequenti tutto l'anno dall'imbarcadero di Port-Blanc, a Baden; si gira a piedi o in bici.",
        testo: "L'isola più grande del golfo del Morbihan, con sentieri tra pini, mimose e piccoli dolmen, e spiagge riparate.",
      },
    ],
    sapori: [
      {
        nome: "Crêpes e galettes",
        testo: "Dolci di frumento e salate di grano saraceno, con prosciutto, uova e formaggio."
      },
      {
        nome: "Far breton",
        testo: "Dolce denso con prugne."
      },
      {
        nome: "Kouign-amann",
        testo: "Dolce burroso e caramellato, specialità di Douarnenez."
      },
      {
        nome: "Ostriche di Cancale",
        testo: "Servite al mercato del porto."
      }
    ],
    attenzioni: [
      "Le maree sono molto forti: controllare la tabella prima di camminare su isolotti e spiagge.",
      "Il tempo cambia più volte al giorno: portare giacca impermeabile anche in estate.",
      "In luglio e agosto Carnac e Saint-Malo sono affollate: arrivare presto."
    ],
    faq: [
      {
        domanda: "Quanti giorni servono per la Bretagna?",
        risposta: "Almeno una settimana per vedere nord, Finistère e Morbihan cambiando base due o tre volte. Con tre o quattro giorni conviene scegliere una zona sola, per esempio Saint-Malo e la costa nord.",
      },
      {
        domanda: "Serve l'auto in Bretagna?",
        risposta: "Sì, per la costa e i promontori. I treni collegano Rennes, Saint-Malo, Quimper, Brest e Vannes, ma non i paesi del GR34. Le autostrade bretoni sono gratuite.",
      },
      {
        domanda: "Si può camminare tra i menhir di Carnac?",
        risposta: "Le file principali sono recintate per proteggere il terreno: si cammina liberamente sul sentiero intorno, mentre dentro gli allineamenti si entra con le visite guidate, che costano 13 € nel 2026. Le regole cambiano con la stagione.",
      },
      {
        domanda: "Qual è il periodo migliore per andare in Bretagna?",
        risposta: "Giugno e settembre: giornate lunghe, meno gente e prezzi normali. Luglio e agosto hanno più sole ma località piene; il tempo cambia spesso in ogni stagione.",
      },
      {
        domanda: "Che differenza c'è tra galette e crêpe?",
        risposta: "La galette è salata e si fa con il grano saraceno, la crêpe è dolce e si fa con il frumento. Di solito si mangiano entrambe nello stesso pasto, con il sidro in scodella.",
      },
      {
        domanda: "Il GR34 si può fare a pezzi?",
        risposta: "Sì, è il modo più comune: quasi ogni paese della costa ha un accesso al sentiero, e i tratti tra due località si fanno in mezza giornata. In estate alcuni bus costieri aiutano a tornare al punto di partenza.",
      },
    ],
    esperienzeSlugs: ['gr34-sentiero-doganieri', 'carnac-megaliti', 'saint-malo-bastioni'],
    tripSlugs: ['normandia-bretagna'],
    imageAlt: 'Il faro di Ploumanac\'h in granito rosa tra i massi levigati della Côte de Granit Rose, Bretagna',
    immagine: '/images/francia/bretagna.jpg',
  },
  {
    slug: 'castelli-loira',
    paeseSlug: 'francia',
    ordine: 5,
    nome: 'Castelli della Loira',
    tipologia: ['castelli', 'giardini', 'bicicletta'],
    giorniConsigliati: '5-7 giorni',
    visitataPersonalmente: true,
    introduzione:
      'Duecentottanta chilometri di valle fluviale patrimonio UNESCO, iscritti **come paesaggio culturale** più che per i singoli castelli: conta il modo in cui fiume, coltivazioni e architettura si sono costruiti a vicenda nei secoli. I castelli sono circa trecento, e una ventina vale la visita. Tra un bel viaggio e una settimana di sale vuote la differenza sta tutta nello sceglierne cinque invece di vederne quindici.',
    percheAndarci:
      'Qui il Rinascimento italiano è stato importato di peso in Francia, e ne è uscito qualcosa di diverso: castelli fatti per mostrare più che per difendersi, costruiti in un tufo tenero che si taglia come il burro e li lascia bianchi. Ed è una delle poche grandi mete d\'Europa che si visitano meglio in bicicletta che in auto.',
    cosaVedere: [
      '**Chambord**, il più grande, voluto da Francesco I: quattrocentoquaranta stanze, la **scala a doppia elica** in cui due persone salgono senza incontrarsi mai (con l\'ipotesi, discussa, di un\'ispirazione leonardesca) e la terrazza sul tetto, una foresta di camini e lucernari. Non è mai stato abitato sul serio',
      '**Chenonceau**, il castello delle dame, costruito **sopra il fiume Cher** con la galleria a ponte. Durante la Seconda guerra mondiale **la galleria attraversava la linea di demarcazione**: l\'ingresso era in zona occupata e l\'uscita in zona libera, e c\'era chi ci passava per fuggire',
      '**Villandry**, per i giardini: l\'orto rinascimentale a disegni geometrici, il giardino ornamentale dell\'amore e quello d\'acqua, ricostruiti su modelli del Cinquecento',
      '**Amboise** e il **Clos Lucé**, dove **Leonardo da Vinci ha passato gli ultimi tre anni di vita ed è morto nel 1519**: la casa conserva i modelli delle sue macchine, e lui è sepolto nella cappella del castello',
      '**Azay-le-Rideau**, su un\'isola dell\'Indre, che si specchia nell\'acqua, e **Cheverny**, abitato da secoli dalla stessa famiglia e modello dichiarato del castello di Moulinsart nelle avventure di Tintin',
      '**Chaumont-sur-Loire** con il **festival internazionale dei giardini**, che ogni anno da primavera ad autunno espone decine di giardini d\'autore',
      '**Fontevraud**, la più grande abbazia-città d\'Europa, con le **tombe dei Plantageneti**: Eleonora d\'Aquitania, Enrico II e Riccardo Cuor di Leone',
      'Le **cantine trogloditiche** scavate nel tufo: la pietra estratta per costruire i castelli ha lasciato chilometri di gallerie, che oggi servono da cantine e per coltivare funghi',
    ],
    cosaFare: [
      'Percorrere un tratto della **Loira in bicicletta**: un itinerario ciclabile segnalato di circa novecento chilometri lungo il fiume, in piano, che collega i castelli meglio dell\'auto',
      'Visitare **Chambord dalla terrazza**, il punto per cui è stato costruito (c\'è una scheda esperienza dedicata)',
      'Fare una **degustazione in una cantina trogloditica** di Vouvray, Chinon o Saumur, dentro la roccia',
      'Vedere il **Clos Lucé** e le macchine di Leonardo, la visita che piace anche a chi dei castelli non sa che farsene',
      'Salire sulla **scala a doppia elica** di Chambord e provare a incrociare qualcuno: non succede',
    ],
    doveDormire:
      '**Amboise, Tours o Blois** sono le basi più pratiche: centrali rispetto ai castelli principali, servite dal treno e con prezzi ragionevoli. **Saumur e Chinon** servono la parte occidentale e i vini. Si può anche dormire in un castello, e fuori stagione non sempre costa moltissimo. Chi pedala fa meglio a spostarsi lungo il fiume a tappe, senza una base fissa.',
    doveMangiare:
      'Cucina di fiume e di orto: **rillettes** e **rillons** di maiale, il **beurre blanc** (una salsa di burro, scalogno e vino bianco nata da queste parti), pesce d\'acqua dolce, **formaggi di capra** a denominazione come Sainte-Maure-de-Touraine, Selles-sur-Cher e Crottin de Chavignol, e la **tarte Tatin**, nata nel Loiret. I vini della valle sono tra i più vari di Francia: **Sancerre e Pouilly-Fumé** da Sauvignon, **Vouvray e Montlouis** da Chenin, **Chinon, Bourgueil e Saumur-Champigny** da Cabernet Franc, e il **Muscadet** alla foce.',
    comeArrivare:
      "Dall'Italia si arriva quasi sempre a Parigi Charles de Gaulle o Orly. Conviene l'auto a noleggio presa in aeroporto: Blois e Amboise sono a circa due ore e mezza di autostrada. In treno, da CDG partono TGV diretti per Saint-Pierre-des-Corps, accanto a Tours, in 1h40-2h (prezzi variabili su SNCF Connect); altrimenti RER B da CDG o metro 14 da Orly con il biglietto Paris Région-Aéroports (circa 14 €) e da Paris-Austerlitz treni per Blois in circa 1h30. **Le stazioni più utili sono Blois, Amboise e Tours.** In alta stagione i parcheggi dei castelli principali si riempiono presto.",
    comeSpostarsi:
      '**Quasi tutti usano l\'auto, ma la scelta giusta è la bicicletta.** La valle è piana, lungo tutto il fiume c\'è un itinerario ciclabile segnalato con noleggi a senso unico tra una città e l\'altra, e i castelli distano dieci o venti chilometri l\'uno dall\'altro: questo paesaggio va attraversato pedalando lungo la Loira. Ci sono anche navette stagionali tra i castelli principali e le stazioni; **periodi e percorsi cambiano, conviene controllarli prima**.',
    periodoMigliore:
      '**da aprile a giugno e in settembre-ottobre.** I **giardini**, Villandry su tutti e il festival di Chaumont, danno il meglio da maggio a settembre. Luglio e agosto sono affollati nei castelli principali, mentre i minori restano tranquilli. L\'inverno è freddo e molti castelli riducono gli orari o chiudono: **meglio controllare castello per castello**.',
    costi:
      "Ogni castello ha il suo biglietto e la somma pesa: nel 2026 si va dai 12,50 € di Chinon ai 21 € di Chambord (per i visitatori UE/SEE) e di Chaumont, con Chenonceau a 19 € e il Clos Lucé a 20 €. Esistono **biglietti cumulativi e pass di zona** che convengono da tre o quattro visite, ma cambiano spesso ed è meglio controllarli prima. Il noleggio della bici a senso unico ha un supplemento, ma evita di dover riportare indietro il mezzo. Budget indicativo al giorno a persona, con la doppia divisa in due: basso 70-90 €, medio 120-170 €, alto oltre 250 €.",
    erroriDaEvitare: [
      '**Vederne troppi.** Dopo il terzo castello in due giorni non li si distingue più: cinque in una settimana, con calma, valgono il triplo',
      'Fare solo i grandi: Chambord e Chenonceau sono i più visitati di tutti, e nei minori c\'è un decimo della gente',
      'Arrivare a Chambord o Chenonceau a metà mattina in alta stagione, insieme ai pullman',
      'Trascurare i giardini: a Villandry il castello è l\'accessorio, il motivo per andarci è il giardino',
      'Muoversi solo in auto senza provare almeno una giornata in bici lungo il fiume',
      'Andare a Chaumont fuori dal periodo del festival dei giardini aspettandosi di trovarlo',
    ],
    confronti: [
      {
        titolo: 'Quali castelli della Loira scegliere',
        introduzione:
          'Sono circa trecento, e visitarne più di cinque o sei in una settimana è controproducente. Ognuno è una cosa a sé: uno è una reggia di rappresentanza mai abitata, uno un ponte sul fiume, uno un giardino, uno la casa in cui è morto Leonardo. Conviene scegliere per tipo, non per fama.',
        opzioni: [
          {
            nome: 'Chambord',
            sintesi: 'Il più grande e il più teatrale: una reggia di caccia di quattrocentoquaranta stanze in mezzo al parco recintato più esteso d\'Europa.',
            costo: 'biglietto tra i più cari della valle, più il parcheggio',
            durata: 'mezza giornata',
            pro: [
              'La scala a doppia elica e la terrazza-foresta di camini non hanno equivalenti',
              'Il parco recintato è enorme e si gira in bici, in barca o a piedi, tra cervi e cinghiali',
              'L\'edificio è così sproporzionato rispetto a qualunque funzione da raccontare da solo cos\'era il potere nel Cinquecento',
            ],
            contro: [
              'Gli interni sono in gran parte vuoti: non è mai stato abitato sul serio e l\'arredo è scarso',
              'Con Chenonceau è il più affollato',
              'Grande e dispersivo: si cammina molto',
            ],
            perChi: 'Tutti, almeno una volta. È il castello che resta in mente.',
          },
          {
            nome: 'Chenonceau',
            sintesi: 'Il castello costruito sopra il fiume, con la galleria a ponte: il più bello dei grandi, e il più ricco di storie di donne e di guerra.',
            costo: 'alto, in linea con Chambord',
            durata: 'mezza giornata',
            pro: [
              'L\'immagine del castello sull\'acqua è la più forte della valle',
              'Gli interni sono arredati, e i giardini di Diana di Poitiers e di Caterina de\' Medici stanno uno di fronte all\'altro',
              'La **linea di demarcazione che durante l\'occupazione passava dentro la galleria** è uno di quei dettagli che cambiano il modo di guardare un luogo',
              'Le composizioni floreali, rifatte di continuo con i fiori del giardino, sono una tradizione della casa',
            ],
            contro: [
              'Molto affollato: la galleria diventa una fila',
              'Va visto all\'apertura o nell\'ultima ora',
            ],
            perChi: 'Tutti. Se se ne vede uno solo, per molti è questo.',
          },
          {
            nome: 'Villandry',
            sintesi: 'Il castello che si visita per il giardino: orto rinascimentale a disegni geometrici, giardino dell\'amore, giardino d\'acqua e labirinto.',
            costo: 'medio, con biglietto ridotto per i soli giardini',
            durata: 'mezza giornata',
            pro: [
              'L\'orto decorativo, con le verdure piantate a disegno e rinnovate due volte l\'anno, in questa forma non esiste da nessun\'altra parte',
              'Si può prendere il biglietto per i soli giardini, che sono la parte che conta',
              'Dalla terrazza alta si vedono i disegni dall\'alto, il punto di vista per cui sono stati progettati',
            ],
            contro: [
              'Fuori stagione i giardini sono spogli e la visita perde gran parte del senso',
              'Il castello in sé è meno interessante del parco',
            ],
            perChi: 'Chi viene tra maggio e settembre. Negli altri mesi si può saltare.',
          },
          {
            nome: 'Amboise e il Clos Lucé',
            sintesi: 'Il castello reale sulla Loira e, a quattrocento metri, la casa in cui Leonardo ha passato gli ultimi tre anni ed è morto.',
            costo: 'due biglietti distinti, entrambi medi',
            durata: 'una giornata per entrambi',
            pro: [
              'Il **Clos Lucé** espone i modelli funzionanti delle macchine di Leonardo, ed è la visita che conquista anche chi è stanco di castelli',
              'Leonardo è sepolto nella cappella del castello di Amboise',
              'Amboise è una cittadina viva dove ha senso dormire, oltre che fermarsi per il monumento',
              'Dalla terrazza del castello sul fiume si ha uno dei punti di vista migliori sulla valle',
            ],
            contro: [
              'Il Clos Lucé punta molto sulla divulgazione e in alta stagione è pieno di famiglie',
              'Il castello di Amboise è molto più piccolo dell\'originale, demolito in gran parte dopo la Rivoluzione',
            ],
            perChi: 'Chi viaggia con bambini, chi si interessa di storia della tecnica, chi vuole una base oltre a una visita.',
          },
          {
            nome: 'I minori: Azay-le-Rideau, Cheverny, Chaumont, Fontevraud',
            sintesi: 'Quattro visite più corte e molto meno affollate, ognuna con una ragione precisa: il riflesso sull\'acqua, la casa ancora abitata, il festival dei giardini, le tombe dei Plantageneti.',
            costo: 'medi o bassi',
            durata: 'due o tre ore ciascuno',
            pro: [
              '**Cheverny** è arredato e abitato da secoli dalla stessa famiglia: è l\'unico che sembra una casa più che un museo',
              '**Fontevraud** è un\'abbazia enorme con le tombe di Eleonora d\'Aquitania e di Riccardo Cuor di Leone, e ha un\'atmosfera che nessun castello ha',
              '**Chaumont** con il festival dei giardini è una cosa a sé: decine di giardini d\'autore rinnovati ogni anno',
              'Molta meno gente',
            ],
            contro: [
              'Nessuno di questi è «il castello della Loira» che si aveva in mente prima di partire',
              'Fontevraud è lontana dagli altri',
            ],
            perChi: 'Chi ha più di quattro giorni, chi torna, chi non sopporta la folla.',
          },
        ],
        raccomandazione:
          'In cinque giorni funziona questa combinazione: **Chenonceau all\'apertura**, **Chambord con il parco**, **Villandry se è la stagione dei giardini**, **Amboise con il Clos Lucé** come giornata alla base, e **uno tra Cheverny e Fontevraud** per vedere come si viveva o come si pregava. Almeno una di queste giornate va fatta **in bicicletta lungo il fiume**: cambia il viaggio.',
      },
    ],
    miaEsperienza:
      'In Loira quasi tutti fanno lo stesso errore: la trattano come una lista. Due castelli il primo giorno, tre il secondo, e al quarto si entra in una sala di rappresentanza del Cinquecento senza più reagire. Sono tutti bianchi, con le finestre a crociera, i camini enormi e le targhette. La valle funziona in un altro modo: un castello al giorno, la mattina, e il resto del tempo lungo il fiume. È lì che si capisce perché l\'UNESCO abbia iscritto **il paesaggio** e non i monumenti. La Loira è l\'ultimo grande fiume europeo rimasto in gran parte non canalizzato, con i banchi di sabbia che si spostano e le isole che cambiano, e i castelli stanno lì per via del fiume. La cosa migliore da fare è noleggiare una bici per una giornata. Il percorso sull\'argine è piatto, attraversa paesi che non hanno un castello e quindi non hanno nessuno, e si arriva al monumento successivo dopo due ore di pedalata invece che dopo venti minuti di auto e mezz\'ora a cercare parcheggio. La seconda scoperta sono le cantine nel tufo. La pietra bianca dei castelli è stata cavata nella collina dietro, e quelle gallerie oggi sono cantine: si scende a dodici gradi costanti, con le bottiglie nelle nicchie, e chi versa il vino spiega che il buco nel muro è vecchio quanto la facciata del castello sull\'altra riva.',
    luoghi: [
      {
        "nome": "Chambord",
        "testo": "Il castello più grande della Loira, voluto da Francesco I, con 440 stanze e la scala a doppia spirale che molti studiosi attribuiscono almeno in parte a Leonardo. È circondato da un parco di oltre 5.000 ettari chiuso da un muro di 31 km.",
        "come": "In auto da Blois. Si visita da soli o con audioguida.",
        "quando": "Mattina, per i giardini e le terrazze. Chiuso il 1° gennaio e il 25 dicembre.",
        "tempo": "3 ore",
        "costo": "31 € per chi viene da fuori dello Spazio economico europeo, 21 € per UE/SEE (castello e giardini, 2026).",
        "url": "https://www.chambord.org/",
        "consiglio": "Salire sulle terrazze per vedere i camini e le torrette da vicino.",
        "orari": "Tutti i giorni: 9-18 in alta stagione (fino al 25 ottobre 2026 e di nuovo dal 27 marzo 2027), 9-17 in bassa stagione; chiuso il 25 dicembre e il 1° gennaio. Ultimo ingresso 30 minuti prima. Parco e foresta liberi 24 ore su 24.",
        "lat": 47.61611,
        "lng": 1.51722
      },
      {
        "nome": "Chenonceau",
        "testo": "Il castello sopra il fiume Cher, con la galleria a ponte. Fu amministrato da donne: Diane de Poitiers e Caterina de' Medici.",
        "come": "In auto da Tours o da Amboise.",
        "quando": "Mattina; in autunno i giardini hanno colori più forti.",
        "tempo": "2-3 ore",
        "costo": "19 € con il pieghevole-guida, 24 € con l'audioguida (2026).",
        "url": "https://www.chenonceau.com/",
        "consiglio": "Dedicare tempo ai giardini e alle cucine, non solo alla galleria.",
        "orari": "Aperto tutti i giorni dell'anno, con orario che cambia per stagione: a novembre 9:30-17 (ultimo accesso 16:30).",
        "lat": 47.32487,
        "lng": 1.07029
      },
      {
        "nome": "Villandry",
        "testo": "Il castello è meno noto dei giardini: l'orto rinascimentale a disegni geometrici, il giardino dell'amore e quello d'acqua, rifatti sul modello cinquecentesco.",
        "come": "In auto da Tours, lungo la Loira verso ovest.",
        "quando": "Primavera ed estate per la fioritura.",
        "tempo": "2 ore",
        "url": "https://www.chateauvillandry.fr/",
        "consiglio": "Salire alla torre per vedere i disegni dall'alto. In stagione le ore più affollate sono 11-12:30 e 14:30-16.",
        "costo": "circa 14 € castello e giardini, meno per i soli giardini (2026)",
        "lat": 47.3407,
        "lng": 0.5144
      },
      {
        "nome": "Amboise e Clos Lucé",
        "testo": "Amboise ha un castello sul fiume. Il Clos Lucé è la casa dove Leonardo da Vinci visse gli ultimi tre anni e morì nel 1519; contiene modelli delle sue macchine.",
        "come": "Treno da Tours. Castello e Clos Lucé sono vicini, a piedi.",
        "quando": "Mattina.",
        "tempo": "mezza giornata",
        "costo": "Clos Lucé 20 € intero; castello reale di Amboise 17,30 € con HistoPad (2026).",
        "url": "https://www.vinci-closluce.com/",
        "consiglio": "La tomba di Leonardo è nella cappella di Saint-Hubert, nel parco del castello.",
        "orari": "Clos Lucé tutti i giorni tranne il 25 dicembre e il 1° gennaio: 10-18 a gennaio, 9-19 da febbraio a giugno e a settembre-ottobre, 9-20 a luglio-agosto, 9-18 a novembre-dicembre; biglietteria fino a un'ora prima. Castello di Amboise aperto tutto l'anno tranne il 1° gennaio e il 25 dicembre.",
        "lat": 47.41372,
        "lng": 0.986
      },
      {
        "nome": "Azay-le-Rideau e Cheverny",
        "testo": "Azay-le-Rideau è un castello su un'isola dell'Indre che si specchia nell'acqua. Cheverny è abitato da secoli dalla stessa famiglia ed è arredato.",
        "come": "In auto da Tours; Cheverny è a sud di Blois, non lontano da Chambord.",
        "quando": "Mattina.",
        "tempo": "2 ore ciascuno",
        "consiglio": "Cheverny ha il canile dei cani da caccia: l'ora del pasto è un'attrazione.",
        "costo": "Azay-le-Rideau 13 €, gratis per i giovani sotto i 26 anni (UE); Cheverny 15,50 € castello e giardini, 20,50 € con la mostra su Tintin (2026). A Cheverny i biglietti si comprano solo sul posto.",
        "orari": "Azay-le-Rideau: 10-17:15 da ottobre a marzo, 9:30-18 da aprile a giugno e a settembre; chiuso il 1° gennaio, il 1° maggio e il 25 dicembre. Cheverny aperto tutti i giorni dell'anno, d'autunno 10-17.",
        "lat": 47.2592,
        "lng": 0.4661
      },
      {
        "nome": "Castello reale di Blois",
        "testo": "Quattro secoli di architettura intorno a un solo cortile: l'ala gotica, quella di Luigi XII in mattoni rossi, l'ala di Francesco I con la scala a chiocciola esterna e quella classica di Gaston d'Orléans. Fu residenza di sette re e il luogo dove il duca di Guisa venne assassinato nel 1588.",
        "come": "A piedi dalla stazione di Blois, una decina di minuti in salita. Visita libera con HistoPad o pieghevole compresi nel biglietto.",
        "quando": "Da aprile a settembre si può tornare la sera per lo spettacolo di luci e suoni nel cortile, con biglietto a parte.",
        "tempo": "2 ore",
        "costo": "16 € intero, 8 € dai 6 ai 17 anni (2026)",
        "orari": "Aperto tutto l'anno tranne il 1° gennaio e il 25 dicembre. Nel 2026: 9-18:30 da aprile a settembre, 10-17 da gennaio a febbraio e da inizio novembre a metà dicembre. Ultimo ingresso mezz'ora prima.",
        "lat": 47.5855,
        "lng": 1.331,
        "url": "https://www.chateaudeblois.fr/"
      },
      {
        "nome": "Chaumont-sur-Loire e il festival dei giardini",
        "testo": "Un castello su una collina sopra la Loira, con le scuderie ottocentesche e un parco dove dal 1992 si tiene il Festival internazionale dei giardini: ogni anno decine di giardini d'autore nuovi, più installazioni di arte contemporanea negli edifici.",
        "come": "Treno fino a Onzain-Chaumont-sur-Loire e poi a piedi oltre il ponte, oppure in bici sulla Loira à Vélo da Amboise (circa 22 km in piano).",
        "quando": "Da aprile a inizio novembre, durante il festival. Fuori da quel periodo restano castello, scuderie e mostre.",
        "tempo": "mezza giornata",
        "costo": "21 € intero per una giornata, 36 € per due giorni consecutivi (2026)",
        "orari": "Aperto tutto l'anno: 10-17:30 in inverno, fino alle 19-20 in piena estate. Ultimo ingresso al castello circa 45 minuti prima.",
        "lat": 47.4792,
        "lng": 1.1818,
        "url": "https://www.domaine-chaumont.fr/"
      },
      {
        "nome": "Abbazia reale di Fontevraud",
        "testo": "Una città monastica fondata nel 1101, la più grande d'Europa nel suo genere. Nella chiesa abbaziale ci sono le tombe dipinte di Enrico II, Eleonora d'Aquitania e Riccardo Cuor di Leone; la cucina romanica, con i camini a forma di torre, è uno dei pochi esempi rimasti.",
        "come": "In auto, un quarto d'ora da Saumur o una ventina di minuti da Chinon.",
        "quando": "Al mattino, abbinata a Chinon o Saumur nella stessa giornata.",
        "tempo": "3 ore",
        "costo": "13 € intero (2026)",
        "orari": "10-18; in alcuni periodi di bassa stagione chiusa il martedì; chiusa il 25 dicembre e il 1° gennaio. Biglietteria fino a un'ora prima.",
        "lat": 47.18137,
        "lng": 0.05128,
        "url": "https://www.fontevraud.fr/"
      },
      {
        "nome": "Fortezza reale di Chinon",
        "testo": "Una fortezza su uno sperone sopra la Vienne, residenza dei Plantageneti e luogo dove nel 1429 Giovanna d'Arco incontrò il futuro Carlo VII. Dai bastioni si vedono i tetti della città medievale e i vigneti del Chinon.",
        "come": "In treno o in auto da Tours, poi a piedi in salita dal centro.",
        "quando": "Nel tardo pomeriggio, poi un bicchiere di Chinon in una cantina del paese.",
        "tempo": "2 ore",
        "costo": "12,50 € intero (2026); 1 € di sconto a chi arriva in bici",
        "orari": "10-17 a gennaio-febbraio e novembre-dicembre, 9:30-18 da marzo a giugno e a settembre-ottobre, 9:30-19 in luglio e agosto.",
        "lat": 47.16806,
        "lng": 0.2361,
        "url": "https://www.forteressechinon.fr/"
      },
      {
        "nome": "Castello di Saumur",
        "testo": "Il castello bianco sopra la Loira che compare nelle Très Riches Heures del duca di Berry, con dentro un museo di arti decorative e del cavallo. Saumur è anche la città del Cadre Noir, la scuola nazionale di equitazione, e degli spumanti invecchiati nelle gallerie di tufo.",
        "come": "In treno da Tours o in auto; dal centro si sale a piedi.",
        "quando": "Al mattino, prima di Fontevraud.",
        "tempo": "1 ora e mezza",
        "costo": "9,50 € intero (2026)",
        "orari": "10-18 da aprile a giugno e a settembre, 10-19 in luglio e agosto, 10-13 e 14-17:30 negli altri mesi; chiuso il 25 dicembre e dal 1° gennaio al 5 febbraio 2027.",
        "lat": 47.257,
        "lng": -0.0724,
        "url": "https://www.chateau-saumur.fr/"
      },
      {
        "nome": "Vouvray e le cantine nel tufo",
        "testo": "Tra Tours e Amboise la riva destra della Loira è scavata da secoli: la pietra estratta per costruire i castelli ha lasciato gallerie che oggi fanno da cantine per lo Chenin, secco, dolce o spumante. Molti produttori fanno assaggiare dentro la roccia.",
        "come": "In bici sulla Loira à Vélo tra Tours e Amboise o in auto. Dai piccoli produttori conviene telefonare prima.",
        "quando": "Nel pomeriggio, dopo il castello del mattino.",
        "tempo": "2 ore",
        "lat": 47.41278,
        "lng": 0.8
      },
      {
        "nome": "Vieux-Tours e Place Plumereau",
        "testo": "Il centro medievale di Tours, con le case a graticcio intorno a Place Plumereau, piena di tavolini la sera. A pochi minuti ci sono la cattedrale di Saint-Gatien e il lungofiume.",
        "come": "A piedi dalla stazione di Tours in circa 15 minuti, o in tram.",
        "quando": "La sera, per cena e un bicchiere.",
        "tempo": "2 ore",
        "costo": "gratuito",
        "lat": 47.39304,
        "lng": 0.68788
      }
    ],
    programmi: [
      {
        "titolo": "1 giorno",
        "tappe": [
          "Mattina: Chenonceau all'apertura, con il biglietto già comprato online",
          "Pranzo ad Amboise, nelle vie sotto il castello",
          "Pomeriggio: Clos Lucé e la tomba di Leonardo nella cappella del castello di Amboise",
          "Sera: cena ad Amboise o un giro in bici lungo l'argine"
        ]
      },
      {
        "titolo": "2 giorni",
        "tappe": [
          "Giorno 1: come il programma di un giorno, notte ad Amboise",
          "Giorno 2: Chambord al mattino con la terrazza e il parco, Cheverny nel pomeriggio, sera a Blois con lo spettacolo di luci (da aprile a settembre)"
        ]
      },
      {
        "titolo": "3 giorni",
        "tappe": [
          "Giorni 1 e 2: come sopra",
          "Giorno 3: Villandry al mattino per i giardini, Azay-le-Rideau nel pomeriggio, cena nel Vieux-Tours"
        ]
      },
      {
        "titolo": "5 giorni",
        "tappe": [
          "Giorni 1-3: come sopra",
          "Giorno 4: in bici da Amboise a Chaumont-sur-Loire lungo la Loira à Vélo (circa 22 km), festival dei giardini, rientro in treno",
          "Giorno 5: in auto verso ovest, castello di Saumur al mattino, Fontevraud e la fortezza di Chinon nel pomeriggio"
        ]
      }
    ],
    zone: [
      {
        "nome": "Tours",
        "perChi": "chi usa i treni",
        "testo": "Città grande, ben collegata, con alberghi e ristoranti."
      },
      {
        "nome": "Amboise",
        "perChi": "chi vuole un paese sulla Loira",
        "testo": "Piccolo centro con il castello e il Clos Lucé a piedi.",
        "fascia": "90-180 €"
      },
      {
        "nome": "Blois",
        "perChi": "chi vuole Chambord e Cheverny",
        "testo": "Base comoda per i castelli a est.",
        "fascia": "80-150 €"
      },
      {
        "nome": "Saumur e Chinon",
        "perChi": "chi vuole la parte occidentale e i vini",
        "testo": "Due cittadine sul fiume con il castello in alto e le cantine nel tufo. Base comoda per Fontevraud, ma lontana da Chambord e Chenonceau."
      }
    ],
    gite: [
      {
        "nome": "ZooParc de Beauval",
        "distanza": "circa 40 km da Amboise, 40 minuti in auto",
        "come": "In auto, verso Saint-Aignan sul fiume Cher.",
        "testo": "Uno degli zoo più visitati di Francia, con i panda giganti e una grande serra tropicale. Una giornata che funziona bene con i bambini dopo qualche castello."
      },
      {
        "nome": "Orléans",
        "distanza": "circa 65 km da Blois, un'ora in auto o in treno",
        "come": "Treni regionali frequenti da Blois, oppure in auto lungo la Loira.",
        "testo": "La città di Giovanna d'Arco, che la liberò dall'assedio inglese nel 1429: la cattedrale di Sainte-Croix, la casa-museo dedicata alla Pulzella e i quai sistemati lungo il fiume."
      },
      {
        "nome": "Bourges",
        "distanza": "circa 110 km da Blois, un'ora e mezza in auto",
        "come": "In auto verso sud-est, o in treno con cambio a Vierzon.",
        "testo": "La cattedrale di Saint-Étienne, gotica a cinque navate e patrimonio UNESCO, con le vetrate del Duecento. In centro c'è il palazzo di Jacques Cœur, il mercante più ricco della Francia del Quattrocento."
      }
    ],
    sapori: [
      {
        nome: "Rillettes di Tours",
        testo: "Maiale lessato e sminuzzato, spalmato sul pane."
      },
      {
        nome: "Vini della Loira",
        testo: "Vouvray, Chinon e Sancerre, in cantine e ristoranti."
      },
      {
        nome: "Tarte Tatin",
        testo: "Torta di mele rovesciata, nata a Lamotte-Beuvron."
      },
      {
        nome: "Formaggi di capra",
        testo: "Sainte-Maure e Valençay, tipici della zona."
      }
    ],
    attenzioni: [
      "Non fare più di un castello al mattino e uno al pomeriggio: dopo il terzo si finisce per non guardare.",
      "Molti castelli chiudono in inverno o a mezzogiorno: controllare gli orari.",
      "Il noleggio bici è comodo ma i dislivelli e i venti si sentono: valutare la distanza tra i castelli."
    ],
    faq: [
      {
        "domanda": "Quanti giorni servono per i castelli della Loira?",
        "risposta": "Con due giorni si vedono i quattro più famosi: Chenonceau, Amboise con il Clos Lucé, Chambord e Cheverny. Con cinque, a un castello al giorno più qualche minore, il viaggio diventa piacevole."
      },
      {
        "domanda": "Qual è la base migliore per visitare i castelli?",
        "risposta": "Amboise è la più centrale e ha il fascino di un paese sul fiume; Tours ha più alberghi e i treni migliori; Blois è comoda per Chambord e Cheverny. Chi vuole anche Fontevraud aggiunga una notte a Saumur o Chinon."
      },
      {
        "domanda": "Quali castelli vedere se si ha poco tempo?",
        "risposta": "Chenonceau e Chambord prima di tutto, poi il Clos Lucé ad Amboise. Tra maggio e settembre Villandry, per i giardini."
      },
      {
        "domanda": "Si possono visitare i castelli della Loira senza auto?",
        "risposta": "Sì, combinando treno e bicicletta: Blois, Amboise, Tours, Chinon e Saumur hanno la stazione, e la Loira à Vélo collega i castelli in piano. Chenonceau ha una stazione propria, Chambord e Cheverny sono più scomodi senza auto."
      },
      {
        "domanda": "Bisogna prenotare i biglietti?",
        "risposta": "Per Chenonceau conviene comprare il biglietto online, soprattutto d'estate, e prenotare l'audioguida se serve; anche Chambord e il Clos Lucé si comprano online. Cheverny vende i biglietti solo sul posto."
      },
      {
        "domanda": "Quanto costa entrare nei castelli?",
        "risposta": "Nel 2026 tra 12,50 € (Chinon) e 21 € (Chambord per i visitatori UE, Chaumont); Chenonceau costa 19 €, il Clos Lucé 20 €. Con cinque castelli si spendono 80-100 € a persona."
      }
    ],
    esperienzeSlugs: ['chambord', 'chenonceau', 'loira-in-bicicletta', 'cantina-troglodita-loira'],
    tripSlugs: ['castelli-loira'],
    imageAlt: 'Il castello di Amboise sopra le case della città, riflesso nelle acque della Loira',
    immagine: '/images/francia/castelli-loira.jpg',
  },
  {
    slug: 'bordeaux',
    paeseSlug: 'francia',
    ordine: 6,
    nome: 'Bordeaux e i suoi vigneti',
    tipologia: ['vino', 'città', 'costa'],
    giorniConsigliati: '6-8 giorni',
    visitataPersonalmente: true,
    introduzione:
      'La città è un insieme urbanistico del Settecento che l\'UNESCO ha iscritto come «Porto della Luna», e per anni è stata la più vasta area urbana iscritta al mondo. Intorno c\'è il vigneto a denominazione più esteso di Francia, oltre centomila ettari, ordinato in una gerarchia di classificazioni che risale al 1855 e che ancora oggi è il riferimento del mercato mondiale del vino.',
    percheAndarci:
      'È l\'unico posto al mondo dove si vede dal vivo come un vino sia diventato un bene finanziario: la classificazione del 1855, i castelli-azienda, i mercati a termine, i prezzi. E a un\'ora dai vigneti c\'è il Bacino di Arcachon, con la duna di sabbia più alta d\'Europa.',
    cosaVedere: [
      '**Place de la Bourse** con davanti il **Miroir d\'eau**, una lastra d\'acqua di pochi millimetri che riflette la facciata settecentesca e a intervalli si trasforma in nebbia',
      'Il centro settecentesco: la **Grosse Cloche**, la cattedrale di Saint-André con la **Tour Pey-Berland**, da salire per il panorama, la basilica di Saint-Michel e **rue Sainte-Catherine**, una delle vie pedonali più lunghe d\'Europa',
      'Il quartiere degli **Chartrons**, dove stavano i commercianti di vino, con i magazzini riconvertiti',
      'La **Cité du Vin**, il museo del vino affacciato sulla Garonna',
      '**Saint-Émilion**, patrimonio UNESCO dal 1999 come **primo paesaggio vitivinicolo iscritto al mondo**, con la **chiesa monolitica scavata nella roccia**, la più grande d\'Europa nel suo genere, e le catacombe sotto il paese',
      'Il **Médoc** con i castelli-azienda in fila lungo la strada dei vini, e a sud i **Graves e il Sauternes**',
      'La **Dune du Pilat**, la duna di sabbia più alta d\'Europa, che avanza di qualche metro all\'anno verso l\'interno inghiottendo la pineta',
      'Il **Bacino di Arcachon** con le ostriche, il Cap Ferret e le capanne su palafitte dell\'Île aux Oiseaux',
    ],
    cosaFare: [
      'Una **degustazione a Saint-Émilion** con la visita della chiesa monolitica (c\'è una scheda esperienza dedicata)',
      'Visitare un **château del Médoc su appuntamento**, sapendo che i grandi nomi si prenotano con settimane di anticipo',
      'Capire il **Sauternes**: la muffa nobile, le nebbie del mattino e la vendemmia a passaggi successivi (c\'è una scheda esperienza dedicata)',
      'Salire sulla **Dune du Pilat** al tramonto e mangiare **ostriche di Arcachon** nelle cabanes dei produttori',
      'Percorrere in bici un pezzo delle piste ciclabili delle Landes, tra le più estese di Francia',
    ],
    doveDormire:
      'La base giusta è **Bordeaux città**: bella, viva, con un tram che funziona, e da lì tutte le zone si raggiungono in meno di un\'ora. **Saint-Émilion** è bellissima e cara, e la sera il paese si svuota del tutto. **Arcachon o il Cap Ferret** per il mare, con prezzi molto alti in luglio e agosto.',
    doveMangiare:
      'La cucina bordolese gira intorno alla carne e al vino: l\'**entrecôte à la bordelaise** con la salsa al vino rosso e midollo, il **manzo di Bazas**, la **lamproie** (una specialità di fiume che divide), le **ostriche di Arcachon**, servite per tradizione con piccole salsicce calde, e il **canelé**, il dolce di pasta densa con la crosta caramellata nato qui. Anche a Bordeaux il **menù di mezzogiorno** costa una frazione di quello della sera.',
    comeArrivare:
      "Alta velocità da Parigi Montparnasse a Bordeaux Saint-Jean in circa due ore. Dall'aeroporto di **Bordeaux-Mérignac** il tram A arriva in centro in circa 35-40 minuti, con una corsa ogni 10 minuti circa e un normale biglietto TBM (circa 2 €, alle macchinette di fermata o sull'app, da convalidare a bordo); la navetta 30'Direct va alla stazione Saint-Jean passando per il centro in circa 30 minuti (9 € online, 10 € a bordo); taxi e Uber circa 40-60 € secondo l'orario. Il biglietto della navetta non vale sul tram, e viceversa. Per i vigneti **serve l'auto**, con un'avvertenza seria, qui sotto; chi entra in città in auto deve avere la vignetta Crit'Air.",
    comeSpostarsi:
      'In città, tram e bici. Per i vigneti serve l\'auto, ed ecco il problema di ogni viaggio del vino: **in Francia i controlli sull\'alcol alla guida sono frequenti e il limite è basso**, per i neopatentati più basso che in Italia, con sanzioni pesanti. Le soluzioni sono tre: **un guidatore designato che non assaggia**, le **escursioni accompagnate in giornata** che partono da Bordeaux, oppure **sputare durante le degustazioni**. È la prassi normale e nessuno si offende: nelle cantine serie la sputacchiera c\'è sempre, e ci si aspetta che la si usi.',
    periodoMigliore:
      '**da maggio a ottobre**, e il periodo migliore è **settembre-ottobre**, per la vendemmia. Da metà settembre le cantine sono in piena attività e alcune riducono le visite perché stanno lavorando: **conviene chiedere prima**. Luglio e agosto sono caldi e la costa è piena. L\'inverno è tranquillo, e molte proprietà sospendono le visite.',
    costi:
      "La città è nella media francese; le degustazioni vanno dal gratuito al molto caro secondo il livello della proprietà. La vera differenza è tra le **cantine che ricevono senza appuntamento** nelle denominazioni minori, dove si spende poco, e i **grand cru classé**, dove la visita è un prodotto a sé, con prezzi da circa 20-30 € in su e prenotazione obbligatoria. Cité du Vin 23 €, Tour Pey-Berland 9 €, chiesa monolitica di Saint-Émilion circa 15 €. Budget indicativo al giorno a persona, con la doppia divisa in due: basso 70-90 €, medio 120-170 €, alto oltre 250 €.",
    erroriDaEvitare: [
      '**Presentarsi ai grandi château senza appuntamento.** I nomi noti si prenotano con settimane di anticipo, e molti non ricevono il pubblico',
      'Guidare dopo aver assaggiato. Sputare è la norma; chi non vuole farlo prenoti un\'escursione accompagnata',
      'Fare solo i grandi nomi: le denominazioni satellite intorno a Saint-Émilion e le zone meno classificate offrono visite più personali e costano una frazione',
      'Andare a Saint-Émilion solo per la degustazione: **la chiesa monolitica e le catacombe si visitano solo con una visita accompagnata prenotata all\'ufficio del turismo**, e sono il motivo per cui il paese è patrimonio UNESCO',
      'Sottovalutare la Dune du Pilat: si sale su sabbia ripida, e d\'estate la sabbia scotta',
      'Fare il bagno nell\'oceano senza informarsi: **sulla costa atlantica le correnti di risacca sono pericolose**, e le spiagge sorvegliate hanno un perimetro segnalato da rispettare',
    ],
    confronti: [
      {
        titolo: 'Riva sinistra o riva destra: quale Bordeaux',
        introduzione:
          'La Garonna e la Dordogna dividono il vigneto bordolese in due mondi, con suoli, vitigni e paesaggi diversi, e modi diversi di ricevere chi visita. Chi ha pochi giorni deve sceglierne uno.',
        opzioni: [
          {
            nome: 'Riva sinistra: il Médoc',
            sintesi: 'Suoli di ghiaia, Cabernet Sauvignon dominante, i castelli-azienda della classificazione del 1855 in fila lungo una sola strada.',
            costo: 'da alto ad altissimo per le visite ai cru classificati',
            durata: '1-2 giorni',
            pro: [
              'È la storia del vino come sistema economico: la **classificazione del 1855**, stilata per l\'Esposizione Universale in base ai prezzi di mercato, è ancora oggi quasi immutata',
              'I castelli sono architetture di rappresentanza, e vederli in fila lungo la strada è uno spettacolo a sé',
              'Le cantine sono organizzate per ricevere: visite strutturate, spesso in più lingue',
            ],
            contro: [
              'Il paesaggio è piatto e ripetitivo: chi si aspetta colline resta deluso',
              'Le visite ai grandi nomi costano care e vanno prenotate con largo anticipo',
              'Nei paesi c\'è poca vita: si visita e si torna a Bordeaux',
            ],
            perChi: 'Chi è interessato al vino come sistema, ai grandi rossi da invecchiamento e alla storia delle classificazioni.',
          },
          {
            nome: 'Riva destra: Saint-Émilion e Pomerol',
            sintesi: 'Argilla e calcare, Merlot dominante, colline vere, e un borgo medievale patrimonio UNESCO costruito sopra una rete di gallerie.',
            costo: 'medio-alto, con molte piccole proprietà accessibili',
            durata: '1-2 giorni',
            pro: [
              '**Saint-Émilion è un paese bellissimo**, e la visita va oltre il vino: la chiesa monolitica scavata nella roccia non ha uguali in Europa per dimensioni',
              'Il paesaggio è collinare e molto più fotogenico del Médoc',
              'Centinaia di piccole proprietà ricevono, spesso con visite più personali e meno care',
              'Pomerol, minuscola, produce su pochi ettari alcuni dei vini più cari al mondo, e la si attraversa in auto',
            ],
            contro: [
              'In alta stagione Saint-Émilion è molto affollata nelle ore centrali',
              'In paese i parcheggi sono pochi e a pagamento',
            ],
            perChi: 'Chi ha un solo giorno, chi vuole unire il vino alla visita di un luogo, chi preferisce i rossi più morbidi. È la scelta che consiglio per la prima volta.',
          },
          {
            nome: 'Graves e Sauternes',
            sintesi: 'A sud della città: i rossi e i bianchi secchi dei Graves e, più giù, il Sauternes con i vini dolci da muffa nobile.',
            costo: 'medio, con alcune eccezioni molto alte',
            durata: 'una giornata',
            pro: [
              'Il **Sauternes** ha la storia enologica più affascinante della regione: **le nebbie del mattino, nate dove un affluente freddo incontra un fiume più caldo, creano le condizioni per la Botrytis cinerea**, la muffa nobile, che concentra gli zuccheri negli acini. La vendemmia si fa **a mano e a passaggi successivi**, acino per acino, raccogliendo solo quelli al punto giusto',
              'Le rese sono bassissime: si dice che da una vite esca un bicchiere',
              'Molto meno visitato del Médoc e di Saint-Émilion',
              'Nei Graves, alle porte della città, c\'è l\'unico château classificato nel 1855 fuori dal Médoc',
            ],
            contro: [
              'Il vino dolce ha un pubblico più ristretto, e chi non lo ama trova poco altro',
              'Le proprietà sono sparse e serve l\'auto',
            ],
            perChi: 'Chi ha almeno tre giorni per i vigneti, chi si interessa alla viticoltura più che alle etichette.',
          },
          {
            nome: 'Bordeaux città e il Bacino di Arcachon',
            sintesi: 'La versione senza vigneti: la città settecentesca, la Cité du Vin, e un\'ora di treno fino all\'oceano, alle ostriche e alla duna.',
            costo: 'medio',
            durata: '2-3 giorni',
            pro: [
              'Bordeaux si gira a piedi e in tram, è una delle città più belle di Francia e non serve l\'auto',
              'La **Cité du Vin** spiega il vino di tutto il mondo, non solo quello locale, e risolve il problema di chi non guida',
              'La **Dune du Pilat** e il Bacino di Arcachon si raggiungono in treno e sono tutta un\'altra giornata',
              'Le **ostriche nelle cabanes dei produttori**, seduti sul pontile, costano poco e sono il pasto migliore della zona',
            ],
            contro: [
              'Non è un viaggio del vino: si vede il prodotto, non il territorio',
            ],
            perChi: 'Chi non guida, chi viaggia con qualcuno che non beve, chi ha un fine settimana.',
          },
        ],
        raccomandazione:
          'In una settimana: **due notti a Bordeaux città**, **una giornata a Saint-Émilion** con la chiesa monolitica prenotata, **una nel Médoc** con due château su appuntamento, **una nel Sauternes** e **due giorni sul Bacino di Arcachon** per chiudere con l\'oceano. Chi ha tre giorni faccia la città e Saint-Émilion, e lasci perdere il resto.',
      },
    ],
    miaEsperienza:
      'Bordeaux tiene insieme due cose che di solito non vanno d\'accordo: la città si gira a piedi, il territorio senza auto non si vede. La prima sorpresa è proprio la città. Ha fama di posto serio e noioso, e invece è uno degli insiemi urbani più belli di Francia: chilometri di facciate settecentesche della stessa pietra chiara, tenute pulite, e una vita studentesca che le impedisce di diventare un museo. La seconda è quanto poco il vigneto somigli all\'immagine che se ne ha. Nel Médoc non ci sono colline: è una pianura di ghiaia con i castelli in fila lungo una strada, e il fascino sta nel capire cosa fa quella ghiaia. Drena, scalda, e fa sì che una vite a duecento metri di distanza dia un vino che vale dieci volte l\'altro. La terza cosa, quella che mi è rimasta, è il Sauternes. Siamo arrivati in una proprietà a settembre e ci hanno mostrato i grappoli: orribili, acini raggrinziti e coperti di muffa grigia, che qualunque agricoltore normale butterebbe. Invece è proprio quello che aspettavano tutto l\'anno, e la squadra ripassa nello stesso filare cinque o sei volte, in settimane diverse, per raccogliere solo gli acini arrivati al punto. È una delle cose più controintuitive dell\'agricoltura europea, e per crederci bisogna vederla sul posto.',
    luoghi: [
      {
        "nome": "Place de la Bourse e Miroir d'eau",
        "testo": "La piazza settecentesca sulla Garonna e, davanti, il Miroir d'eau: lastre di granito coperte da 2 centimetri d'acqua che riflettono la facciata e ogni tanto si trasformano in nebbia. Funziona da aprile a ottobre.",
        "come": "A piedi dal centro o con il tram fino alla fermata Place de la Bourse.",
        "quando": "Sera o notte, quando la facciata è illuminata.",
        "tempo": "45 minuti",
        "consiglio": "Per le foto, camminare sul bordo dell'acqua nei momenti in cui è piena.",
        "costo": "gratuito",
        "orari": "Il Miroir d'eau funziona dalla primavera all'autunno ed è spento in inverno.",
        "lat": 44.84146,
        "lng": -0.57005
      },
      {
        "nome": "Centro storico e Tour Pey-Berland",
        "testo": "Facciate settecentesche in pietra chiara, la cattedrale di Saint-André e la torre staccata Pey-Berland, da salire per il panorama.",
        "come": "A piedi dal tram, con la Grosse Cloche e le rue Sainte-Catherine.",
        "quando": "Mattina.",
        "tempo": "mezza giornata",
        "consiglio": "La rue Sainte-Catherine è piena di negozi; i vicoli laterali hanno più carattere.",
        "costo": "Tour Pey-Berland 9 €, gratis per i giovani UE sotto i 26 anni (2026)",
        "orari": "Torre aperta tutti i giorni: 10-18 dal 25 maggio al 27 settembre 2026, 10-12:30 e 14-17:30 da fine settembre a fine maggio.",
        "lat": 44.83762,
        "lng": -0.57656,
        "url": "https://www.pey-berland.fr/"
      },
      {
        "nome": "La Cité du Vin",
        "testo": "Museo del vino sulla Garonna in un edificio a forma di bicchiere. Il percorso spiega le regioni del mondo e termina con un bicchiere al belvedere al piano alto.",
        "come": "Tram B fino a Cité du Vin.",
        "quando": "Pomeriggio.",
        "tempo": "2-3 ore",
        "consiglio": "Il bicchiere finale si beve nel belvedere al piano alto con vista sul fiume.",
        "costo": "23 € intero, con un bicchiere al Belvédère (2026)",
        "orari": "Tutti i giorni dalle 10: d'inverno fino alle 18 (il sabato fino alle 19), da aprile a ottobre fino alle 19. Chiusa il 25 dicembre e dal 25 al 31 gennaio 2027.",
        "lat": 44.8623,
        "lng": -0.55032,
        "url": "https://www.laciteduvin.com/"
      },
      {
        "nome": "Saint-Émilion",
        "testo": "Un borgo medievale tra i vigneti, patrimonio UNESCO dal 1999 come paesaggio vitivinicolo. La chiesa monolitica è scavata nella roccia.",
        "come": "Treno diretto da Bordeaux Saint-Jean. La chiesa monolitica si visita con guida: informazioni all'ufficio del turismo.",
        "quando": "Mattina o tardo pomeriggio.",
        "tempo": "mezza giornata",
        "consiglio": "Camminare tra le vigne appena fuori dal borgo.",
        "costo": "Visita guidata della chiesa monolitica circa 15 €; salita al campanile 2 €, biglietto a parte all'ufficio del turismo.",
        "lat": 44.8933,
        "lng": -0.1564,
        "url": "https://www.saint-emilion-tourisme.com/"
      },
      {
        "nome": "Médoc e i castelli",
        "testo": "La strada dei vini a nord, con castelli aziendali in fila (Margaux, Pauillac, Saint-Julien).",
        "come": "In auto da Bordeaux verso nord. Le degustazioni si prenotano.",
        "quando": "Primavera e autunno, vendemmia a settembre-ottobre.",
        "tempo": "giornata intera",
        "consiglio": "Serve un autista che non beva, o un tour organizzato.",
        "costo": "Visite nei cru classés da circa 20-30 € in su, solo su prenotazione.",
        "lat": 45.19994,
        "lng": -0.74879
      },
      {
        "nome": "Quartiere degli Chartrons",
        "testo": "Il quartiere dei négociants di vino, lungo il fiume a nord del centro: magazzini in pietra, la rue Notre-Dame piena di antiquari e caffè, e la domenica mattina il mercato sul quai.",
        "come": "Tram B dal centro, oppure a piedi lungo i quai da Place de la Bourse in circa 20 minuti.",
        "quando": "Domenica mattina per il mercato sul lungofiume.",
        "tempo": "2 ore",
        "costo": "gratuito",
        "lat": 44.85782,
        "lng": -0.56682
      },
      {
        "nome": "Bassins des Lumières",
        "testo": "Nella base sottomarina costruita dai tedeschi durante la Seconda guerra mondiale, quattro vasche enormi piene d'acqua fanno da schermo a mostre d'arte immersive, proiettate su pareti di cemento alte come palazzi.",
        "come": "Tram B verso nord fino ai Bassins à flot, poi pochi minuti a piedi; si abbina bene alla Cité du Vin.",
        "quando": "Nei giorni di pioggia, o a fine pomeriggio.",
        "tempo": "1 ora-1 ora e mezza",
        "orari": "Di solito 10-18, il sabato fino alle 20; il calendario cambia di settimana in settimana.",
        "lat": 44.8708,
        "lng": -0.56175,
        "url": "https://www.bassins-lumieres.com/"
      },
      {
        "nome": "Musée d'Aquitaine",
        "testo": "Il museo di storia della città e della regione, dalla preistoria a oggi. Una sezione racconta il ruolo del porto di Bordeaux nella tratta degli schiavi e nel commercio atlantico del Settecento, la base della ricchezza che si vede nelle facciate.",
        "come": "A piedi dal centro, sul cours Pasteur, a pochi minuti dalla Grosse Cloche.",
        "quando": "Al mattino, o in un giorno di pioggia.",
        "tempo": "2 ore",
        "orari": "11-18; chiuso il lunedì e nei giorni festivi.",
        "lat": 44.83558,
        "lng": -0.57509,
        "url": "https://www.musee-aquitaine-bordeaux.fr/"
      },
      {
        "nome": "Basilica di Saint-Michel",
        "testo": "Basilica gotica nel quartiere popolare di Saint-Michel, con il campanile staccato di 114 metri, la flèche, il più alto del sud della Francia. Intorno alla piazza ci sono il mercatino delle pulci e bar frequentati dagli abitanti.",
        "come": "A piedi dal centro, circa 15 minuti da Place de la Bourse lungo il fiume.",
        "quando": "Al mattino, prima del mercato dei Capucins.",
        "tempo": "45 minuti",
        "costo": "ingresso libero alla basilica",
        "lat": 44.83439,
        "lng": -0.56505
      },
      {
        "nome": "Marché des Capucins",
        "testo": "Il mercato coperto della città: banchi di pesce, formaggi, verdure e bancone delle ostriche, dove si mangiano con un bicchiere di bianco già a metà mattina.",
        "come": "A piedi da Saint-Michel in 5 minuti.",
        "quando": "Sabato e domenica mattina, quando c'è più vita.",
        "tempo": "1 ora",
        "orari": "Da martedì a venerdì 6-14, sabato e domenica 5:30-14:30; chiuso il lunedì.",
        "lat": 44.83044,
        "lng": -0.56779,
        "url": "https://www.marchedescapucins.com/"
      },
      {
        "nome": "Grosse Cloche",
        "testo": "Il campanile del Quattrocento costruito su una delle porte medievali della città, con due torri a punta e sotto una campana di quasi otto tonnellate. È uno dei simboli di Bordeaux e compare nello stemma.",
        "come": "A piedi, all'inizio di rue Saint-James, tra Pey-Berland e Saint-Michel.",
        "tempo": "15 minuti",
        "costo": "gratuito dall'esterno",
        "lat": 44.8353,
        "lng": -0.57139
      },
      {
        "nome": "Dune du Pilat",
        "testo": "La duna di sabbia più alta d'Europa, oltre cento metri, tra l'oceano e la pineta delle Landes. Dalla cima si vedono il Banc d'Arguin, l'ingresso del Bacino di Arcachon e il Cap Ferret.",
        "come": "Treno Bordeaux-Arcachon in circa 50 minuti, poi bus Baïa linea 3 dalla stazione in circa 25 minuti (niente corse la domenica e i festivi da novembre ad aprile); in auto circa un'ora.",
        "quando": "Al tramonto; d'estate evitare le ore centrali, quando la sabbia scotta.",
        "tempo": "2 ore",
        "costo": "Accesso libero; parcheggio 7 € per 4 ore in alta stagione, 5 € in bassa (2026).",
        "lat": 44.58986,
        "lng": -1.21361,
        "url": "https://www.ladunedupilat.com/",
        "consiglio": "Controllare l'orario dell'ultimo treno per Bordeaux prima di sedersi a cena ad Arcachon."
      }
    ],
    programmi: [
      {
        "titolo": "1 giorno",
        "tappe": [
          "Mattina: Marché des Capucins e basilica di Saint-Michel",
          "Tarda mattinata: Grosse Cloche, cattedrale e salita sulla Tour Pey-Berland",
          "Pomeriggio: Place de la Bourse, poi a piedi lungo i quai fino agli Chartrons",
          "Tardo pomeriggio: Cité du Vin con il bicchiere al Belvédère",
          "Sera: il Miroir d'eau con la facciata illuminata"
        ]
      },
      {
        "titolo": "2 giorni",
        "tappe": [
          "Giorno 1: come il programma di un giorno",
          "Giorno 2: treno per Saint-Émilion (circa 35 minuti), visita guidata della chiesa monolitica, degustazione su appuntamento, passeggiata tra le vigne e rientro in serata"
        ]
      },
      {
        "titolo": "3 giorni",
        "tappe": [
          "Giorni 1 e 2: come sopra",
          "Giorno 3: treno per Arcachon, ostriche nelle cabanes dei produttori, Dune du Pilat al tramonto con il bus 3"
        ]
      },
      {
        "titolo": "5 giorni",
        "tappe": [
          "Giorni 1-3: come sopra",
          "Giorno 4: in auto nel Médoc, due château su appuntamento tra Margaux e Pauillac, pranzo a Pauillac sul lungofiume",
          "Giorno 5: Sauternes al mattino con visita e degustazione, pomeriggio al Musée d'Aquitaine o ai Bassins des Lumières"
        ]
      }
    ],
    zone: [
      {
        "nome": "Centro storico",
        "perChi": "chi vuole tutto a piedi",
        "testo": "Alloggi vicino al tram, vivace anche la sera.",
        "fascia": "90-170 €"
      },
      {
        "nome": "Chartrons",
        "perChi": "chi cerca un quartiere meno turistico",
        "testo": "Ex magazzini del vino, con bistrot e antiquari.",
        "fascia": "80-160 €"
      },
      {
        "nome": "Saint-Émilion",
        "perChi": "chi vuole dormire tra le vigne",
        "testo": "Pochi alloggi, belle camere ma più cari."
      },
      {
        "nome": "Saint-Michel e Capucins",
        "perChi": "chi cerca prezzi più bassi in città",
        "testo": "Quartiere popolare e vivace intorno alla basilica e al mercato, a piedi dal centro. Di sera alcune strade sono meno curate delle vie settecentesche."
      }
    ],
    gite: [
      {
        "nome": "Bacino di Arcachon e Cap Ferret",
        "distanza": "circa 65 km, 50 minuti in treno",
        "come": "Treno da Bordeaux Saint-Jean ad Arcachon; per il Cap Ferret battello dal molo di Arcachon.",
        "testo": "La laguna delle ostriche: villaggi di pescatori con le cabanes sui pontili, la Ville d'Hiver di Arcachon con le ville ottocentesche e, di fronte, la penisola del Cap Ferret tra laguna e oceano."
      },
      {
        "nome": "Sauternes",
        "distanza": "circa 50 km, 45 minuti-un'ora in auto",
        "come": "In auto verso sud; le proprietà ricevono su prenotazione, con visite e degustazioni da circa 15 €.",
        "testo": "La patria del vino dolce da muffa nobile: le nebbie del mattino del Ciron, la vendemmia a mano a passaggi successivi e châteaux in mezzo a vigne basse."
      },
      {
        "nome": "Blaye",
        "distanza": "circa 50 km, un'ora in auto",
        "come": "In auto sulla riva destra della Gironda; d'estate c'è anche il traghetto da Lamarque, nel Médoc.",
        "testo": "La cittadella costruita da Vauban per difendere l'estuario, patrimonio UNESCO dal 2008, con le mura sulla Gironda e i vigneti delle Côtes de Bourg intorno."
      }
    ],
    sapori: [
      {
        nome: "Vino di Bordeaux",
        testo: "Rossi di Médoc e Saint-Émilion; bianchi dolci del Sauternes."
      },
      {
        nome: "Canelés",
        testo: "Piccoli dolci al rum e vaniglia con crosta caramellata."
      },
      {
        nome: "Entrecôte alla bordolese",
        testo: "Controfiletto con salsa al vino rosso e midollo."
      },
      {
        nome: "Ostriche di Arcachon",
        testo: "Piccole, mangiate con limone e pane al burro."
      }
    ],
    attenzioni: [
      "Le degustazioni nei castelli del Médoc vanno prenotate: molti non ricevono senza appuntamento.",
      "Il Miroir d'eau si ferma in inverno o durante la manutenzione: verificare.",
      "Parcheggi in centro cari e stretti: usare il tram e i parcheggi di interscambio."
    ],
    faq: [
      {
        "domanda": "Quanti giorni servono a Bordeaux?",
        "risposta": "Un giorno pieno basta per la città e la Cité du Vin, due per aggiungere Saint-Émilion. Con cinque giorni si vedono anche il Bacino di Arcachon, il Médoc e il Sauternes."
      },
      {
        "domanda": "Si possono visitare i vigneti di Bordeaux senza auto?",
        "risposta": "In parte sì: Saint-Émilion ha un treno diretto da Bordeaux in circa 35 minuti, e da Bordeaux partono escursioni accompagnate nel Médoc e nel Sauternes. Per girare le proprietà da soli serve l'auto, e un guidatore che non beve."
      },
      {
        "domanda": "Bisogna prenotare le visite nelle cantine?",
        "risposta": "Sì per i grand cru classé e i château più noti, spesso con settimane di anticipo e soprattutto in settembre-ottobre. Molte piccole proprietà nelle denominazioni satellite ricevono anche senza appuntamento."
      },
      {
        "domanda": "Come si va dall'aeroporto al centro di Bordeaux?",
        "risposta": "Con il tram A in circa 35-40 minuti e un normale biglietto da circa 2 €, oppure con la navetta 30'Direct fino alla stazione Saint-Jean (9 € online). Il taxi costa circa 40-60 €."
      },
      {
        "domanda": "Come si arriva alla Dune du Pilat con i mezzi?",
        "risposta": "Treno da Bordeaux ad Arcachon in circa 50 minuti, poi bus Baïa linea 3 fino alla duna in circa 25 minuti. Da novembre ad aprile il bus non passa la domenica e nei festivi."
      },
      {
        "domanda": "Quanto costa la Cité du Vin e quanto tempo serve?",
        "risposta": "Il biglietto intero costa 23 € e comprende un bicchiere al Belvédère, all'ultimo piano. Servono 2-3 ore; conviene comprare online."
      }
    ],
    esperienzeSlugs: ['saint-emilion', 'sauternes-muffa-nobile', 'dune-du-pilat', 'ostriche-arcachon'],
    tripSlugs: ['bordeaux-e-vigneti'],
    imageAlt: 'La Place de la Bourse di Bordeaux illuminata di notte e riflessa nel Miroir d\'eau',
    immagine: '/images/francia/bordeaux.jpg',
  },
  {
    slug: 'vigneti-di-francia',
    paeseSlug: 'francia',
    ordine: 7,
    nome: 'Le rotte dei vini',
    tipologia: ['vino', 'paesaggi', 'gastronomia'],
    giorniConsigliati: '4-5 giorni per regione, 12-14 per una rotta lunga',
    visitataPersonalmente: true,
    introduzione:
      'La Francia ha inventato il **terroir**, l\'idea che un vino debba dire da quale pezzo di terra viene e che quel pezzo possa essere grande due ettari, e su quell\'idea ha costruito un sistema di denominazioni che il resto del mondo ha copiato. Qui le regioni sono messe a confronto per aiutare a sceglierne una: Champagne, Borgogna, Alsazia e Rodano hanno paesaggi, prezzi, accessibilità e modi di ricevere completamente diversi.',
    percheAndarci:
      'In Borgogna un muro a secco separa due parcelle i cui vini costano uno dieci volte l\'altro, e solo andando a vedere quel muro si crede al terroir. In Champagne si scende in gallerie scavate dai Romani per estrarre il gesso e riusate duemila anni dopo per far maturare il vino.',
    cosaVedere: [
      '**Champagne**: Reims con la cattedrale delle incoronazioni e le vetrate di Chagall, l\'**Avenue de Champagne** a Épernay con chilometri di gallerie sotto la strada, le **crayères** (cave di gesso di epoca gallo-romana usate come cantine) e le colline patrimonio UNESCO dal 2015',
      '**Borgogna**: la Côte de Nuits e la Côte de Beaune, con i **climats** iscritti all\'UNESCO nel 2015, oltre milleduecento parcelle delimitate e con un nome, alcune grandi pochi ettari; l\'**Hôtel-Dieu di Beaune** con il tetto di tegole policrome e l\'asta dei vini di novembre; il **Clos de Vougeot**',
      '**Alsazia**: la Route des Vins, circa centosettanta chilometri tra i Vosgi e la pianura, con **Colmar**, **Riquewihr**, **Eguisheim** e **Kaysersberg**, e a Colmar il **Museo Unterlinden** con il polittico di Issenheim',
      '**Valle del Rodano**: a nord i pendii terrazzati di **Côte-Rôtie** e **Hermitage**, tra i più ripidi d\'Europa; a sud **Châteauneuf-du-Pape** con i suoi **galets roulés**, i ciottoli tondi che di giorno accumulano calore e di notte lo restituiscono',
      '**Il Giura**, minuscolo e fuori da ogni circuito, con il **vin jaune** che matura sei anni e tre mesi in botte sotto un velo di lieviti, senza rabbocco',
    ],
    cosaFare: [
      'Scendere in una **cantina di Champagne** scavata nel gesso e vedere il rémuage (c\'è una scheda esperienza dedicata)',
      'Percorrere la **Route des Vins d\'Alsace** fermandosi nei villaggi (c\'è una scheda esperienza dedicata)',
      'Camminare a piedi tra i muri a secco dei **climats della Côte de Nuits**: è gratis e vale quanto una degustazione',
      'Vedere le **terrazze della Côte-Rôtie**, dove si vendemmia su pendenze che richiedono i verricelli',
      'Andare in **vendemmia**, tra fine agosto e ottobre, quando le cantine sono al lavoro e si vede cosa succede',
    ],
    doveDormire:
      'Ogni regione ha la sua logica. In **Champagne**, Reims o Épernay; in **Borgogna** la base perfetta è **Beaune**, al centro della Côte; in **Alsazia**, Colmar o uno dei villaggi della Route des Vins; nel **Rodano**, Avignone o Valence secondo il versante. Ovunque ci sono le **chambres d\'hôtes nelle proprietà vinicole**, che costano meno degli alberghi e spesso includono una degustazione.',
    doveMangiare:
      'Ogni regione ha una cucina costruita intorno ai suoi vini. In **Borgogna**: boeuf bourguignon, oeufs en meurette, jambon persillé, escargots, e i formaggi Époisses e Cîteaux. In **Alsazia**: choucroute, baeckeoffe, **tarte flambée** (una sfoglia sottilissima con panna acida, cipolla e lardo, cotta nel forno a legna), kougelhopf, bretzel. In **Champagne**: il jambon de Reims e i biscotti rosa da inzuppare nel vino. Nel **Rodano**: la cucina lionese a nord (quenelle, andouillette, bouchons) e quella provenzale a sud.',
    comeArrivare:
      'Reims è a quarantacinque minuti da Parigi in alta velocità, ed è la rotta del vino più facile da raggiungere senza auto. Digione e Beaune sono a un\'ora e mezza-due ore, Strasburgo e Colmar a due ore. Per il Rodano si arriva a Lione, Valence o Avignone. **Per girare tra le cantine serve comunque l\'auto**, tranne in Champagne e in Alsazia, dove ci sono alternative.',
    comeSpostarsi:
      '**Auto, con un guidatore che non assaggia**, oppure **escursioni accompagnate in giornata**, che in tutte queste regioni esistono e risolvono il problema. Due alternative che funzionano: in **Alsazia** la Route des Vins si fa benissimo **in bicicletta**, perché i villaggi distano pochi chilometri e c\'è una rete ciclabile; in **Borgogna** una ciclabile lungo la Côte collega i paesi del vigneto. **Sputare durante le degustazioni è la norma professionale, e nessuno si offende.**',
    periodoMigliore:
      '**settembre e ottobre**, per la vendemmia e i colori. Da sapere: **durante la vendemmia molte proprietà sospendono o riducono le visite** perché stanno lavorando, quindi conviene chiedere prima. **Maggio e giugno** sono ottimi per il paesaggio e più facili per le prenotazioni. L\'**Alsazia a dicembre** è un caso a sé: i mercatini di Natale (quello di Strasburgo è il più antico di Francia) riempiono i villaggi e fanno salire i prezzi.',
    costi: "Molto variabili. In Champagne e in Borgogna le visite alle grandi maison e ai domaine più noti sono care e vanno prenotate: da Moët & Chandon la visita base (Impériale) costa circa 48 €, la Signature 65 €. Nelle denominazioni minori e dai piccoli produttori si spende poco o niente, e in Alsazia la degustazione spesso si paga con l'acquisto di qualche bottiglia. **La Borgogna è la regione più difficile e più cara di tutte**: molti domaine non ricevono il pubblico, e quelli che lo fanno vogliono essere contattati prima. Budget indicativo al giorno a persona, in doppia e senza auto: basso 80-110 € (Alsazia, Giura), medio 150-220 €, alto oltre 350 € con visite nelle grandi maison e cene stellate.",
    erroriDaEvitare: [
      '**Presentarsi senza appuntamento.** In Francia le cantine non sono negozi: la visita si concorda, e in Borgogna spesso non la si ottiene',
      'Andare in vendemmia senza chiedere prima: è il periodo più bello, ed è quello in cui molti produttori non ricevono',
      'Guidare dopo le degustazioni. Sputare è la prassi; in alternativa, guidatore designato o escursione accompagnata',
      'Trattare la Borgogna come Bordeaux: qui le proprietà sono minuscole, spesso a conduzione familiare, e la scala è tutta un\'altra',
      'Comprare in cantina pensando di risparmiare: sui grandi nomi il prezzo in cantina non è quasi mai più basso',
      'Ignorare le denominazioni minori, dove si beve meglio in rapporto al prezzo e si viene accolti meglio',
    ],
    confronti: [
      {
        titolo: 'Quale regione vinicola francese scegliere',
        introduzione:
          'Sono viaggi diversi. Cambiano il paesaggio, l\'accessibilità delle cantine, il costo, la difficoltà di prenotare e perfino la lingua che si sente nei paesi. Per chi deve sceglierne una, ecco come si dividono.',
        opzioni: [
          {
            nome: 'Champagne',
            sintesi: 'Colline UNESCO a quarantacinque minuti da Parigi, con chilometri di gallerie scavate nel gesso sotto le città e le grandi maison organizzate per ricevere.',
            costo: 'medio-alto per le visite alle grandi maison, basso dai piccoli vignaioli',
            durata: '2-3 giorni',
            pro: [
              'La più facile di tutte da raggiungere e da organizzare: si fa anche in giornata da Parigi',
              'Le **crayères**, cave di gesso gallo-romane profonde decine di metri e riusate come cantine, valgono la visita anche a prescindere dal vino',
              'Il processo è affascinante da vedere: seconda fermentazione in bottiglia, rémuage, sboccatura',
              'Le maison sono attrezzate per il pubblico, con visite in più lingue e orari certi',
              'Reims ha una cattedrale gotica di primo livello, dove venivano incoronati i re di Francia',
            ],
            contro: [
              'È la regione più «industriale» nel modo di ricevere: la visita alle grandi case è un prodotto ben confezionato',
              'Il paesaggio è bello, ma meno spettacolare di Alsazia e Borgogna',
              'Prezzi alti, senza vie di mezzo tra la grande maison e il piccolo vignaiolo',
            ],
            perChi: 'Chi ha pochi giorni, chi parte da Parigi, chi vuole capire un metodo di produzione.',
          },
          {
            nome: 'Borgogna',
            sintesi: 'La regione che ha inventato l\'idea di parcella: oltre milleduecento **climats** delimitati e con un nome, patrimonio UNESCO, su una striscia di colline lunga una sessantina di chilometri.',
            costo: 'alto, e i vini sono tra i più cari del mondo',
            durata: '3-4 giorni',
            pro: [
              'Qui il terroir si tocca con mano: **due parcelle separate da un muro a secco producono vini di prezzo incomparabile**, e ci si può camminare in mezzo gratis',
              'L\'**Hôtel-Dieu di Beaune**, ospedale per i poveri del Quattrocento con il tetto di tegole smaltate, è uno dei monumenti più belli di Francia',
              'La ciclabile lungo la Côte permette di attraversare i grandi cru in bicicletta',
              'La cucina borgognona è una delle più solide del paese',
            ],
            contro: [
              '**È la più difficile da visitare**: quasi tutti i domaine sono piccolissimi, non hanno una struttura per il pubblico e non ricevono senza un contatto preso prima',
              'I prezzi dei vini sono fuori scala, e le degustazioni spesso deludono chi sperava di assaggiare i nomi noti',
              'Il paesaggio è dolce, ma monotono per chi cerca scenografia',
            ],
            perChi: 'Chi il vino lo conosce già e viene per capirlo, più che per assaggiare a caso. Non è la rotta del vino da cui cominciare.',
          },
          {
            nome: 'Alsazia',
            sintesi: 'Centosettanta chilometri di strada dei vini tra i Vosgi e la pianura, con villaggi di case a graticcio, gerani alle finestre e una cultura a metà tra Francia e Germania.',
            costo: 'il più basso tra le grandi regioni vinicole',
            durata: '3-5 giorni',
            pro: [
              '**È la più bella da attraversare**: i villaggi sono scenografici quasi all\'eccesso, e sono veri, non ricostruiti',
              'Le cantine ricevono facilmente, spesso senza appuntamento, e le degustazioni sono gratuite o quasi',
              'Si fa **in bicicletta**: i paesi distano pochi chilometri e la rete ciclabile è ottima',
              'I bianchi (Riesling, Gewurztraminer, Pinot Gris, Muscat) sono tra i più interessanti d\'Europa e costano poco',
              'Cultura, cucina e lingua proprie: qui si parla ancora l\'alsaziano, e i cartelli sono bilingui',
            ],
            contro: [
              'Alcuni villaggi, Riquewihr su tutti, nelle ore centrali sono pieni di turisti',
              'A dicembre, con i mercatini di Natale, i prezzi salgono e i paesi sono pieni',
              'Chi cerca grandi rossi non troverà nulla: è terra di bianchi',
            ],
            perChi: 'Chi va per la prima volta in una regione vinicola francese, chi viaggia in famiglia, chi ha un budget. **È la scelta che consiglio a chi non sa da dove cominciare.**',
          },
          {
            nome: 'Valle del Rodano',
            sintesi: 'Due regioni in una: a nord pendii terrazzati vertiginosi di Syrah, a sud un altopiano di ciottoli con Châteauneuf-du-Pape e il mistral.',
            costo: 'medio, con ampie fasce accessibili',
            durata: '3-4 giorni',
            pro: [
              'Il **Rodano settentrionale** ha i vigneti più scenografici di Francia: terrazze a secco su pendenze tali che si vendemmia con i verricelli',
              'Il **Rodano meridionale** è a portata da Avignone e si unisce facilmente alla Provenza',
              'I **galets roulés** di Châteauneuf-du-Pape, un campo di ciottoli tondi dove sembra impossibile che cresca qualcosa, sono una lezione di viticoltura a occhio nudo',
              'Molto più accessibile della Borgogna e meno caro di Bordeaux',
            ],
            contro: [
              'Il nord e il sud sono lontani: per fare entrambi bisogna spostarsi parecchio',
              'Il mistral può soffiare per giorni e cambia il viaggio',
            ],
            perChi: 'Chi unisce il vino alla Provenza, chi ama i rossi strutturati, chi vuole paesaggi vertiginosi.',
          },
          {
            nome: 'Loira',
            sintesi: 'La regione vinicola più varia di Francia, distesa per centinaia di chilometri lungo il fiume, con le cantine scavate nel tufo e i castelli accanto.',
            costo: 'basso',
            durata: 'si unisce ai castelli',
            pro: [
              'Una varietà enorme: bianchi secchi, dolci, rossi leggeri e spumanti nella stessa valle',
              'Le **cantine trogloditiche**, scavate nella stessa roccia con cui sono stati costruiti i castelli',
              'Costi bassi e accoglienza semplice',
              'Si unisce senza sforzo ai castelli: è lo stesso viaggio',
            ],
            contro: [
              'È dispersa su centinaia di chilometri: una «rotta» compatta non c\'è',
              'Nessuna denominazione ha il peso simbolico di Champagne o Borgogna',
            ],
            perChi: 'Chi va in Loira per i castelli e vuole aggiungere il vino senza organizzare un viaggio a parte.',
          },
          {
            nome: 'Bordeaux',
            sintesi: 'Il vigneto a denominazione più esteso di Francia, con la gerarchia del 1855 e i castelli-azienda. Sul sito c\'è un itinerario dedicato.',
            costo: 'da medio a molto alto',
            durata: '4-6 giorni',
            pro: [
              'La storia del vino come sistema economico e finanziario, che altrove non si capisce',
              'Bordeaux città è una delle più belle di Francia e non serve l\'auto',
              'Saint-Émilion unisce vino e patrimonio UNESCO',
            ],
            contro: [
              'Le grandi proprietà sono care e vanno prenotate con largo anticipo',
              'Il paesaggio del Médoc è piatto e ripetitivo',
            ],
            perChi: 'Chi si interessa ai grandi rossi da invecchiamento e al vino come mercato.',
          },
        ],
        raccomandazione:
          'La prima volta, l\'**Alsazia**: è la più bella, la più economica, la più facile da visitare senza appuntamenti, e si fa in bicicletta. La **Champagne** se si hanno due giorni e si parte da Parigi. La **Borgogna** solo quando si sa già cosa si cerca, e dopo aver scritto ai domaine con settimane di anticipo. **Bordeaux** se interessa il vino come sistema, oltre che come bevanda.',
      },
    ],
    miaEsperienza:
      'Il mio modo di guardare il vino francese è cambiato camminando, più che in una cantina. In Borgogna, lungo la Côte de Nuits, un sentiero passa tra i vigneti e attraversa i grandi cru uno dopo l\'altro, con i cartelli di pietra all\'angolo di ogni parcella. In venti minuti a piedi si passa da una denominazione regionale a un grand cru che vale cento volte tanto, e in mezzo c\'è un muro a secco alto un metro. Il terreno dalle due parti sembra identico. Non lo è: cambiano la pendenza, il drenaggio, l\'esposizione al sole del mattino. Ma la differenza è così sottile da essere invisibile, e solo il vino la registra. In Italia l\'idea esiste, ma nessuno l\'ha mai codificata così, e vederla disegnata sul terreno con i muretti è la lezione più utile di tutto il viaggio. L\'altra scoperta è che le regioni trattano chi arriva in modi opposti. In Alsazia entri in cantina, ti accolgono, assaggi sei vini, paghi poco o niente e chiacchieri. In Borgogna la stessa richiesta, senza un contatto preso settimane prima, riceve un no gentile: il produttore fa diecimila bottiglie l\'anno, le ha già vendute tutte, e ricevere visitatori non è il suo lavoro. Saperlo prima evita di scambiare per scortesia una questione di scala.',
    luoghi: [
      {
        nome: "Reims e la cattedrale",
        testo: "La cattedrale di Reims, dove venivano incoronati i re di Francia, è uno dei capolavori del gotico, con le vetrate di Chagall nell'abside. Sotto la città le grandi maison custodiscono le bottiglie nelle crayères, cave di gesso di epoca gallo-romana.",
        come: "TGV da Parigi Est in circa 45 minuti. Il centro e la cattedrale si girano a piedi dalla stazione.",
        quando: "Mattina, con la luce sulla facciata; primavera e autunno per le cantine.",
        tempo: "1 giorno",
        costo: "Cattedrale a ingresso libero",
        lat: 49.2536,
        lng: 4.0339,
        consiglio: "Le visite delle cantine si prenotano: molte non ricevono senza appuntamento.",
      },
      {
        nome: "Le crayères di Reims",
        testo: "Cave di gesso scavate in epoca gallo-romana, profonde fino a una trentina di metri e riusate dalle maison come cantine. Dal 2015 sono patrimonio UNESCO insieme alle colline e alle case di Champagne.",
        come: "Visita accompagnata in una delle maison sulla collina Saint-Nicaise, a sud-est del centro, in bus o a piedi in mezz'ora.",
        quando: "Tutto l'anno; prenotare online con giorni o settimane di anticipo.",
        tempo: "1,5-2 ore",
        costo: "Visite delle grandi maison di solito qualche decina di euro, con degustazione (2026)",
        lat: 49.2448,
        lng: 4.0466,
        consiglio: "Nelle gallerie fa fresco anche d'estate: serve un maglione.",
      },
      {
        nome: "Épernay e l'Avenue de Champagne",
        testo: "Un viale di palazzi delle grandi maison, con chilometri di gallerie scavate nel gesso sotto le facciate. È la strada dove si concentrano i nomi più noti dello Champagne.",
        come: "Treno regionale da Reims in circa mezz'ora; dalla stazione all'Avenue si va a piedi.",
        quando: "Primavera e autunno; vendemmia tra fine agosto e settembre.",
        tempo: "mezza giornata",
        costo: "Avenue libera; da Moët & Chandon la visita base (Impériale) costa circa 48 €, la Signature 65 € (2026)",
        lat: 49.0412,
        lng: 3.9697,
        consiglio: "L'Avenue de Champagne si percorre a piedi in un'ora con calma.",
      },
      {
        nome: "Hautvillers",
        testo: "Il villaggio sulla collina sopra la Marna dove visse Dom Pérignon, il monaco legato alla storia dello Champagne, sepolto nella chiesa dell'abbazia. Le insegne di ferro battuto sulle case raccontano i mestieri della vigna.",
        come: "In auto o in bici da Épernay, circa 10 minuti; dal paese partono sentieri segnati tra i vigneti.",
        quando: "Tardo pomeriggio, con la luce sulla valle della Marna.",
        tempo: "2 ore",
        costo: "Paese e chiesa abbaziale liberi",
        lat: 49.085,
        lng: 3.9444,
      },
      {
        nome: "Beaune e l'Hôtel-Dieu",
        testo: "L'ospedale per i poveri fondato nel 1443, con il tetto di tegole smaltate a disegni geometrici e la grande sala dei malati. Ogni novembre ospita l'asta dei vini degli Hospices, la più famosa vendita di beneficenza del mondo del vino.",
        come: "Treno da Digione in circa 25 minuti; il centro murato si gira a piedi.",
        quando: "Mattina all'apertura; il terzo weekend di novembre per l'asta.",
        tempo: "1,5 ore",
        orari: "Aperto tutti i giorni: 9-19.30 dal 1° aprile al 15 novembre, 9-12.30 e 14-18.30 nel resto dell'anno; biglietteria chiusa un'ora prima",
        lat: 47.0219,
        lng: 4.8367,
        url: "https://hoteldieu.hospices-de-beaune.com/",
      },
      {
        nome: "Borgogna: Côte de Nuits e Côte de Beaune",
        testo: "I climats della Borgogna, piccole parcelle di vigna delimitate con precisione, iscritti all'UNESCO nel 2015. A Vosne-Romanée la Romanée-Conti, meno di due ettari, è la vigna più celebre del mondo, separata dalle vicine solo da muretti.",
        come: "Treno da Parigi a Digione, poi in auto o bici lungo la Route des Grands Crus.",
        quando: "Primavera e autunno.",
        tempo: "2 giorni",
        costo: "I sentieri tra i vigneti sono liberi",
        lat: 47.1617,
        lng: 4.9497,
        consiglio: "La pista ciclabile della Voie des Vignes parte da Beaune e corre tra i vigneti verso sud.",
      },
      {
        nome: "Château du Clos de Vougeot",
        testo: "Il castello dei monaci cistercensi nel mezzo del più grande clos della Côte de Nuits, con i torchi medievali in legno e le grandi cantine. È la sede della confraternita dei Chevaliers du Tastevin.",
        come: "In auto o in bici sulla Route des Grands Crus, a circa 20 minuti da Digione.",
        quando: "Mattina; visite guidate in francese e in inglese a orari fissi.",
        tempo: "1 ora",
        costo: "Visita guidata 15 € (2026)",
        orari: "1° aprile-31 ottobre 9.30-18; 1° novembre-31 marzo 10-17 (ultimo biglietto 16.30), con orari estivi nei weekend",
        lat: 47.1749,
        lng: 4.9554,
        url: "https://www.closdevougeot.fr/",
      },
      {
        nome: "Digione, Cité de la gastronomie et du vin",
        testo: "La capitale della Borgogna, con il palazzo dei Duchi, le chiese gotiche e i tetti policromi. Nell'ex ospedale generale la Cité de la gastronomie racconta la cucina e il vino francesi, con una cantina di vini borgognoni al bicchiere.",
        come: "TGV da Parigi in circa un'ora e mezza; la Cité è a 15 minuti a piedi dal centro.",
        quando: "Tutto l'anno; al mattino per il mercato coperto Les Halles.",
        tempo: "mezza giornata",
        lat: 47.3173,
        lng: 5.0301,
        url: "https://www.citedelagastronomie-dijon.fr/",
      },
      {
        nome: "Alsazia: la Route des Vins",
        testo: "Circa 170 km di strada tra i Vosgi e la pianura, con villaggi a graticcio come Colmar, Riquewihr, Eguisheim e Kaysersberg.",
        come: "In auto da Strasburgo o Basilea. Treni verso Colmar.",
        quando: "Settembre-ottobre per i colori; dicembre per i mercatini di Natale.",
        tempo: "2 giorni",
        costo: "Le cantine con il cartello «dégustation» spesso fanno assaggiare gratis o con l'acquisto",
        consiglio: "Eguisheim e Riquewihr sono più tranquille di Colmar.",
      },
      {
        nome: "Colmar e il Museo Unterlinden",
        testo: "Il centro di case a graticcio dipinte, con la Petite Venise lungo i canali della Lauch. Il Museo Unterlinden, in un convento del Duecento, custodisce il polittico di Issenheim di Grünewald.",
        come: "Treno TER da Strasburgo in circa 30 minuti; il centro si gira solo a piedi, l'auto resta nei parcheggi fuori.",
        quando: "Mattina presto; dicembre per i mercatini.",
        tempo: "1 giorno",
        costo: "Unterlinden circa 14 € (2026)",
        orari: "Unterlinden 9-18, ultimo ingresso 17.30; chiuso il martedì, il 1° gennaio, il 1° maggio, il 1° novembre e il 25 dicembre",
        lat: 48.0798,
        lng: 7.3555,
        url: "https://www.musee-unterlinden.com/",
      },
      {
        nome: "Riquewihr",
        testo: "Un villaggio murato del Cinquecento rimasto intatto tra i vigneti dei grand cru Schoenenbourg e Sporen. La strada principale sale dalla porta bassa alla torre del Dolder.",
        come: "In auto o in bici da Colmar, circa 20 minuti; parcheggi a pagamento fuori dalle mura.",
        quando: "Mattina presto o tardo pomeriggio: nelle ore centrali è pieno.",
        tempo: "2-3 ore",
        costo: "Paese libero",
        lat: 48.1672,
        lng: 7.2978,
      },
      {
        nome: "Eguisheim",
        testo: "Un villaggio costruito in cerchi concentrici intorno al castello, con le case a graticcio che seguono la curva delle mura. A pochi minuti di cammino i vigneti salgono ai grand cru Eichberg e Pfersigberg.",
        come: "In auto o in bici da Colmar, circa 10 minuti; dalla stazione di Colmar anche in bus.",
        quando: "Tutto l'anno; la sera è tranquillo.",
        tempo: "2 ore",
        costo: "Paese libero",
        lat: 48.0436,
        lng: 7.3067,
        consiglio: "Il sentiero viticolo che parte dal paese fa un anello tra le vigne in un'ora.",
      },
      {
        nome: "Kaysersberg",
        testo: "Un borgo sulla Weiss dominato dalle rovine del castello, con il ponte fortificato e la casa natale di Albert Schweitzer. Dalla collina del castello si vedono i vigneti della valle.",
        come: "In auto da Colmar, circa 15 minuti; bus dalla stazione di Colmar.",
        quando: "Mattina; a dicembre il mercatino di Natale è tra i più belli d'Alsazia.",
        tempo: "2 ore",
        costo: "Paese e salita al castello liberi",
        lat: 48.1394,
        lng: 7.2614,
      },
      {
        nome: "Rodano settentrionale: Côte-Rôtie e Hermitage",
        testo: "A nord i pendii terrazzati e ripidissimi di Côte-Rôtie, sopra Ampuis, e la collina dell'Hermitage che domina Tain-l'Hermitage. Sono vigne di Syrah tra le più ripide d'Europa.",
        come: "Treno fino a Valence o Tain-l'Hermitage; poi auto o bici lungo la ViaRhôna.",
        quando: "Primavera e autunno.",
        tempo: "1 giorno",
        costo: "Sentieri sulla collina dell'Hermitage liberi",
        lat: 45.0717,
        lng: 4.8431,
        consiglio: "Dal centro di Tain un sentiero sale tra i filari fino alla cappella in cima all'Hermitage.",
      },
      {
        nome: "Châteauneuf-du-Pape",
        testo: "Il villaggio del castello estivo dei papi di Avignone, oggi una torre in rovina su un'altura. Intorno, i galets roulés: ciottoli tondi tra i filari che di giorno accumulano calore e di notte lo restituiscono.",
        come: "In auto da Avignone in circa 25 minuti.",
        quando: "Primavera e autunno; in estate il caldo è forte.",
        tempo: "mezza giornata",
        costo: "Villaggio e rovine del castello liberi",
        lat: 44.0569,
        lng: 4.8319,
        consiglio: "Châteauneuf-du-Pape è vicina ad Avignone: si unisce bene a una visita della città.",
      },
      {
        nome: "Giura: Arbois e Château-Chalon",
        testo: "Una regione piccola e fuori dai circuiti, famosa per il vin jaune, che tra vendemmia e imbottigliamento matura sei anni e tre mesi in botte sotto un velo di lieviti, senza rabbocco. Arbois è la capitale dei vini del Giura, Château-Chalon il villaggio sullo sperone che dà il nome al vin jaune più celebre.",
        come: "In auto da Besançon o Lons-le-Saunier; Arbois ha anche una stazione.",
        quando: "Tutto l'anno; la festa Percée du vin jaune tra fine gennaio e inizio febbraio.",
        tempo: "1 giorno",
        costo: "Villaggi liberi",
        lat: 46.9036,
        lng: 5.7747,
        consiglio: "Il vin jaune si abbina al formaggio comté.",
      },
    ],
    programmi: [
      {
        titolo: "Champagne in 2 giorni",
        tappe: [
          "Giorno 1: Reims e la cattedrale, visita in una crayère",
          "Giorno 2: Épernay e l'Avenue de Champagne, pomeriggio a Hautvillers e sentieri tra le vigne",
        ],
      },
      {
        titolo: "Borgogna in 3 giorni",
        tappe: [
          "Giorno 1: Beaune e l'Hôtel-Dieu",
          "Giorno 2: Côte de Nuits in bici o auto, Clos de Vougeot e Vosne-Romanée",
          "Giorno 3: Digione e la Cité de la gastronomie, rientro",
        ],
      },
      {
        titolo: "Alsazia in 3 giorni",
        tappe: [
          "Giorno 1: Colmar e l'Unterlinden",
          "Giorno 2: in bici tra Eguisheim, Riquewihr e Kaysersberg",
          "Giorno 3: Strasburgo, cattedrale e Petite France",
        ],
      },
      {
        titolo: "La rotta lunga in 10 giorni",
        tappe: [
          "Giorni 1-3: Alsazia, base a Colmar",
          "Giorno 4: Giura, Arbois e Château-Chalon",
          "Giorni 5-7: Borgogna, base a Beaune",
          "Giorno 8: trasferimento verso nord",
          "Giorni 9-10: Champagne, Épernay e Reims, rientro da Parigi",
        ],
      },
    ],
    zone: [
      {
        nome: "Reims o Épernay",
        perChi: "chi visita la Champagne",
        testo: "Reims ha la cattedrale, i ristoranti e il TGV per Parigi; Épernay è più piccola e sta in mezzo alle vigne.",
      },
      {
        nome: "Beaune",
        perChi: "chi visita la Borgogna",
        testo: "Cittadina murata, vicina ai vigneti e ai migliori cru. Le chambres d'hôtes nei paesi della Côte costano meno.",
      },
      {
        nome: "Colmar",
        perChi: "chi visita l'Alsazia",
        testo: "Centro di case a graticcio, base comoda per la Route des Vins. In dicembre i prezzi salgono con i mercatini.",
      },
      {
        nome: "Avignone o Tain-l'Hermitage",
        perChi: "chi visita il Rodano",
        testo: "Avignone per Châteauneuf-du-Pape e la Provenza; Tain per Hermitage e Côte-Rôtie.",
      },
    ],
    gite: [
      {
        nome: "Strasburgo",
        distanza: "30 minuti da Colmar in treno",
        come: "TER frequenti da Colmar; dalla stazione al centro a piedi o in tram.",
        testo: "La cattedrale di arenaria rosa con l'orologio astronomico, la Petite France sui canali e il mercatino di Natale più antico di Francia. La piattaforma della cattedrale ha un biglietto a parte, circa 10 €.",
      },
      {
        nome: "Lione",
        distanza: "circa 1 ora e mezza da Beaune in auto",
        come: "Autostrada A6, oppure treno da Beaune o da Digione.",
        testo: "La capitale gastronomica francese, tra la Borgogna e il Rodano: i bouchon con la cucina lionese, il quartiere rinascimentale del Vieux Lyon e le Halles Paul Bocuse.",
      },
      {
        nome: "Avignone",
        distanza: "25 minuti da Châteauneuf-du-Pape",
        come: "In auto o in bus regionale; dalla stazione TGV navetta per il centro.",
        testo: "Il Palazzo dei Papi e il ponte di Saint-Bénézet, con un biglietto combinato. È la porta del Rodano meridionale e della Provenza.",
      },
    ],
    sapori: [
      {
        nome: "Champagne",
        testo: "Vino spumante delle maison di Reims ed Épernay."
      },
      {
        nome: "Boeuf bourguignon",
        testo: "Manzo stufato nel vino rosso con cipolle e funghi."
      },
      {
        nome: "Choucroute alsaziana",
        testo: "Crauti con salsicce e carni di maiale."
      },
      {
        nome: "Vin jaune e comté",
        testo: "Vino ossidativo del Giura con un formaggio stagionato."
      }
    ],
    attenzioni: [
      "Non guidare dopo le degustazioni: portare un autista designato o usare le bici elettriche.",
      "In vendemmia (settembre-ottobre) le cantine sono molto prese: prenotare con anticipo.",
      "Molte cantine chiudono a pranzo e la domenica: controllare gli orari."
    ],
    faq: [
      {
        domanda: "Qual è la regione vinicola francese più facile da visitare?",
        risposta: "L'Alsazia: molte cantine ricevono senza appuntamento, le degustazioni costano poco e la Route des Vins si fa anche in bicicletta. La Champagne è la più comoda da Parigi, la Borgogna la più difficile.",
      },
      {
        domanda: "Bisogna prenotare le visite in cantina?",
        risposta: "Quasi sempre. Le grandi maison della Champagne si prenotano online con giorni o settimane di anticipo, i domaine della Borgogna vanno contattati per tempo e spesso non ricevono. In Alsazia molte cantine con il cartello «dégustation» accolgono anche senza preavviso.",
      },
      {
        domanda: "Si possono visitare le cantine senza auto?",
        risposta: "Sì in Champagne, dove Reims ed Épernay sono collegate in treno, e in Alsazia, con bici a noleggio da Colmar e la rete ciclabile tra i villaggi. In Borgogna e nel Rodano l'auto o un'escursione accompagnata semplificano molto.",
      },
      {
        domanda: "Quanto costa una degustazione in Francia?",
        risposta: "Dai piccoli produttori alsaziani è spesso gratuita o compresa nell'acquisto. Nelle grandi maison della Champagne si pagano qualche decina di euro: da Moët & Chandon la visita base (Impériale) costa circa 48 €, la Signature 65 €.",
      },
      {
        domanda: "Quando conviene andare per la vendemmia?",
        risposta: "Tra fine agosto e ottobre, secondo la regione e l'annata. È il periodo più vivo, ma molte proprietà riducono le visite perché stanno lavorando: conviene chiedere prima.",
      },
      {
        domanda: "Come si evita di guidare dopo le degustazioni?",
        risposta: "Sputare è la prassi anche tra i professionisti, e nessuno si offende. In alternativa si sceglie un guidatore che non assaggia, si usa il treno tra Reims ed Épernay o si prenota un'escursione accompagnata.",
      },
    ],
    esperienzeSlugs: ['cantina-champagne', 'route-des-vins-alsazia', 'climats-borgogna'],
    tripSlugs: ['rotte-dei-vini-francia'],
    imageAlt: 'I filari dei vigneti grand cru di Verzenay sulla Montagne de Reims, con la terra chiara di gesso, Champagne',
    immagine: '/images/francia/vigneti-di-francia.jpg',
  },
  {
    slug: 'provenza',
    paeseSlug: 'francia',
    ordine: 8,
    nome: 'Provenza',
    tipologia: ['paesaggi', 'borghi', 'archeologia'],
    giorniConsigliati: '6-8 giorni',
    visitataPersonalmente: true,
    introduzione:
      'Nell\'immaginario la Provenza coincide con due settimane di lavanda in fiore. In realtà è un territorio enorme, con uno dei canyon più profondi d\'Europa, la più alta concentrazione di monumenti romani fuori dall\'Italia, un parco nazionale di falesie calcaree sul mare e una montagna dipinta ottanta volte dallo stesso pittore.',
    percheAndarci:
      'Qui la luce ha cambiato la storia della pittura (Cézanne, Van Gogh, i fauve), e si capisce subito perché: il mistral pulisce l\'aria e i colori diventano saturi, quasi innaturali. E a un\'ora l\'uno dall\'altra ci sono un acquedotto romano alto quasi cinquanta metri e una gola dove l\'acqua è verde smeraldo tra pareti di settecento metri.',
    cosaVedere: [
      'Le **Gole del Verdon**, uno dei canyon più profondi d\'Europa, con il lago di Sainte-Croix all\'uscita e la strada panoramica sul bordo',
      'Il **Luberon** con i villaggi arroccati: **Gordes**, **Roussillon** con le cave di ocra e il sentiero tra le terre rosse, Ménerbes, Bonnieux, Lacoste',
      'L\'**altopiano di Valensole** e quello di **Sault**, i due grandi paesaggi della lavanda, che fioriscono e si tagliano in periodi diversi',
      '**Avignone** con il **Palazzo dei Papi**, il più grande palazzo gotico del mondo, e il ponte rimasto a metà',
      '**Arles** con l\'**anfiteatro romano ancora in uso**, gli Alyscamps e i luoghi di Van Gogh, sapendo però che **in città non c\'è nessun quadro di Van Gogh**',
      '**Nîmes** con l\'**arena romana meglio conservata al mondo** e la **Maison Carrée**, iscritta all\'UNESCO nel 2023',
      'Il **Pont du Gard**, patrimonio UNESCO: tre ordini di arcate, quasi cinquanta metri di altezza, parte di un acquedotto di circa cinquanta chilometri con una **pendenza media di circa venticinque centimetri al chilometro**',
      '**Aix-en-Provence** con il Cours Mirabeau, l\'atelier di **Cézanne** e la **Montagne Sainte-Victoire**, che lui ha dipinto decine di volte',
      '**Marsiglia** con il Vieux-Port, il MuCEM, Le Panier e il **Parco Nazionale delle Calanques**, falesie calcaree e insenature tra la città e Cassis',
    ],
    cosaFare: [
      'Vedere la **lavanda nel periodo e nel posto giusti**, una finestra molto più stretta di quanto si creda (c\'è una scheda esperienza dedicata)',
      'Percorrere le **Gole del Verdon**, a piedi sul fondo o in kayak dal lago (c\'è una scheda esperienza dedicata)',
      'Entrare nelle **Calanques** da Marsiglia o da Cassis, dal mare o a piedi (c\'è una scheda esperienza dedicata)',
      'Attraversare il **Pont du Gard** e fare il bagno nel fiume sotto le arcate',
      'Salire sul **Mont Ventoux**, il «gigante di Provenza» e la salita più famosa del ciclismo francese, in bici o in auto',
      'Andare a un **mercato provenzale** nel giorno giusto: ogni paese ha il suo, ed è lì che la regione si mostra com\'è',
    ],
    doveDormire:
      'La Provenza è grande e conviene dividerla su due basi. **Avignone o Saint-Rémy** per la parte occidentale: papi, romani, Alpilles, Camargue. **Gordes, Bonnieux o Apt** per il Luberon; **Moustiers-Sainte-Marie** per il Verdon; **Cassis** per le Calanques. Marsiglia è una città vera e un\'ottima base per chi non vuole guidare. In luglio e agosto i prezzi salgono molto, soprattutto nel Luberon.',
    doveMangiare:
      'Cucina di verdure, olio ed erbe: **ratatouille**, **tapenade**, **anchoïade**, **pissaladière**, **daube** di manzo al vino, **pieds et paquets** a Marsiglia, e la **bouillabaisse**. Quella vera è un piatto di pescatori con pesci di scoglio e rascasse, servito in due tempi (prima il brodo con la rouille e i crostini, poi il pesce), e costa caro per una ragione: se costa poco, non è quella vera. I mercati sono pieni di **meloni di Cavaillon**, **olive**, **formaggi di capra**, **miele di lavanda** ed **erbe di Provenza**. Da bere, i rosé della Provenza e i rossi del Rodano meridionale.',
    comeArrivare: "L'alta velocità porta da Parigi ad Avignone in poco più di due ore e a Marsiglia in circa tre. L'aeroporto più usato è **Marsiglia Provenza**: la **navetta A1** arriva alla stazione Saint-Charles in 25-50 minuti, ogni 10-20 minuti, per circa 15 € (2026); in alternativa una navetta gratuita porta alla stazione Vitrolles Aéroport, da cui partono i treni regionali. Ci sono aeroporti anche a Nîmes e, a est, a Nizza. **Per tutto quello che non è una città serve l'auto.**",
    comeSpostarsi:
      '**Auto**, con due avvertenze. La prima: **Marsiglia, Aix e altre città hanno zone a basse emissioni dove serve la vignetta Crit\'Air**, da ordinare online settimane prima. La seconda: in alta stagione, nei villaggi del Luberon e a Moustiers, **i parcheggi sono pochi, a pagamento e pieni entro metà mattina**.',
    periodoMigliore:
      '**maggio-giugno e settembre-ottobre**, con un\'eccezione importante. Chi viene **per la lavanda** ha una finestra che va indicativamente **da metà giugno a inizio agosto**, diversa da un altopiano all\'altro, e **il taglio arriva subito dopo la fioritura**: con una settimana di ritardo si trovano i campi già tagliati. Luglio e agosto sono caldissimi, affollati e cari, e in luglio il **Festival di Avignone** rende la città impraticabile per chi non ci va apposta. Il **mistral** può soffiare per giorni di fila in qualunque stagione.',
    costi: "Nella media francese; il Luberon e le Calanques in alta stagione stanno sopra. Molte delle cose migliori sono gratuite o quasi: i villaggi, i mercati, i sentieri, i campi di lavanda. Al Pont du Gard si paga parcheggio più museo; i monumenti romani di Arles e Nîmes hanno biglietti cumulativi convenienti. Budget indicativo al giorno a persona, con la doppia divisa in due e l'auto a noleggio esclusa: basso 70-100 €, medio 130-190 €, alto oltre 300 €.",
    erroriDaEvitare: [
      '**Venire per la lavanda nel periodo sbagliato.** È l\'errore più frequente: le finestre di fioritura sono brevi e diverse tra Valensole e Sault, e dopo il taglio non resta niente da vedere',
      'Entrare nei campi di lavanda per le fotografie: sono **coltivazioni private**, e all\'abbazia più fotografata della regione i religiosi hanno chiesto espressamente di non farlo',
      '**D\'estate, non controllare se le Calanques sono aperte**: per il rischio incendi il parco **valuta il rischio giorno per giorno e decide le chiusure il giorno prima**, e alcune calanque sono **a numero chiuso, con prenotazione gratuita obbligatoria**',
      'Andare ad Arles aspettandosi di vedere i quadri di Van Gogh: in città non ce n\'è nessuno',
      'Arrivare a Gordes o a Moustiers a mezzogiorno in agosto e cercare parcheggio',
      'Sottovalutare il caldo: in luglio l\'interno della Provenza supera spesso i trentacinque gradi, e i sentieri vanno fatti all\'alba',
      'Entrare in una zona a basse emissioni senza la vignetta Crit\'Air',
    ],
    confronti: [
      {
        titolo: 'La lavanda: dove e quando',
        introduzione:
          'Per molti è il motivo del viaggio in Provenza, ed è anche la cosa che va storta più spesso. Il motivo: con «lavanda» si indicano due piante diverse, coltivate a quote diverse, che fioriscono in momenti diversi e vengono tagliate presto. Chi prenota ad agosto pensando di trovare i campi viola arriva quasi sempre dopo la mietitura.',
        opzioni: [
          {
            nome: 'Altopiano di Valensole: lavandino',
            sintesi: 'I campi larghissimi e regolari delle fotografie, a quota piuttosto bassa, coltivati a lavandino: un ibrido più produttivo, dal colore più intenso e con i filari più fitti.',
            costo: 'gratuito (sono campi privati visibili dalla strada)',
            durata: 'fioritura indicativamente da metà giugno a metà luglio, con taglio subito dopo',
            pro: [
              'È il paesaggio che tutti hanno in mente: filari fino all\'orizzonte, colore pieno',
              'È facile da raggiungere e vicino al Verdon, quindi si unisce al canyon senza sforzo',
              'Fiorisce presto: è la scelta giusta per chi viene a giugno',
            ],
            contro: [
              '**Viene tagliato presto**, spesso già entro metà luglio: chi arriva a fine luglio trova le stoppie',
              'Nelle due settimane di picco è affollatissimo, con file di auto lungo le strade',
              'Il lavandino ha un profumo meno fine della lavanda vera',
            ],
            perChi: 'Chi viene tra metà giugno e i primi giorni di luglio e vuole l\'immagine classica.',
          },
          {
            nome: 'Altopiano di Sault: lavanda vera',
            sintesi: 'Sopra gli ottocento metri, dove cresce la lavanda fine, in campi più piccoli e irregolari ai piedi del Mont Ventoux.',
            costo: 'gratuito',
            durata: 'fioritura più tardiva, indicativamente da metà luglio a inizio agosto',
            pro: [
              '**Fiorisce più tardi**: è la risposta giusta per chi può venire solo a fine luglio',
              'La lavanda vera ha il profumo migliore ed è quella usata in profumeria',
              'Molto meno affollato di Valensole',
              'Il paesaggio è più vario, con il Ventoux sullo sfondo',
            ],
            contro: [
              'I campi sono più piccoli e in fotografia rendono meno',
              'È più fuori mano rispetto al resto della Provenza',
            ],
            perChi: 'Chi viaggia nella seconda metà di luglio, chi cerca il profumo più della fotografia.',
          },
          {
            nome: 'L\'abbazia cistercense del Luberon',
            sintesi: 'L\'immagine più riprodotta della Provenza: un\'abbazia romanica del XII secolo con un campo di lavanda davanti.',
            costo: 'gratuito dall\'esterno; visita dell\'abbazia a pagamento e su prenotazione',
            durata: 'fioritura indicativamente da fine giugno a metà luglio',
            pro: [
              'L\'accostamento tra l\'architettura romanica spoglia e il campo viola è straordinario',
              'L\'abbazia ospita una comunità monastica attiva, e la visita vale già di per sé',
            ],
            contro: [
              '**Durante la fioritura è il punto più affollato di tutta la Provenza**, con parcheggi pieni e file',
              '**I monaci hanno chiesto espressamente di non entrare nel campo**, e rispettare la richiesta è il minimo',
              'La visita interna è a numero chiuso e va prenotata',
            ],
            perChi: 'Chi ci arriva presto al mattino e accetta di fotografare dal bordo.',
          },
          {
            nome: 'Rinunciare alla lavanda',
            sintesi: 'Venire in Provenza a maggio, a settembre o in ottobre: niente lavanda, ma tutto il resto e nessuna folla.',
            costo: 'parecchio più basso',
            durata: 'tutta la stagione',
            pro: [
              'Il Verdon, le Calanques, i romani, i villaggi e i mercati ci sono tutto l\'anno, e a settembre sono vuoti',
              'Le temperature sono sopportabili, mentre in luglio i sentieri si possono fare solo all\'alba',
              'Gli alloggi costano molto meno',
              'A settembre c\'è la vendemmia nel Rodano meridionale',
            ],
            contro: [
              'Niente campi viola, che per molti sono la ragione del viaggio',
            ],
            perChi: 'Chi torna, chi soffre il caldo, chi vuole vedere la Provenza oltre la fotografia.',
          },
        ],
        raccomandazione:
          'Chi vuole la lavanda punti su **fine giugno-inizio luglio a Valensole** oppure su **metà-fine luglio a Sault**, e **controlli lo stato della fioritura pochi giorni prima di partire**, perché cambia ogni anno con l\'andamento della stagione. Chi non ha questo vincolo venga a **settembre**, quando la Provenza dà il meglio.',
      },
    ],
    miaEsperienza:
      'In Provenza le aspettative si sistemano in un giorno, a patto di fare una cosa: uscire dal Luberon. I villaggi arroccati sono bellissimi, ma è lì che si concentra tutto. In agosto a Gordes si gira quaranta minuti per parcheggiare e poi si cammina in fila per una via di negozi. A un\'ora di distanza ci sono le Gole del Verdon, uno dei canyon più profondi d\'Europa, che quasi nessuno mette in programma. Si cammina sul fondo tra pareti verticali di centinaia di metri, con l\'acqua verde smeraldo accanto e tunnel scavati nella roccia da attraversare con la torcia. Oppure ci sono i romani. L\'arena di Nîmes è l\'anfiteatro romano meglio conservato del mondo e ci fanno ancora gli spettacoli; il Pont du Gard faceva parte di un acquedotto che portava l\'acqua per cinquanta chilometri con una pendenza media di venticinque centimetri al chilometro, un margine d\'errore che oggi si ottiene con il laser. Sulla lavanda c\'è una sola cosa da sapere: ha un calendario, e il calendario non aspetta. Fiorisce e viene tagliata, e chi arriva ad agosto pensando ai campi viola trova le stoppie e non ci crede.',
    luoghi: [
      {
        "nome": "Gole del Verdon",
        "testo": "Un canyon profondo fino a 700 metri, spesso paragonato al Grand Canyon, con pareti verticali e acqua verde. La strada panoramica sul bordo ha belvedere.",
        "come": "In auto da Moustiers-Sainte-Marie o Castellane. Si può camminare sul fondo con i sentieri del Sentier de l'Imbut.",
        "quando": "Primavera ed estate; in luglio e agosto è molto affollato.",
        "tempo": "giornata intera",
        "costo": "accesso gratuito; a pagamento noleggi di kayak e pedalò",
        "lat": 43.79134,
        "lng": 6.39927,
        "consiglio": "Il giro in pedalò o kayak sul lago di Sainte-Croix si fa in mattinata. Il belvedere del Point Sublime è il più facile da raggiungere."
      },
      {
        "nome": "Luberon: Gordes, Roussillon, Bonnieux",
        "testo": "Villaggi arroccati di pietra chiara. A Roussillon le cave di ocra danno colori rosso e giallo, da vedere lungo il Sentier des Ocres.",
        "come": "In auto: in agosto il parcheggio è difficile.",
        "quando": "Primavera e autunno; luglio e agosto folla.",
        "tempo": "2 giorni",
        "costo": "villaggi gratuiti, parcheggi a pagamento",
        "lat": 43.91106,
        "lng": 5.2002,
        "consiglio": "Visitare i villaggi al mattino presto, prima dei pullman."
      },
      {
        "nome": "Roussillon e il Sentier des Ocres",
        "testo": "Un villaggio color ruggine costruito sopra le vecchie cave di ocra. Il sentiero entra nelle cave tra pinnacoli e pareti rosse, arancio e gialle, con un percorso breve e uno lungo.",
        "come": "In auto; il sentiero parte dal paese, a piedi.",
        "quando": "Mattina presto o tardo pomeriggio, quando i colori sono più caldi e fa meno caldo.",
        "tempo": "30 minuti il percorso breve, 1 ora quello lungo",
        "costo": "circa 3,50 € (2026)",
        "lat": 43.89969,
        "lng": 5.29859,
        "consiglio": "Scarpe chiuse e vestiti che non temono la polvere rossa."
      },
      {
        "nome": "Abbazia di Sénanque",
        "testo": "Un'abbazia cistercense del XII secolo in una valle stretta sotto Gordes, ancora abitata dai monaci, con il campo di lavanda davanti che è l'immagine più riprodotta della Provenza. La chiesa e il chiostro sono di una semplicità totale.",
        "come": "In auto da Gordes, 4 km di strada stretta. Le visite interne si prenotano online; si consiglia la visita guidata, o il percorso libero con HistoPad per chi non parla francese.",
        "quando": "Al mattino presto durante la fioritura; fuori stagione in qualunque momento.",
        "tempo": "1 ora",
        "lat": 43.9313,
        "lng": 5.18901,
        "url": "https://www.senanque.fr/",
        "consiglio": "I monaci chiedono di non entrare nel campo e di rispettare il silenzio."
      },
      {
        "nome": "Altopiano di Valensole e lavanda",
        "testo": "Il grande paesaggio della lavanda: un altopiano di file viola alternate a campi di grano, con qualche casale in pietra in mezzo. Fiorisce in estate e si taglia subito dopo, quindi le date contano: controllarle ogni anno. I campi sono privati: si fotografa dal bordo, senza entrare nei filari.",
        "come": "In auto da Riez o Valensole.",
        "quando": "Alba o tramonto, durante la fioritura, indicativamente da metà giugno a metà luglio.",
        "tempo": "mezza giornata",
        "costo": "gratuito",
        "lat": 43.83793,
        "lng": 5.98399,
        "consiglio": "Non entrare nei campi coltivati: i contadini perdono il raccolto."
      },
      {
        "nome": "Moustiers-Sainte-Marie",
        "testo": "Un borgo appoggiato a una spaccatura della roccia, con una stella d'oro appesa a una catena tra le due pareti e la cappella di Notre-Dame-de-Beauvoir in alto. È famoso per le maioliche ed è la porta del Verdon e del lago di Sainte-Croix.",
        "come": "In auto; i parcheggi sono fuori dal paese e a pagamento.",
        "quando": "Mattina presto o sera; a mezzogiorno d'estate è pieno.",
        "tempo": "2 ore",
        "costo": "gratuito il borgo",
        "lat": 43.84601,
        "lng": 6.22176
      },
      {
        "nome": "Avignone e il Palazzo dei Papi",
        "testo": "Il grande palazzo gotico che fu residenza dei papi nel Trecento. Il ponte Saint-Bénézet, interrotto a metà, è il simbolo della città.",
        "come": "Treno da Marsiglia o Parigi. Si visita a piedi; la visita del palazzo comprende il tablet di realtà aumentata.",
        "quando": "All'apertura del mattino, prima dei gruppi.",
        "tempo": "mezza giornata",
        "costo": "Palazzo dei Papi 16 €, con giardini e ponte 19,50 € (2026)",
        "orari": "Aperto tutti i giorni: dal 1 marzo al 1 novembre 9-19, dal 2 novembre a metà dicembre 10-17; ultimo ingresso un'ora prima.",
        "lat": 43.95071,
        "lng": 4.80769,
        "url": "https://www.palais-des-papes.com/",
        "consiglio": "Passeggiare sulle mura prima o dopo la visita. L'auto conviene lasciarla nei parcheggi fuori dalle mura."
      },
      {
        "nome": "Pont du Gard",
        "testo": "Il ponte-acquedotto romano su tre ordini di arcate, alto quasi cinquanta metri, patrimonio UNESCO. Faceva parte di un acquedotto di circa cinquanta chilometri che portava l'acqua a Nîmes con una pendenza minima.",
        "come": "In auto, circa 30 minuti da Avignone o da Nîmes; si parcheggia nel sito e si cammina fino al ponte.",
        "quando": "Mattina presto o sera; d'estate il bagno nel Gardon sotto le arcate.",
        "tempo": "2-3 ore",
        "costo": "parcheggio circa 9 € a veicolo, accesso al sito incluso (2026)",
        "orari": "Sito aperto dalle 8 a mezzanotte.",
        "lat": 43.94707,
        "lng": 4.5356,
        "url": "https://www.pontdugard.fr/",
        "consiglio": "Il bagno nel fiume si fa solo nelle zone indicate."
      },
      {
        "nome": "Arles",
        "testo": "Un anfiteatro romano ancora in uso per spettacoli, gli Alyscamps e i luoghi dipinti da Van Gogh, che ad Arles visse e lavorò.",
        "come": "Treno da Avignone.",
        "quando": "Mattina; il mercato è sabato.",
        "tempo": "mezza giornata",
        "lat": 43.67776,
        "lng": 4.63139,
        "consiglio": "Seguire il percorso Van Gogh tra i luoghi dipinti: in città però non c'è nessun suo quadro."
      },
      {
        "nome": "Nîmes",
        "testo": "Un'arena romana tra le meglio conservate al mondo, ancora usata per concerti e corride, e la Maison Carrée, tempio romano quasi intatto iscritto all'UNESCO nel 2023.",
        "come": "Treno da Avignone.",
        "quando": "Mattina.",
        "tempo": "mezza giornata",
        "costo": "Arena 11 €, Pass 3 Monuments 14,50 € (2026)",
        "orari": "Arena tutti i giorni: 9:30-17 a gennaio, novembre e dicembre; 9-18 a marzo e ottobre; 9-18:30 ad aprile e maggio; 9-19 a giugno e settembre; 8-21 a luglio e agosto. Ultimo ingresso un'ora prima.",
        "lat": 43.83489,
        "lng": 4.35962,
        "url": "https://www.arenes-nimes.com/",
        "consiglio": "Il biglietto unico 3 Monuments comprende arena, Maison Carrée e Tour Magne."
      },
      {
        "nome": "Les Baux-de-Provence e Carrières des Lumières",
        "testo": "Un villaggio e le rovine di un castello su uno sperone di roccia delle Alpilles. Sotto, nelle vecchie cave di pietra, le Carrières des Lumières proiettano su pareti alte quattordici metri grandi mostre immersive dedicate ai pittori.",
        "come": "In auto da Saint-Rémy o da Arles, circa 20-30 minuti.",
        "quando": "Le cave al mattino; il villaggio verso sera, quando partono i gruppi.",
        "tempo": "mezza giornata",
        "costo": "Carrières 16,50 €, pass con il Château des Baux 21 € (2026)",
        "orari": "Carrières aperte tutti i giorni: 10-18 a gennaio, novembre e dicembre; 9:30-18 a febbraio e marzo; 9:30-19 da aprile a giugno e a settembre e ottobre; 9-19:30 a luglio e agosto. Ultimo ingresso un'ora prima.",
        "lat": 43.74836,
        "lng": 4.79642,
        "url": "https://www.carrieres-lumieres.com/"
      },
      {
        "nome": "Saint-Rémy-de-Provence e Glanum",
        "testo": "Una cittadina delle Alpilles con il mercato del mercoledì e, appena fuori, Glanum: una città gallo-romana con terme, templi e case, e davanti il mausoleo e l'arco detti Les Antiques. A pochi passi c'è l'ospedale di Saint-Paul-de-Mausole, dove Van Gogh fu ricoverato.",
        "come": "In auto, circa 25 minuti da Avignone; Glanum è a 15 minuti a piedi dal centro.",
        "quando": "Mattina.",
        "tempo": "mezza giornata",
        "costo": "Glanum 9 €, gratis sotto i 26 anni (2026)",
        "lat": 43.77354,
        "lng": 4.83237,
        "url": "https://www.site-glanum.fr/"
      },
      {
        "nome": "Aix-en-Provence",
        "testo": "La città di Cézanne: il Cours Mirabeau con i platani e le fontane, i palazzi del Seicento e i mercati della mattina. Sopra la città, l'atelier des Lauves dove il pittore lavorò negli ultimi anni, e sullo sfondo la Montagne Sainte-Victoire.",
        "come": "Treno o bus da Marsiglia in circa 30-40 minuti; il centro si gira a piedi.",
        "quando": "La mattina, con il mercato.",
        "tempo": "mezza giornata",
        "lat": 43.52652,
        "lng": 5.44716,
        "consiglio": "L'atelier di Cézanne a novembre 2026 risulta temporaneamente chiuso: controllare la riapertura sul sito cezanne-en-provence.com."
      },
      {
        "nome": "Marsiglia: Vieux-Port, Le Panier e Notre-Dame de la Garde",
        "testo": "Il porto vecchio con il mercato del pesce al mattino, il quartiere del Panier con i vicoli in salita e, in cima alla collina, la basilica di Notre-Dame de la Garde, la «Bonne Mère», da cui si vede tutta la città e le isole del Frioul.",
        "come": "Metro fino a Vieux-Port; per la basilica c'è l'autobus dal Vieux-Port, oppure una salita a piedi di mezz'ora.",
        "quando": "Mercato del pesce di mattina, basilica al tramonto.",
        "tempo": "una giornata",
        "lat": 43.28374,
        "lng": 5.37124,
        "consiglio": "A Marsiglia l'auto conviene lasciarla in un parcheggio e muoversi a piedi, in metro o in tram."
      },
      {
        "nome": "MuCEM, Marsiglia",
        "testo": "Il museo delle civiltà del Mediterraneo, in un cubo rivestito da un merletto di cemento collegato da una passerella al Fort Saint-Jean. Le terrazze e i giardini del forte sono gratuiti e hanno una delle viste migliori sul porto.",
        "come": "A piedi dal Vieux-Port, in 10 minuti lungo il molo.",
        "quando": "Pomeriggio, fino al tramonto sulle terrazze.",
        "tempo": "2-3 ore",
        "costo": "11 € intero, 7,50 € ridotto; aree esterne gratuite e ingresso libero la prima domenica del mese (2026)",
        "orari": "10-18 tutti i giorni tranne il martedì; chiuso il 1 maggio e il 25 dicembre.",
        "lat": 43.29843,
        "lng": 5.36277,
        "url": "https://www.mucem.org/"
      },
      {
        "nome": "Calanques",
        "testo": "Il parco nazionale tra Marsiglia e Cassis: falesie calcaree bianche, pinete e insenature di acqua turchese, raggiungibili a piedi o dal mare. Sugiton, En-Vau e Port-Pin sono le più note.",
        "come": "A piedi da Luminy (bus da Marsiglia) per Sugiton, oppure da Cassis; in battello da Marsiglia o da Cassis.",
        "quando": "Primavera e autunno. D'estate il parco può chiudere i massicci per il rischio incendi: la decisione arriva il giorno prima.",
        "tempo": "mezza giornata o una giornata",
        "costo": "accesso gratuito; per Sugiton d'estate prenotazione gratuita obbligatoria",
        "orari": "Accesso del giorno sul sito della prefettura o sull'app Mes Calanques; per Sugiton la prenotazione apre tre giorni prima e si annulla da sola se il massiccio viene chiuso.",
        "lat": 43.21102,
        "lng": 5.45507,
        "url": "https://www.calanques-parcnational.fr/",
        "consiglio": "Partire presto, con acqua e scarpe da escursione: i sentieri sono ripidi e senza ombra."
      }
    ],
    programmi: [
      {
        "titolo": "1 giorno",
        "tappe": ["Palazzo dei Papi all'apertura", "Ponte Saint-Bénézet e mura di Avignone", "Pomeriggio al Pont du Gard, con il bagno nel Gardon d'estate"]
      },
      {
        "titolo": "2 giorni",
        "tappe": ["Giorno 1: Avignone e Palazzo dei Papi, Arles", "Giorno 2: Luberon e Roussillon"]
      },
      {
        "titolo": "3 giorni",
        "tappe": ["Giorno 1: Avignone e Arles", "Giorno 2: Luberon", "Giorno 3: Valensole e Gole del Verdon"]
      },
      {
        "titolo": "6 giorni",
        "tappe": ["Giorno 1: Avignone e Palazzo dei Papi", "Giorno 2: Pont du Gard e Nîmes", "Giorno 3: Arles, Les Baux e Saint-Rémy", "Giorno 4: Gordes, Sénanque e Roussillon", "Giorno 5: Valensole, Moustiers e Gole del Verdon", "Giorno 6: Marsiglia, MuCEM e Calanques"]
      }
    ],
    zone: [
      {
        "nome": "Avignone",
        "testo": "Centro murato con treni per Arles e Nîmes. A luglio, durante il Festival, i prezzi salgono molto.",
        "perChi": "chi non ha l'auto",
        "fascia": "80-170 €"
      },
      {
        "nome": "Luberon",
        "testo": "Mas e piccoli hotel; serve l'auto.",
        "perChi": "chi vuole i villaggi",
        "fascia": "120-300 €"
      },
      {
        "nome": "Arles",
        "testo": "Più economica di Avignone, con arena e mercati, e la Camargue a mezz'ora.",
        "perChi": "chi vuole una città a misura d'uomo",
        "fascia": "70-150 €"
      },
      {
        "nome": "Marsiglia e Cassis",
        "testo": "Marsiglia è una città vera, con metro e treni; Cassis è più piccola e più cara, comoda per i sentieri e le barche.",
        "perChi": "chi vuole il mare e le Calanques",
        "fascia": "80-200 €"
      }
    ],
    gite: [
      {
        "nome": "Camargue e Saintes-Maries-de-la-Mer",
        "testo": "Paludi, fenicotteri, cavalli bianchi e tori neri tra Arles e il mare. A Saintes-Maries, a fine maggio e a ottobre, ci sono i grandi pellegrinaggi.",
        "come": "In auto; il parco ornitologico di Pont de Gau è sulla strada.",
        "distanza": "circa 40 km da Arles"
      },
      {
        "nome": "Orange e Châteauneuf-du-Pape",
        "testo": "Il teatro romano di Orange conserva il muro di scena intero, alto 37 metri. A Châteauneuf, il vino rosso del Rodano meridionale nelle cantine del paese.",
        "come": "Treno regionale per Orange; per le cantine di Châteauneuf serve l'auto.",
        "distanza": "circa 30 km da Avignone"
      },
      {
        "nome": "Mont Ventoux",
        "testo": "Il «gigante di Provenza», 1.910 metri, con la cima bianca di pietre e la salita più famosa del ciclismo francese. In cima soffia spesso il mistral: portare una giacca.",
        "come": "In auto o in bici da Bédoin, Malaucène o Sault.",
        "distanza": "circa 1 ora da Avignone"
      },
      {
        "nome": "Cassis",
        "testo": "Un porto di pescatori sotto la falesia del Cap Canaille, da cui partono i battelli per le calanques e i sentieri per Port-Pin ed En-Vau. Il vino bianco locale ha una sua denominazione.",
        "come": "Treno fino alla stazione di Cassis e navetta, oppure in auto.",
        "distanza": "circa 30 km da Marsiglia"
      }
    ],
    faq: [
      {
        "domanda": "Quando fiorisce la lavanda in Provenza?",
        "risposta": "Indicativamente da metà giugno a metà luglio sull'altopiano di Valensole e da metà luglio a inizio agosto a Sault. Subito dopo si taglia, quindi conviene controllare lo stato della fioritura pochi giorni prima di partire."
      },
      {
        "domanda": "Quanti giorni servono per la Provenza?",
        "risposta": "Sei-otto giorni per vedere Avignone, i romani di Nîmes e Arles, il Luberon e il Verdon senza correre. Con tre giorni conviene scegliere una sola parte: o l'ovest dei papi e dei romani, o il Luberon e il Verdon."
      },
      {
        "domanda": "Dove conviene dormire in Provenza?",
        "risposta": "Su due basi: Avignone o Saint-Rémy per la parte occidentale, un villaggio del Luberon o Moustiers per l'interno. Chi non guida può stare ad Avignone o a Marsiglia e muoversi in treno."
      },
      {
        "domanda": "Serve l'auto in Provenza?",
        "risposta": "Sì, per tutto quello che non è una città: villaggi, lavanda, Verdon e Pont du Gard. Marsiglia e Aix hanno zone a basse emissioni dove serve la vignetta Crit'Air."
      },
      {
        "domanda": "Bisogna prenotare per le Calanques?",
        "risposta": "D'estate per Sugiton sì: la prenotazione è gratuita e apre tre giorni prima. Per tutto il parco va controllato ogni giorno se i massicci sono aperti, perché con il rischio incendi possono chiudere."
      },
      {
        "domanda": "Si può fare il bagno al Pont du Gard?",
        "risposta": "Sì, nel Gardon sotto le arcate, ma solo nelle zone indicate. Il parcheggio a pagamento comprende l'accesso al sito."
      }
    ],
    sapori: [
      {
        nome: "Ratatouille",
        testo: "Verdure stufate di stagione."
      },
      {
        nome: "Bouillabaisse",
        testo: "Zuppa di pesce di Marsiglia."
      },
      {
        nome: "Tapenade",
        testo: "Pasta di olive nere, capperi e acciughe."
      },
      {
        nome: "Rosé di Provenza",
        testo: "Il vino rosato simbolo della regione."
      }
    ],
    attenzioni: [
      "Nel Luberon in agosto il traffico e il parcheggio sono pesanti: arrivare presto.",
      "Il mistral può soffiare forte per giorni: portare una giacca.",
      "Nei campi di lavanda non entrare: sono proprietà private e le api sono molte."
    ],
    esperienzeSlugs: ['lavanda-provenza', 'gole-verdon', 'calanques-marsiglia', 'pont-du-gard'],
    tripSlugs: ['provenza-camargue'],
    imageAlt: 'Il villaggio di Gordes arroccato sulla collina con le case in pietra chiara e il castello in cima, Provenza',
    immagine: '/images/francia/provenza.jpg',
  },
  {
    slug: 'camargue',
    paeseSlug: 'francia',
    ordine: 9,
    nome: 'Camargue',
    tipologia: ['natura', 'fauna', 'tradizioni'],
    giorniConsigliati: '2-3 giorni',
    visitataPersonalmente: true,
    introduzione:
      'Il delta del Rodano: quasi mille chilometri quadrati di lagune salmastre, risaie, saline e praterie tra i due bracci del fiume e il mare. È il più grande delta fluviale dell\'Europa occidentale e non somiglia a nessun altro posto in Francia: piatto fino all\'orizzonte, con l\'acqua e la terra che si confondono e una luce bassissima.',
    percheAndarci:
      'È l\'unico sito di nidificazione regolare del fenicottero rosa in Francia. Ci sono cavalli bianchi e tori neri allevati allo stato semibrado da una comunità di mandriani che esiste ancora. Ed è uno dei pochi paesaggi europei dove si guida per venti chilometri senza vedere un rilievo.',
    cosaVedere: [
      'L\'**Étang de Vaccarès** e le lagune interne, il cuore della riserva',
      'I **fenicotteri rosa**, presenti tutto l\'anno e più numerosi in primavera ed estate; il parco ornitologico di Pont de Gau permette di vederli da vicino dalle passerelle',
      'I **cavalli camarguesi**, una razza antichissima: **nascono scuri e diventano bianchi tra i quattro e i sette anni**',
      'I **tori neri** allevati nelle *manades*, e i **gardians**, i mandriani a cavallo che li governano',
      '**Saintes-Maries-de-la-Mer**, il paese di mare con la chiesa fortificata, meta a fine maggio del **pellegrinaggio dei Rom e Sinti** per Sara la Nera',
      '**Aigues-Mortes**, la città murata fatta costruire da Luigi IX come porto d\'imbarco per le crociate, con le mura intatte e accanto le **saline rosa**',
      'Le **risaie**: la Camargue è la principale zona di coltivazione del riso in Francia',
    ],
    cosaFare: [
      'Una **passeggiata a cavallo** con i cavalli camarguesi, il modo tradizionale di entrare nelle zone dove le strade non arrivano (c\'è una scheda esperienza dedicata)',
      'Il **birdwatching** a Pont de Gau o lungo la digue à la mer, con i fenicotteri e centinaia di altre specie',
      'Girare la Camargue **in bicicletta**: è piatta e ha una rete di sterrati',
      'Vedere una **course camarguaise**, che con la corrida c\'entra poco: **il toro non viene ucciso**, e i *raseteurs* vestiti di bianco devono strappargli le coccarde dalle corna',
      'Salire sulle mura di **Aigues-Mortes** al tramonto, con le saline rosa sotto',
    ],
    doveDormire:
      '**Arles** è la base più pratica e più bella, a mezz\'ora dal cuore della Camargue e piena di storia romana. **Saintes-Maries-de-la-Mer** per stare dentro, con un\'offerta limitata e stagionale. **Aigues-Mortes** per il lato occidentale. Molte **manades** offrono alloggio in azienda, ed è il modo più coerente di dormire qui.',
    doveMangiare:
      'La cucina camarguese è particolare e molto locale: la **gardiane de taureau**, uno stufato di toro al vino rosso cotto per ore e servito con il **riso di Camargue**; il **riso rosso** integrale della zona; le **telline** raccolte sulla battigia; le **anguille**; e il **sale di Camargue** con la sua fleur de sel. Da bere i *vins de sable*, prodotti su suoli sabbiosi dove la fillossera non è mai arrivata.',
    comeArrivare: "In treno fino ad **Arles** o **Nîmes**, raggiungibili da Parigi con il TGV in tre-quattro ore, poi in auto: da Arles a Saintes-Maries-de-la-Mer ci sono circa quaranta minuti di strada. Aigues-Mortes ha una stazione regionale sulla linea da Nîmes. Gli aeroporti più vicini sono **Marsiglia**, a circa un'ora da Arles, **Nîmes** e **Montpellier**. Esistono bus da Arles per Saintes-Maries e Salin-de-Giraud, ma con poche corse: **per muoversi tra lagune, saline e manades serve l'auto o la bici**.",
    comeSpostarsi:
      '**Auto o bicicletta.** Le strade sono poche e dritte, e molte piste sono sterrate e chiuse al traffico. La bici va benissimo perché non c\'è un metro di dislivello, ma **il vento conta parecchio**: con il mistral, pedalare controvento sulla digue è durissimo.',
    periodoMigliore:
      '**aprile-maggio e settembre-ottobre.** In primavera ci sono la migrazione, i fenicotteri in piena attività e i fiori nelle praterie salmastre; in autunno la luce è migliore e non c\'è nessuno. **L\'estate ha due problemi seri: il caldo umido e le zanzare**, che in Camargue decidono se una serata all\'aperto si può fare o no. Repellente forte e maniche lunghe al tramonto.',
    costi: "Bassi. Gran parte della riserva è ad **accesso libero**, i sentieri e le strade panoramiche sono gratuiti, il parco ornitologico di Pont de Gau costa circa 8,50 € e le torri e le mura di Aigues-Mortes 9 €. La spesa principale sono le passeggiate a cavallo e le visite alle manades. Budget indicativo al giorno a persona, in doppia e senza noleggio auto: basso 60-90 €, medio 110-160 €, alto oltre 250 € in un mas di charme.",
    erroriDaEvitare: [
      '**Venire d\'estate senza repellente.** Le zanzare della Camargue hanno la fama che si meritano, e al tramonto rendono impraticabili le zone umide',
      'Aspettarsi paesaggi spettacolari: la Camargue è piattissima e va guardata da vicino (uccelli, luce, orizzonte). Chi cerca panorami resta deluso',
      'Confondere la **course camarguaise** con la corrida spagnola: nella prima il toro non viene ucciso. **Ad Arles e Nîmes, però, durante le ferias si tengono anche corride di tipo spagnolo**, ed è bene sapere per cosa si compra il biglietto',
      'Uscire dai sentieri nelle zone protette: gran parte della riserva è ad accesso regolato per proteggere la nidificazione',
      'Andare a Saintes-Maries a fine maggio senza sapere del pellegrinaggio: è un evento importante e il paese è pieno',
      'Guidare sulle piste sterrate con un\'auto bassa dopo la pioggia',
    ],
    miaEsperienza:
      'La Camargue è il posto che meno somiglia al resto della Francia, e quello che delude più facilmente chi arriva con le aspettative sbagliate. Non ci sono panorami. È piatta, l\'orizzonte è una linea continua, e da qualunque punto si vedono acqua, canne e cielo. Bisogna abbassare lo sguardo, e allora cominciano ad apparire le cose: i fenicotteri che filtrano il fango con il becco rovesciato all\'ingiù, una postura assurda da vedere; i cavalli bianchi in gruppo nell\'acqua bassa; gli aironi; e al tramonto una quantità di uccelli che si spostano tutti insieme. Poi c\'è la gente. I gardians non sono una messinscena per turisti: sono mandriani che governano a cavallo, con un tridente, tori semibradi, e il mestiere esiste ancora perché esiste ancora l\'allevamento. Una course camarguaise in un\'arena di paese, dove il toro non si uccide e la folla applaude l\'animale più del raseteur, è il modo più diretto per capire che qui il rapporto con quegli animali è diverso da come lo si immagina. E una nota pratica che vale più di molte altre: d\'estate, dopo il tramonto, le zanzare sono un problema serio, non una battuta.',
    luoghi: [
      {
        nome: "Parc ornithologique de Pont de Gau",
        testo: "Un parco con stagni e sentieri dove si vedono da vicino i fenicotteri rosa, aironi e cicogne. È un buon punto per capire la zona prima di uscire sui sentieri.",
        come: "In auto da Saintes-Maries-de-la-Mer, a pochi minuti.",
        quando: "Mattina presto o tardo pomeriggio, con la luce più bella.",
        tempo: "2 ore",
        costo: "8,50 € (2026)",
        orari: "Aperto tutti i giorni; accoglienza 10-17, visita libera fino al tramonto",
        lat: 43.4909,
        lng: 4.4072,
        url: "https://www.parcornithologique.com/",
        consiglio: "Portare un binocolo e repellente per le zanzare.",
      },
      {
        nome: "Saintes-Maries-de-la-Mer",
        testo: "Il paese di mare con la chiesa fortificata, meta a fine maggio del pellegrinaggio dei Rom per Sara la Nera. Le spiagge sono lunghe e sabbiose.",
        come: "In auto da Arles, attraverso la Camargue, in circa quaranta minuti.",
        quando: "Fine maggio per il pellegrinaggio; estate per le spiagge.",
        tempo: "mezza giornata",
        costo: "Paese e chiesa liberi",
        lat: 43.4528,
        lng: 4.4286,
        consiglio: "Evitare il weekend del pellegrinaggio se si cerca calma.",
      },
      {
        nome: "Aigues-Mortes",
        testo: "La città murata voluta da Luigi IX come porto per le crociate, con mura intatte e la Tour de Constance. Accanto ci sono le saline rosa.",
        come: "Treno e bus da Nîmes o Montpellier, o auto.",
        quando: "Mattina.",
        tempo: "mezza giornata",
        costo: "Torri e mura 9 €, gratis sotto i 26 anni per i residenti UE (2026); città libera",
        lat: 43.5685,
        lng: 4.1897,
        url: "https://www.aigues-mortes-monument.fr/",
        consiglio: "Percorrere il camminamento sulle mura al tramonto.",
      },
      {
        nome: "Cavalli e tori delle manades",
        testo: "I cavalli bianchi camarguesi e i tori neri allevati allo stato brado, con i gardian a cavallo. Si visitano le fattorie con passeggiate a cavallo.",
        come: "Prenotare una visita in una manade della zona.",
        quando: "Primavera, autunno.",
        tempo: "2 ore",
        consiglio: "Scegliere fattorie che rispettano gli animali e non fanno spettacoli forzati.",
      },
      {
        nome: "Étang de Vaccarès e La Capelière",
        testo: "La laguna più grande della Camargue, cuore della Riserva nazionale. Alla Capelière, centro della riserva sulla sponda orientale, un breve sentiero porta a capanni di osservazione sulle paludi.",
        come: "In auto da Arles in circa 40 minuti, per la D36 verso Salin-de-Giraud.",
        quando: "Primavera e autunno per la migrazione; mattina presto.",
        tempo: "2 ore",
        costo: "7 € (2026)",
        lat: 43.5355,
        lng: 4.6445,
        consiglio: "Il percorso è piano e corto: portare il binocolo più che le scarpe da trekking.",
      },
      {
        nome: "Salin-de-Giraud e le saline",
        testo: "Il paese costruito dalle compagnie del sale, con le case operaie in mattoni, e intorno le vasche rosa e le montagne di sale bianco. Dal belvedere sulle saline si vede tutta la distesa.",
        come: "In auto da Arles in circa 45 minuti, per la D36.",
        quando: "Estate e inizio autunno, quando le vasche sono più rosa.",
        tempo: "1-2 ore",
        costo: "Belvedere libero",
        lat: 43.415,
        lng: 4.7336,
      },
      {
        nome: "Domaine de la Palissade",
        testo: "L'unica zona della Camargue fuori dalle dighe, dove il Rodano e il mare si mescolano ancora liberamente. Sentieri tra lagune, sansouires e praterie salmastre, con passeggiate a cavallo.",
        come: "In auto da Salin-de-Giraud, una decina di minuti verso la foce del Rodano.",
        quando: "Primavera e autunno; d'estate solo al mattino presto.",
        tempo: "2-3 ore",
        lat: 43.3759,
        lng: 4.8105,
      },
      {
        nome: "Plage de Piémanson",
        testo: "Una spiaggia selvaggia di sabbia lunga chilometri alla foce del Grand Rhône, senza costruzioni. È il mare della Camargue nella sua forma più spoglia.",
        come: "In auto da Salin-de-Giraud, circa un quarto d'ora sulla strada delle saline.",
        quando: "Giugno e settembre; con il mistral il vento è fortissimo.",
        tempo: "mezza giornata",
        costo: "Libera",
        lat: 43.3398,
        lng: 4.814,
        consiglio: "Non ci sono servizi: portare acqua, ombra e repellente.",
      },
      {
        nome: "Digue à la mer e faro della Gacholle",
        testo: "Una diga di terra lunga chilometri tra lagune e mare, chiusa alle auto, che si percorre a piedi o in bici. A metà il piccolo faro della Gacholle ha un punto di osservazione sugli uccelli.",
        come: "Da Saintes-Maries in bici, oppure in auto fino al parcheggio della Gacholle e poi a piedi.",
        quando: "Mattina, prima del caldo e del vento.",
        tempo: "mezza giornata",
        costo: "Libera",
        lat: 43.4547,
        lng: 4.5703,
        consiglio: "Controllare la direzione del vento: il ritorno controvento in bici è duro.",
      },
      {
        nome: "Musée de la Camargue",
        testo: "Il museo del Parco naturale regionale in un vecchio ovile, il Mas du Pont de Rousty, racconta la vita dei mandriani, delle saline e delle risaie. Dal museo parte un sentiero tra i campi.",
        come: "In auto da Arles, circa 10 km sulla D570 verso Saintes-Maries.",
        quando: "All'inizio del viaggio, per capire il territorio.",
        tempo: "1,5-2 ore",
        orari: "Aprile-settembre tutti i giorni 9-18; ottobre tutti i giorni 10-17; negli altri mesi lunedì-venerdì 10-17; chiuso 1° gennaio, 1° maggio e 25 dicembre",
        lat: 43.6233,
        lng: 4.5269,
        url: "https://www.museedelacamargue.com/",
      },
      {
        nome: "Saline di Aigues-Mortes",
        testo: "Le vasche rosa a sud della città murata, dove il sale si raccoglie da secoli. Il colore viene da un'alga microscopica e da piccoli crostacei che vivono nell'acqua salata.",
        come: "Ingresso a pochi minuti dalle mura; visita con trenino o in bici, a seconda della stagione.",
        quando: "Da fine estate a inizio autunno, durante la raccolta.",
        tempo: "1,5 ore",
        lat: 43.5577,
        lng: 4.1833,
      },
      {
        nome: "Tour Carbonnière",
        testo: "Una torre di guardia del Duecento sull'unica strada che portava ad Aigues-Mortes attraverso le paludi. Dalla terrazza si vedono le lagune fino al mare.",
        come: "In auto da Aigues-Mortes, pochi chilometri sulla D58.",
        quando: "Tramonto.",
        tempo: "30 minuti",
        lat: 43.5921,
        lng: 4.2094,
      },
    ],
    programmi: [
      {
        titolo: "1 giorno",
        tappe: [
          "Pont de Gau al mattino",
          "Pranzo a Saintes-Maries-de-la-Mer",
          "Passeggiata a cavallo nel pomeriggio",
          "Aigues-Mortes al tramonto",
        ],
      },
      {
        titolo: "2 giorni",
        tappe: [
          "Giorno 1: Musée de la Camargue, Pont de Gau e Saintes-Maries, cavallo al tramonto",
          "Giorno 2: Aigues-Mortes con le mura e le saline, Tour Carbonnière",
        ],
      },
      {
        titolo: "3 giorni",
        tappe: [
          "Giorno 1: Arles, Musée de la Camargue e La Capelière sul Vaccarès",
          "Giorno 2: Saintes-Maries, Pont de Gau e la digue à la mer in bici",
          "Giorno 3: Salin-de-Giraud, la Palissade e la spiaggia di Piémanson",
        ],
      },
    ],
    zone: [
      {
        nome: "Arles",
        perChi: "chi vuole un centro",
        testo: "Base per la Camargue e per la Provenza, con monumenti romani, ristoranti e treni.",
      },
      {
        nome: "Saintes-Maries-de-la-Mer",
        perChi: "chi vuole il mare",
        testo: "Alloggi sulla spiaggia; affollata nel weekend del pellegrinaggio.",
      },
      {
        nome: "Aigues-Mortes",
        perChi: "chi cerca la città murata",
        testo: "Mura e saline; più tranquilla la sera. Comoda per Montpellier e Nîmes.",
      },
      {
        nome: "Mas e manades",
        perChi: "chi vuole dormire dentro la Camargue",
        testo: "Fattorie con camere tra le praterie, spesso con cavalli e tori; serve l'auto.",
      },
    ],
    gite: [
      {
        nome: "Nîmes",
        distanza: "circa 45 minuti da Aigues-Mortes",
        come: "In auto o in treno regionale da Aigues-Mortes.",
        testo: "L'arena romana meglio conservata, la Maison Carrée e la Tour Magne. Un pass unico per i tre monumenti costa circa 14,50 €.",
      },
      {
        nome: "Les Baux-de-Provence",
        distanza: "circa 30 minuti da Arles",
        come: "In auto; parcheggi a pagamento sotto il paese.",
        testo: "Il borgo su uno sperone delle Alpilles con il castello in rovina, e sotto le Carrières des Lumières, una cava di calcare usata per proiezioni d'arte.",
      },
      {
        nome: "Montpellier",
        distanza: "circa 40 minuti da Aigues-Mortes",
        come: "In auto o in treno via Nîmes; il centro storico si gira a piedi e in tram.",
        testo: "Una città universitaria viva, con il centro medievale dell'Écusson, la piazza della Comédie e il Musée Fabre.",
      },
    ],
    sapori: [
      {
        nome: "Taureau de Camargue",
        testo: "Carne di toro in umido, con riso rosso."
      },
      {
        nome: "Riso di Camargue",
        testo: "Riso locale, anche rosso."
      },
      {
        nome: "Fleur de sel",
        testo: "Sale delle saline di Aigues-Mortes."
      }
    ],
    attenzioni: [
      "Le zanzare sono molte da maggio a settembre: repellente e maniche lunghe la sera.",
      "Non avvicinarsi ai tori e ai cavalli sul sentiero: sono animali semiselvatici.",
      "Non uscire dai sentieri nelle zone di riserva naturale."
    ],
    faq: [
      {
        domanda: "Dove si vedono i fenicotteri in Camargue?",
        risposta: "Quasi ovunque ci sia acqua bassa, tutto l'anno. Il punto più facile è il parco ornitologico di Pont de Gau, vicino a Saintes-Maries, dove si avvicinano alle passerelle; molti si vedono anche dalla strada lungo il Vaccarès e intorno alle saline.",
      },
      {
        domanda: "Quanti giorni servono per la Camargue?",
        risposta: "Uno basta per Pont de Gau, Saintes-Maries e Aigues-Mortes. Con due o tre si aggiungono il Vaccarès, Salin-de-Giraud, la digue à la mer in bici e una passeggiata a cavallo senza fretta.",
      },
      {
        domanda: "Le zanzare sono davvero un problema?",
        risposta: "Sì, soprattutto da maggio a settembre e dopo il tramonto. Repellente forte, maniche lunghe e pantaloni la sera; con il mistral calano molto.",
      },
      {
        domanda: "La course camarguaise è come la corrida?",
        risposta: "No: nella course camarguaise il toro non viene ucciso, e i raseteurs devono strappargli le coccarde dalle corna. Ad Arles e Nîmes durante le ferias si tengono però anche corride di tipo spagnolo.",
      },
      {
        domanda: "Si può girare la Camargue in bicicletta?",
        risposta: "Sì, è piatta e ha piste sterrate chiuse al traffico come la digue à la mer. Il vento però conta molto: con il mistral pedalare controvento è faticoso, e conviene partire contro vento per tornare con il vento alle spalle.",
      },
      {
        domanda: "Qual è il periodo migliore per andare in Camargue?",
        risposta: "Aprile-maggio e settembre-ottobre: migrazioni, luce bella, meno zanzare e meno caldo. A fine maggio Saintes-Maries si riempie per il pellegrinaggio.",
      },
    ],
    esperienzeSlugs: ['camargue-a-cavallo', 'fenicotteri-camargue', 'aigues-mortes'],
    tripSlugs: ['provenza-camargue'],
    imageAlt: 'Cavalli bianchi della Camargue al pascolo tra le canne della palude, con uno stormo di fenicotteri in volo',
    immagine: '/images/francia/camargue.jpg',
  },
  {
    slug: 'occitania',
    paeseSlug: 'francia',
    ordine: 10,
    nome: 'Occitania e Linguadoca',
    tipologia: ['storia', 'borghi', 'paesaggi'],
    giorniConsigliati: '5-7 giorni',
    visitataPersonalmente: true,
    introduzione:
      'Il sud che quasi nessun turista internazionale percorre: la città fortificata più grande d\'Europa, un canale del Seicento iscritto all\'UNESCO, i castelli catari arroccati su speroni impossibili, la cattedrale in mattoni più grande del mondo e un viadotto autostradale che è il ponte più alto del pianeta.',
    percheAndarci:
      'È il contrappeso della Provenza: stessi paesaggi mediterranei, stesso sole, un terzo dei prezzi e un decimo della gente. E la storia catara, una crociata bandita contro cristiani dello stesso paese, è una delle vicende più dure del medioevo europeo, e la si visita camminando su rocce a mille metri.',
    cosaVedere: [
      '**Carcassonne**, la cité fortificata: cinquantadue torri e doppia cinta muraria, restaurata nell\'Ottocento da Viollet-le-Duc con criteri molto discussi, e proprio per questo un documento di cosa volesse dire «restaurare» nel XIX secolo',
      'Il **Canal du Midi**, patrimonio UNESCO: oltre duecento chilometri scavati nel Seicento per collegare l\'Atlantico al Mediterraneo, con i platani sulle sponde e le **scale di chiuse di Fonseranes**',
      'I **castelli catari** (Quéribus, Peyrepertuse, Montségur), arroccati su creste calcaree a centinaia di metri: furono gli ultimi rifugi di una comunità religiosa sterminata dalla crociata albigese',
      '**Albi**, con la **cattedrale di Sainte-Cécile**, la più grande chiesa in mattoni del mondo, che da fuori sembra una fortezza, e il museo dedicato a **Toulouse-Lautrec**, che qui è nato',
      '**Tolosa**, la ville rose, con la basilica di Saint-Sernin, la più grande chiesa romanica conservata d\'Europa',
      '**Collioure** sulla costa catalana, il porto dove **Matisse e Derain** inventarono il fauvismo in un\'estate',
      'Il **viadotto di Millau**, il ponte più alto del mondo per altezza dei piloni, e sotto le **Gorges du Tarn**',
      'Le **Cévennes** e il **Causse**, altopiani calcarei iscritti all\'UNESCO come paesaggio dell\'agropastorizia mediterranea',
    ],
    cosaFare: [
      'Salire a un **castello cataro**: vuol dire sempre mezz\'ora o un\'ora di sentiero ripido (c\'è una scheda esperienza dedicata)',
      'Navigare o pedalare lungo il **Canal du Midi**, che ha una ciclabile sull\'alzaia',
      'Vedere **Carcassonne di sera**, quando i pullman sono ripartiti e le mura sono illuminate',
      'Attraversare il **viadotto di Millau** e poi guardarlo dal basso, dalle gole',
      'Mangiare un **cassoulet** dove è nato, e dove si discute da secoli su quale città lo faccia meglio',
    ],
    doveDormire:
      '**Carcassonne**, meglio nella città bassa, molto più economica, a venti minuti a piedi dalla cité. **Narbonne o Béziers** per il canale e la costa. **Albi** per il nord. **Millau** per le gole. I prezzi sono tra i più bassi del sud della Francia.',
    doveMangiare:
      'Il piatto simbolo è il **cassoulet**: fagioli bianchi, cotenna, salsiccia e confit, cotti lentamente in un recipiente di terracotta. Tre città rivendicano la ricetta giusta, e la polemica dura da sempre. Poi il **confit de canard**, il **foie gras**, il **Roquefort**, che si affina nelle grotte del paese omonimo e si può visitare, e le **ostriche di Bouzigues** dallo stagno di Thau. Da bere, i vini della **Linguadoca**, la più vasta area vinicola di Francia per superficie, e sulla costa catalana il **Banyuls** dolce.',
    comeArrivare: "Alta velocità e treni per **Tolosa**, **Carcassonne**, **Narbonne**, **Béziers** e **Montpellier**: da Parigi Montpellier è a tre ore e mezza di TGV, Tolosa a circa quattro e mezza; tra Tolosa e Narbonne i treni regionali passano da Carcassonne in un'ora. Aeroporti a Tolosa, Montpellier, Carcassonne e Perpignano, con voli low cost anche dall'Italia. Dalla costa ligure in auto si arriva a Montpellier in circa sei ore. **Per i castelli catari, le gole del Tarn e i causse serve l'auto**.",
    comeSpostarsi:
      '**Auto.** I castelli catari sono sparsi su strade di montagna lente. Il canale si percorre in bici o con una barca a noleggio, una formula molto diffusa che non richiede la patente nautica.',
    periodoMigliore:
      '**maggio-giugno e settembre-ottobre.** L\'estate nell\'interno è molto calda, e i castelli catari, senza ombra, diventano faticosi. In agosto la costa è affollata, ma molto meno di quella provenzale. L\'inverno è mite sulla costa e freddo sui causse.',
    costi: "Tra i più bassi del sud della Francia: alloggi, ristoranti e ingressi costano parecchio meno che in Provenza e in Costa Azzurra. I castelli catari hanno biglietti di pochi euro (Quéribus 9 €), il castello comtale di Carcassonne costa 13-19 € secondo la stagione, e l'alzaia del Canal du Midi è gratuita. Budget indicativo al giorno a persona, in doppia e senza noleggio auto: basso 60-90 €, medio 110-160 €, alto oltre 250 €.",
    erroriDaEvitare: [
      'Vedere Carcassonne solo di giorno: **nelle ore centrali la cité è un flusso continuo**, la sera è vuota e illuminata',
      'Sottovalutare i castelli catari: si arriva in auto a un parcheggio e poi **si sale a piedi**, spesso su forte pendenza, con vento forte in cima',
      'Andarci in luglio e agosto senza acqua e cappello: sono creste calcaree senza un albero',
      'Trattare l\'Occitania come una Provenza economica: ha una storia propria e una lingua che dà il nome alla regione',
      'Ignorare il Canal du Midi perché «è un canale»: è un\'opera idraulica del Seicento con una soluzione tecnica per ogni dislivello, e percorrerlo in bici è una delle cose migliori del sud',
    ],
    miaEsperienza:
      'L\'Occitania risponde a una domanda che quasi nessuno si fa: dove andare nel sud della Francia quando la Provenza è piena e cara. I paesaggi sono gli stessi (calcare, vigne, cipressi, luce), i prezzi un terzo e i turisti quasi assenti. Però quello che mi è rimasto è la storia catara, più del risparmio. Si sale a Peyrepertuse o a Quéribus, castelli costruiti su creste calcaree strettissime a centinaia di metri d\'altezza, con un vento che non smette mai, e sotto c\'è una valle vuota. Lassù, nel Duecento, si rifugiò una comunità religiosa contro cui il papato bandì una crociata: contro cristiani dello stesso paese, non contro musulmani. La campagna durò vent\'anni e finì con uno sterminio. Di quella gente sono rimasti solo queste rocce e i nomi dei luoghi. In Italia questa storia non si studia; qui è dappertutto, nei cartelli, nei musei di paese, nelle insegne. Carcassonne, al contrario, va presa per quello che è: un restauro ottocentesco molto discusso, che ha inventato tetti a punta che probabilmente non erano mai esistiti. Impressiona comunque, e la sera, quando i pullman sono ripartiti, si cammina tra le due cinte murarie senza incontrare nessuno.',
    luoghi: [
      {
        nome: "Carcassonne",
        testo: "La cité fortificata: cinquantadue torri e doppia cinta di mura, restaurata nell'Ottocento da Viollet-le-Duc con criteri molto discussi. Dentro ci sono vicoli, botteghe e il castello.",
        come: "Treno diretto da Tolosa. Dalla stazione, nella città bassa, si sale alla cité a piedi attraversando il fiume.",
        quando: "Sera o primo mattino, quando le comitive sono assenti.",
        tempo: "mezza giornata",
        costo: "Castello comtale e camminamenti delle mura: 19 € fino al 30 settembre, 13 € da ottobre a marzo (2026). La cité e le strade sono libere.",
        lat: 43.2067,
        lng: 2.3636,
        url: "https://www.remparts-carcassonne.fr/",
        consiglio: "Camminare lungo la cinta esterna è gratuito e dà una buona idea della struttura.",
      },
      {
        nome: "Canal du Midi",
        testo: "Un canale seicentesco di 240 km che collega la Garonna, a Tolosa, al Mediterraneo; insieme al canale della Garonna unisce l'Atlantico al Mediterraneo. Patrimonio UNESCO, con platani sulle rive. Al Seuil de Naurouze, il punto più alto, un obelisco ricorda Pierre-Paul Riquet, che lo progettò.",
        come: "A piedi o in bici lungo l'alzaia; barche a noleggio da Carcassonne o Castelnaudary.",
        quando: "Primavera e autunno.",
        tempo: "mezza giornata",
        costo: "Alzaia libera",
        lat: 43.3517,
        lng: 1.8226,
        consiglio: "L'alzaia è pianeggiante e adatta alla bici.",
      },
      {
        nome: "Écluses de Fonseranes",
        testo: "Una scala di otto bacini e nove porte che fa superare al Canal du Midi un dislivello di oltre venti metri sotto Béziers. Dall'alto si vede la cattedrale di Saint-Nazaire sulla collina.",
        come: "A piedi o in bici dal centro di Béziers, circa mezz'ora; parcheggio accanto alle chiuse.",
        quando: "Da primavera ad autunno, quando passano le barche.",
        tempo: "1 ora",
        costo: "Libero",
        lat: 43.3308,
        lng: 3.2001,
        consiglio: "Sedersi a guardare una barca che sale tutta la scala dà l'idea dell'ingegneria del Seicento.",
      },
      {
        nome: "Peyrepertuse",
        testo: "Il più grande dei castelli catari, lungo trecento metri su una cresta calcarea a quasi ottocento metri d'altezza. Dalla parte alta, il castello di San Jordi, si vedono i Pirenei e il mare.",
        come: "In auto da Carcassonne in circa un'ora e mezza, fino al parcheggio sopra Duilhac; poi una salita a piedi ripida di una ventina di minuti.",
        quando: "Mattina; il vento è forte e non c'è ombra.",
        tempo: "2-3 ore",
        orari: "Aperto tutti i giorni tutto l'anno, tranne il 24, 25 e 31 dicembre e il 1° gennaio",
        lat: 42.8708,
        lng: 2.5554,
        url: "https://www.peyrepertuse.com/",
        consiglio: "Portare acqua, cappello e scarpe da trekking.",
      },
      {
        nome: "Quéribus",
        testo: "L'ultimo rifugio cataro, caduto nel 1255, su un picco isolato a più di settecento metri. La sala del pilastro, con una volta gotica a raggiera, è la parte meglio conservata.",
        come: "In auto da Peyrepertuse in circa 20 minuti, via Cucugnan; dal parcheggio si sale in un quarto d'ora.",
        quando: "Mattina o tardo pomeriggio; evitare le ore centrali d'estate.",
        tempo: "1,5 ore",
        costo: "9 € (2026)",
        orari: "Aprile-ottobre 9.30-18.15, luglio-agosto 9-19.45; febbraio, marzo, novembre e dicembre 10-16.30; chiuso gran parte di gennaio",
        lat: 42.8368,
        lng: 2.6214,
        url: "https://www.cucugnan.fr/en/opening-hours-and-tickets-of-admission/",
      },
      {
        nome: "Montségur",
        testo: "Il castello sul pog, un picco a più di mille metri nell'Ariège, dove nel 1244 l'assedio finì con il rogo di oltre duecento catari. La salita è la più dura dei castelli catari, e il silenzio in cima pesa.",
        come: "In auto da Carcassonne in circa un'ora e mezza; dal parcheggio sotto il pog circa mezz'ora-tre quarti d'ora di salita.",
        quando: "Da primavera ad autunno; d'inverno il sentiero può essere ghiacciato.",
        tempo: "2-3 ore",
        lat: 42.8756,
        lng: 1.8325,
        url: "https://www.montsegur.fr/",
        consiglio: "Il museo nel paese di Montségur espone i reperti degli scavi del castello.",
      },
      {
        nome: "Albi",
        testo: "La cattedrale di Sainte-Cécile, considerata il più grande edificio in mattoni del mondo, che dall'esterno sembra una fortezza. Nel palazzo della Berbie c'è il museo Toulouse-Lautrec.",
        come: "Treno da Tolosa in circa un'ora.",
        quando: "Mattina.",
        tempo: "mezza giornata",
        costo: "Giardini e terrazza del palazzo della Berbie liberi",
        orari: "Museo Toulouse-Lautrec: giugno-settembre 10-18, ottobre-maggio 10-12.30 e 14-18",
        lat: 43.9285,
        lng: 2.1429,
        url: "https://www.musee-toulouse-lautrec.com/",
        consiglio: "All'interno guardare il Giudizio finale affrescato.",
      },
      {
        nome: "Tolosa",
        testo: "La «ville rose» di mattoni, con la basilica di Saint-Sernin, una delle più grandi chiese romaniche conservate d'Europa, e la piazza del Capitole.",
        come: "Aeroporto e treni da tutta la Francia; metro e tram dall'aeroporto e dalla stazione Matabiau.",
        quando: "Mattina o sera.",
        tempo: "1 giorno",
        costo: "Basilica di Saint-Sernin a ingresso libero",
        lat: 43.6085,
        lng: 1.4421,
        consiglio: "Il mercato Victor Hugo al mattino è una buona colazione.",
      },
      {
        nome: "Narbonne",
        testo: "Una delle prime colonie romane fuori dall'Italia, con un tratto della via Domizia scoperto in mezzo alla piazza del municipio e il palazzo degli Arcivescovi. Il museo Narbo Via raccoglie centinaia di stele e iscrizioni romane in una parete a vista.",
        come: "Treno da Carcassonne o Montpellier; il centro si gira a piedi lungo il canale della Robine.",
        quando: "Tutto l'anno; mattina per le Halles.",
        tempo: "mezza giornata",
        lat: 43.1789,
        lng: 3.0191,
        url: "https://narbovia.fr/",
      },
      {
        nome: "Minerve",
        testo: "Un villaggio arroccato su uno sperone tra due gole, dove nel 1210 la crociata bruciò centoquaranta catari. Sotto il paese i fiumi hanno scavato ponti naturali nella roccia.",
        come: "In auto da Carcassonne o Narbonne in circa un'ora; parcheggio fuori dal paese, che è pedonale.",
        quando: "Primavera e autunno; d'estate i ponti naturali si visitano a piedi quando il fiume è secco.",
        tempo: "2 ore",
        costo: "Paese libero, parcheggio a pagamento",
        lat: 43.3547,
        lng: 2.7472,
      },
      {
        nome: "Collioure",
        testo: "Il porto catalano dove all'inizio del Novecento dipinsero i pittori fauve, tra cui Matisse e Derain, con il castello sul mare.",
        come: "Treno da Perpignan.",
        quando: "Primavera e autunno.",
        tempo: "mezza giornata",
        costo: "Paese e percorso dei pittori liberi",
        lat: 42.5267,
        lng: 3.0814,
        consiglio: "Seguire il percorso dei pittori con le riproduzioni dei quadri.",
      },
      {
        nome: "Viadotto di Millau",
        testo: "Il ponte strallato di Norman Foster che porta l'autostrada A75 sopra la valle del Tarn, con il pilone più alto del mondo. Sette piloni, quasi due chilometri e mezzo di impalcato, spesso sopra le nuvole al mattino.",
        come: "Attraversandolo sull'A75 (a pedaggio), oppure dall'area di sosta del viadotto, a nord, con un sentiero panoramico; dal basso si guarda dalla strada per Peyre.",
        quando: "Mattina presto, quando la nebbia resta nella valle.",
        tempo: "1 ora",
        costo: "Area di sosta e belvedere liberi; il transito sul viadotto è a pedaggio",
        lat: 44.0872,
        lng: 3.0208,
        consiglio: "Il villaggio di Peyre, scavato nella falesia sotto il ponte, dà l'inquadratura migliore.",
      },
      {
        nome: "Roquefort-sur-Soulzon",
        testo: "Il paese costruito contro la falesia del Combalou, dove le grotte naturali attraversate da correnti d'aria, le fleurines, affinano il Roquefort. Diverse cantine si visitano con degustazione.",
        come: "In auto da Millau in circa mezz'ora.",
        quando: "Tutto l'anno; in estate le visite sono più frequenti.",
        tempo: "2 ore",
        lat: 43.9749,
        lng: 2.992,
        consiglio: "Nelle grotte la temperatura è intorno ai dieci gradi anche d'estate.",
      },
      {
        nome: "Gole del Tarn e Sainte-Énimie",
        testo: "Un canyon lungo una cinquantina di chilometri tra il Causse Méjean e il Causse de Sauveterre, con pareti di calcare e villaggi di pietra sul fiume. Sainte-Énimie, aggrappata a un'ansa, è il borgo più bello.",
        come: "In auto da Millau in circa un'ora e mezza; canoa a noleggio a Sainte-Énimie o a La Malène.",
        quando: "Maggio-giugno e settembre; in agosto la strada e il fiume sono affollati.",
        tempo: "1 giorno",
        costo: "Villaggi e strada delle gole liberi",
        lat: 44.3675,
        lng: 3.4119,
        consiglio: "Scendere un tratto in canoa fa vedere le gole dal punto giusto.",
      },
      {
        nome: "Cirque de Navacelles",
        testo: "Un meandro abbandonato dalla Vis, profondo trecento metri, con il villaggio sul fondo e una cascata. È il paesaggio simbolo dei causse iscritti all'UNESCO.",
        come: "In auto da Montpellier in circa un'ora e mezza; belvedere sul bordo del causse, poi una strada a tornanti scende al villaggio.",
        quando: "Primavera e autunno; mattina per la luce.",
        tempo: "mezza giornata",
        costo: "Belvedere libero",
        lat: 43.893,
        lng: 3.5101,
        consiglio: "Un sentiero ripido scende al villaggio dal belvedere: la risalita è faticosa.",
      },
    ],
    programmi: [
      {
        titolo: "2 giorni",
        tappe: [
          "Giorno 1: Carcassonne e Canal du Midi",
          "Giorno 2: castelli catari, Peyrepertuse e Quéribus",
        ],
      },
      {
        titolo: "3 giorni",
        tappe: [
          "Giorno 1: Tolosa",
          "Giorno 2: Albi e Carcassonne",
          "Giorno 3: Castelli catari e Collioure",
        ],
      },
      {
        titolo: "7 giorni",
        tappe: [
          "Giorno 1: Tolosa",
          "Giorno 2: Albi, poi Millau",
          "Giorno 3: gole del Tarn e Roquefort",
          "Giorno 4: Cirque de Navacelles, poi Béziers e le chiuse di Fonseranes",
          "Giorno 5: Narbonne e Minerve",
          "Giorno 6: Peyrepertuse e Quéribus",
          "Giorno 7: Carcassonne la sera",
        ],
      },
    ],
    zone: [
      {
        nome: "Carcassonne",
        perChi: "chi cerca il centro",
        testo: "Alloggi nella Bastide o nella cité; la sera la cité è tranquilla. La città bassa costa meno ed è a venti minuti a piedi.",
      },
      {
        nome: "Tolosa",
        perChi: "chi usa i treni",
        testo: "Città grande, molto vitale, con aeroporto.",
      },
      {
        nome: "Narbonne o Béziers",
        perChi: "chi vuole canale e costa",
        testo: "Città medie sul Canal du Midi, comode per Minerve, Fonseranes e il mare.",
      },
      {
        nome: "Collioure",
        perChi: "chi vuole il mare",
        testo: "Piccolo porto sul Mediterraneo, un po' più caro.",
      },
    ],
    gite: [
      {
        nome: "Lagrasse",
        distanza: "circa 45 minuti da Carcassonne",
        come: "In auto per le Corbières; parcheggio fuori dal paese.",
        testo: "Un borgo medievale sull'Orbieu con il ponte vecchio, le case di pietra e una grande abbazia benedettina dall'altra parte del fiume.",
      },
      {
        nome: "Cordes-sur-Ciel",
        distanza: "circa 30 minuti da Albi",
        come: "In auto; dal parcheggio basso si sale a piedi.",
        testo: "Una bastide del Duecento in cima a una collina, con le case gotiche dei mercanti lungo la strada principale e la vista sulla valle del Cérou.",
      },
      {
        nome: "Sète",
        distanza: "circa 30 minuti da Béziers",
        come: "In treno o in auto lungo la costa.",
        testo: "Il porto di pesca sui canali tra il mare e lo stagno di Thau, con le ostriche di Bouzigues, la tielle (torta di polpo) e il cimitero marino dove è sepolto Paul Valéry.",
      },
    ],
    sapori: [
      {
        nome: "Cassoulet",
        testo: "Fagioli bianchi con anatra e salsiccia, il piatto di Castelnaudary."
      },
      {
        nome: "Foie gras",
        testo: "Fegato grasso d'oca o anatra."
      },
      {
        nome: "Fougasse",
        testo: "Pane con ciccioli o formaggio."
      },
      {
        nome: "Vini della Linguadoca",
        testo: "Rossi e rosati economici e buoni, da cantine locali."
      }
    ],
    attenzioni: [
      "Il vento (tramontana, cers) è forte ai castelli catari: portare una giacca.",
      "In piena estate il caldo è pesante: andare al mattino.",
      "Il parcheggio nella cité di Carcassonne è limitato: usare i parcheggi esterni."
    ],
    faq: [
      {
        domanda: "Quanti giorni servono per l'Occitania?",
        risposta: "Tre giorni bastano per Carcassonne, il Canal du Midi e un paio di castelli catari. Con una settimana si aggiungono Tolosa, Albi, il viadotto di Millau e le gole del Tarn.",
      },
      {
        domanda: "Quale castello cataro visitare se c'è tempo per uno solo?",
        risposta: "Peyrepertuse, il più grande e scenografico, con la vista sui Pirenei e sul mare. Quéribus è a venti minuti e si unisce facilmente nella stessa mattina.",
      },
      {
        domanda: "Quanto costa entrare nella cité di Carcassonne?",
        risposta: "Le strade della cité sono libere a tutte le ore. Si paga il castello comtale con i camminamenti delle mura: 19 € fino al 30 settembre e 13 € da ottobre a marzo nel 2026.",
      },
      {
        domanda: "Si può percorrere il Canal du Midi in bici?",
        risposta: "Sì, l'alzaia è pianeggiante e in gran parte ciclabile, con tratti in terra battuta. I più facili sono intorno a Carcassonne, Castelnaudary e Béziers.",
      },
      {
        domanda: "Serve la patente nautica per noleggiare una barca sul canale?",
        risposta: "No, le barche fluviali a noleggio sul Canal du Midi si guidano senza patente dopo una breve istruzione alla partenza.",
      },
      {
        domanda: "Quando conviene andare in Occitania?",
        risposta: "Maggio-giugno e settembre-ottobre. L'estate nell'interno è molto calda e i castelli catari, senza ombra, diventano faticosi; in inverno la costa è mite e i causse sono freddi.",
      },
    ],
    esperienzeSlugs: ['castelli-catari', 'canal-du-midi', 'carcassonne'],
    tripSlugs: ['provenza-camargue'],
    imageAlt: 'La cittadella fortificata di Carcassonne sulla collina vista dalle rive dell\'Aude, con gli archi del Pont-Vieux',
    immagine: '/images/francia/occitania.jpg',
  },
  {
    slug: 'sciare-in-francia',
    paeseSlug: 'francia',
    ordine: 11,
    nome: 'Sciare in Francia',
    tipologia: ['sci', 'montagna', 'inverno'],
    giorniConsigliati: '6-7 giorni, la settimana da sabato a sabato',
    visitataPersonalmente: true,
    introduzione:
      'La Francia ha i comprensori sciistici collegati più grandi del mondo, e c\'è una ragione storica: dagli anni Sessanta lo Stato ha pianificato e costruito da zero, in alta quota, stazioni che prima non esistevano, le *stations intégrées*, scegliendo i siti per l\'innevamento e non per il paesaggio. Ne è uscita un\'offerta che in Europa non ha eguali per estensione e affidabilità della neve, e che divide molto chi ci va.',
    percheAndarci:
      'In un comprensorio come le Tre Valli si scia una settimana senza rifare due volte la stessa pista, e le stazioni sopra i duemila metri hanno la neve anche quando le Alpi basse non ce l\'hanno. E a Chamonix, che è l\'opposto di tutto questo, c\'è la discesa fuoripista più famosa del mondo.',
    cosaVedere: [
      'Le **Tre Valli** (Courchevel, Méribel, Val Thorens, Les Menuires, Saint-Martin), **il comprensorio collegato più esteso del mondo**, con Val Thorens, la stazione più alta d\'Europa',
      '**Paradiski** (La Plagne, Les Arcs, Peisey-Vallandry), collegate dal **Vanoise Express**, una funivia a due piani che attraversa la valle in pochi minuti',
      '**Tignes e Val d\'Isère**, ad alta quota, con il ghiacciaio della Grande Motte',
      '**Chamonix**, che è una valle con settori separati più che un comprensorio collegato, ed è la capitale mondiale dell\'alpinismo: l\'**Aiguille du Midi a 3.842 metri** e la **Vallée Blanche**',
      '**Portes du Soleil** e il **Grand Massif**, a quote più basse ma enormi e più economici',
      '**Alpe d\'Huez** e **Les 2 Alpes**, sul versante dell\'Isère, con piste lunghissime',
      'Le **Alpi del Sud** (Isola 2000, Auron, Valberg) a un\'ora e mezza dal mare, e i **Pirenei**, molto più economici e meno affidabili per la neve',
    ],
    cosaFare: [
      'Sciare un comprensorio collegato **spostandosi di valle in valle**, che è il motivo per cui questi domini esistono',
      'La **Vallée Blanche** a Chamonix con una guida: è una discesa su ghiacciaio, non una pista (c\'è una scheda esperienza dedicata)',
      'Salire all\'**Aiguille du Midi** anche senza sciare, per la funivia e la terrazza (c\'è una scheda esperienza dedicata)',
      'Provare lo **scialpinismo o le ciaspole** nelle valli laterali, il contrario del comprensorio, e quasi gratis',
      'Sciare nelle **Alpi Marittime al mattino e scendere al mare nel pomeriggio**: dalla Costa Azzurra si può fare sul serio',
    ],
    doveDormire:
      'Bisogna scegliere tra **stazione integrata d\'alta quota** (appartamenti ai piedi delle piste, si esce e si rientra con gli sci, architettura funzionale e spesso brutta) e **villaggio tradizionale** a quota più bassa, con il centro storico, il legno e le navette per gli impianti. È il tema del secondo confronto qui sotto, ed è la scelta che decide il tipo di settimana. Nota pratica: in Francia la formula più diffusa è **l\'appartamento in residence** con settimana da sabato a sabato, più che la mezza pensione in albergo.',
    doveMangiare:
      'La cucina savoiarda è fatta di formaggio e calorie: **raclette** (mezza forma scaldata e raschiata sul piatto), **fondue savoyarde**, **tartiflette** (patate, lardo, cipolle e **Reblochon** fuso: un piatto molto più recente di quanto sembri, nato in buona parte per promuovere il formaggio), **diots** (salsicce) al vino bianco, e i formaggi Beaufort, Abondance e Tomme de Savoie. Da bere i bianchi di Savoia (Apremont, Roussette) e il **génépi** come digestivo. Sulle piste i **ristoranti d\'altura** sono un\'istituzione, e una voce di spesa importante.',
    comeArrivare:
      'In treno fino alle stazioni di fondovalle della Tarentaise (Bourg-Saint-Maurice, Moûtiers), poi bus o navetta; d\'inverno ci sono treni notturni e collegamenti diretti stagionali da diverse città europee. Aeroporti di Ginevra, Lione, Grenoble e Chambéry. **In auto, nei comuni di montagna catene o pneumatici invernali sono obbligatori per legge in un periodo fissato ogni anno**: conviene controllare le date prima di partire.',
    comeSpostarsi:
      'In stazione l\'auto non serve: le navette gratuite collegano quartieri e impianti. **Il punto delicato è il giorno di arrivo**: il sabato, in alta stagione, tutte le settimane bianche francesi cambiano insieme, e sulle strade della Tarentaise e della Maurienne le code possono durare ore. Partire di domenica, o molto presto il sabato, cambia la giornata.',
    periodoMigliore:
      '**da metà gennaio a metà marzo** per il rapporto tra neve e prezzi, e **marzo** è il mese migliore per neve, luce e giornate lunghe. **In Francia la variabile decisiva sono le vacanze scolastiche invernali, scaglionate in tre zone** su quattro o cinque settimane di fila tra febbraio e inizio marzo: in quel periodo, a rotazione, le stazioni sono piene e i prezzi al massimo. **Il calendario delle zone esce con largo anticipo e va consultato prima di prenotare.** Natale e Capodanno sono carissimi, e alle quote basse la neve non è garantita.',
    costi: "Alti, e strutturati diversamente dall'Italia: **appartamento per la settimana + forfait + noleggio + scuola**, con il forfait dei grandi comprensori tra le voci più care d'Europa. Per la stagione 2026/27 il forfait adulto di 6 giorni costa circa 421 € nelle Tre Valli, circa 412 € in Paradiski e circa 468 € a Tignes-Val d'Isère; il noleggio di un set completo circa 25-45 € al giorno. **I forfait di più giorni comprati online in anticipo costano parecchio meno.** Va aggiunta l'**assicurazione per il soccorso sulle piste** (Carré Neige, circa 3,50 € al giorno), venduta con lo skipass: **in Francia il soccorso sulle piste si paga**, e un intervento fuoripista costa cifre molto alte. Budget indicativo al giorno a persona, con alloggio in appartamento condiviso, forfait e noleggio: basso 150-200 € (Alpi del Sud, Pirenei), medio 250-350 €, alto oltre 500 € a Courchevel o Val d'Isère.",
    erroriDaEvitare: [
      '**Prenotare senza guardare il calendario delle vacanze scolastiche francesi**: è la differenza tra una settimana normale e una con prezzi doppi e piste piene',
      'Arrivare di sabato in alta stagione senza mettere in conto le code in valle',
      'Non comprare l\'assicurazione del soccorso sulle piste, che costa pochi euro al giorno e copre una voce che in Francia si paga',
      'Comprare il forfait alla cassa il primo giorno: online e in anticipo costa meno',
      'Scegliere un comprensorio enorme da principianti o se si scia poche ore al giorno: si paga un forfait grande per usarne un decimo',
      'Andare fuoripista senza guida, senza ARVA, pala e sonda e senza saper leggere il bollettino valanghe. **La Vallée Blanche è un itinerario su ghiacciaio, non una pista**, con i crepacci',
      'Aspettarsi villaggi alpini di legno in una stazione integrata degli anni Settanta: sono state costruite per sciare, non per essere guardate',
    ],
    confronti: [
      {
        titolo: 'Quale comprensorio scegliere',
        introduzione:
          'Sulla carta i grandi domini francesi si assomigliano; sugli sci sono molto diversi. Conta prima di tutto la **quota**, che decide quanto è affidabile la neve; poi il **carattere della stazione**; infine il prezzo, che in Francia varia molto più di quanto si creda.',
        opzioni: [
          {
            nome: 'Les 3 Vallées',
            sintesi: 'Il comprensorio collegato più esteso del mondo: cinque stazioni, centinaia di chilometri di piste, e Val Thorens, la stazione più alta d\'Europa.',
            costo: 'il forfait più caro di Francia; alloggi da Courchevel (carissimo) a Les Menuires (accessibile)',
            durata: 'una settimana, e non si finisce',
            pro: [
              'Un\'estensione senza paragoni: si sciano sei giorni senza ripetere',
              '**Val Thorens a 2.300 metri ha la neve più affidabile delle Alpi francesi**',
              'Cinque stazioni molto diverse sotto lo stesso forfait: si sceglie il carattere senza rinunciare al dominio',
              'Impianti tra i più moderni ed efficienti d\'Europa',
            ],
            contro: [
              'Il forfait è caro, e conviene solo a chi scia tutto il giorno e si sposta parecchio',
              'Courchevel e Méribel hanno prezzi fuori scala',
              'Val Thorens è una stazione integrata d\'alta quota senza alcun carattere alpino tradizionale',
            ],
            perChi: 'Sciatori bravi che sciano molte ore al giorno e vogliono il massimo dell\'estensione.',
          },
          {
            nome: 'Paradiski (La Plagne e Les Arcs)',
            sintesi: 'Due grandi stazioni unite da una funivia a due piani che attraversa la valle, con un dominio enorme e quote alte.',
            costo: 'alto, ma sotto le Tre Valli',
            durata: 'una settimana',
            pro: [
              'Un dominio molto vasto e vario, con boschi e alta quota insieme',
              'Il collegamento tra i due versanti è un\'attrazione a sé',
              'Ottimo per le famiglie: molte aree protette e piste blu lunghe',
              'Les Arcs ha una delle piste di chilometro lanciato più famose al mondo',
            ],
            contro: [
              'Le due stazioni sono divise in molti «villaggi» satellite: sbagliando quartiere si finisce lontani dagli impianti giusti',
              'L\'architettura degli anni Settanta divide',
            ],
            perChi: 'Famiglie e gruppi misti, chi vuole grandi dimensioni senza i prezzi delle Tre Valli.',
          },
          {
            nome: 'Tignes e Val d\'Isère',
            sintesi: 'Alta quota pura, con il ghiacciaio della Grande Motte e una delle stagioni più lunghe delle Alpi.',
            costo: 'alto',
            durata: 'una settimana',
            pro: [
              '**Innevamento tra i più affidabili d\'Europa**, grazie alla quota e al ghiacciaio',
              'Terreno eccezionale per sciatori esperti e per il fuoripista, con moltissimi itinerari',
              'Val d\'Isère ha un centro con più carattere delle stazioni integrate pure',
              'Stagione lunghissima, con aperture precoci e chiusure tardive',
            ],
            contro: [
              'La quota alta vuol dire anche vento e impianti chiusi nelle giornate di bufera',
              'Poco adatto ai principianti assoluti, e caro',
              'Tignes è la stazione che divide di più per l\'architettura',
            ],
            perChi: 'Sciatori esperti, appassionati di fuoripista, chi vuole la neve sicura a inizio o fine stagione.',
          },
          {
            nome: 'Chamonix',
            sintesi: 'Una valle alpina storica con settori separati, ai piedi del Monte Bianco, più che un comprensorio: la capitale mondiale dell\'alpinismo.',
            costo: 'medio per l\'alloggio, alto per guide e impianti d\'alta quota',
            durata: 'una settimana, anche senza sciare tutti i giorni',
            pro: [
              '**L\'Aiguille du Midi a 3.842 metri** e la **Vallée Blanche**, oltre venti chilometri di discesa su ghiacciaio con una guida: non ha equivalenti',
              'È una città vera, abitata tutto l\'anno, con negozi, musei e ristoranti, ben diversa da una stazione',
              'Terreno leggendario per sciatori esperti (i Grands Montets su tutti)',
              'Ottima anche per chi non scia: funivie panoramiche, ciaspole, terme',
            ],
            contro: [
              '**I settori non sono collegati tra loro**: ci si sposta in navetta, e chi cerca un grande dominio continuo resta deluso',
              'Poco adatta ai principianti',
              'I ghiacciai stanno cambiando, e alcuni itinerari classici sono più difficili o più brevi di un tempo',
            ],
            perChi: 'Sciatori esperti, alpinisti, chi vuole una valle con una vita propria più che un impianto turistico.',
          },
          {
            nome: 'Portes du Soleil, Grand Massif, Alpe d\'Huez',
            sintesi: 'Grandi domini a quote intermedie, con più bosco, prezzi più bassi e villaggi con più carattere.',
            costo: 'medio',
            durata: 'una settimana',
            pro: [
              'Ottimo rapporto tra dimensioni e prezzo',
              'Si scia tra gli alberi, cosa impossibile nelle stazioni d\'alta quota',
              'Le **Portes du Soleil** attraversano il confine: si scia in due paesi con lo stesso forfait',
              '**Alpe d\'Huez** ha una delle piste nere più lunghe del mondo, con un dislivello enorme in un solo tracciato',
            ],
            contro: [
              '**Innevamento meno affidabile** alle quote basse, soprattutto a inizio e fine stagione',
              'Domini frammentati, con lunghi trasferimenti sugli sci',
            ],
            perChi: 'Chi ha un budget, chi scia a gennaio e febbraio, chi preferisce il bosco all\'alta quota.',
          },
          {
            nome: 'Alpi del Sud e Pirenei',
            sintesi: 'Isola 2000, Auron e Valberg a un\'ora e mezza dalla Costa Azzurra; e la catena dei Pirenei, molto più economica.',
            costo: 'il più basso di tutti',
            durata: 'anche pochi giorni, o giornate singole',
            pro: [
              'Dalle Alpi Marittime **si scia al mattino e si è al mare nel pomeriggio**, e non è un modo di dire',
              'Prezzi molto più bassi: forfait, scuola e alloggio costano una frazione di quelli della Tarentaise',
              'Molta meno gente, anche a febbraio',
              'I Pirenei hanno stazioni dal carattere un po\' spagnolo e una cucina propria',
            ],
            contro: [
              '**Domini molto più piccoli** e innevamento meno affidabile, con stagioni corte',
              'Meno impianti moderni',
              'I Pirenei sono lontani da tutto il resto di questo itinerario',
            ],
            perChi: 'Chi ha un budget, chi scia pochi giorni, chi unisce neve e mare, chi è già in Costa Azzurra.',
          },
        ],
        raccomandazione:
          'Per una settimana classica con neve sicura e grande estensione: le **Tre Valli** se il budget lo permette, **Paradiski** come alternativa più equilibrata. Per sciatori esperti: **Tignes-Val d\'Isère** o **Chamonix**, due mondi opposti ed entrambi validi. Con un budget o pochi giorni: **le Alpi del Sud**, soprattutto se si è già sulla costa. E comunque **prima si guarda il calendario delle vacanze scolastiche, poi tutto il resto**.',
      },
      {
        titolo: 'Stazione integrata d\'alta quota o villaggio tradizionale?',
        introduzione:
          'È la scelta più francese di tutte, e quasi nessuno la fa sapendo cosa sceglie. Negli anni Sessanta e Settanta lo Stato ha costruito da zero decine di stazioni sopra i milleottocento metri, in luoghi disabitati, progettate da urbanisti con un solo criterio: uscire di casa con gli sci ai piedi. L\'alternativa sono i villaggi alpini che c\'erano già, più bassi e più belli.',
        opzioni: [
          {
            nome: 'Stazione integrata d\'alta quota',
            sintesi: 'Val Thorens, Tignes, Les Arcs, La Plagne, Avoriaz, Flaine: residence ai piedi delle piste, tutto pedonale, tutto in quota.',
            costo: 'medio-alto, con appartamenti di varie categorie',
            durata: 'la settimana classica',
            pro: [
              '**Ski-in ski-out vero**: si esce dal portone con gli sci ai piedi e si rientra allo stesso modo',
              'La quota garantisce la neve, e la stagione è lunga',
              'Tutto a distanza pedonale: niente auto, niente navette, niente tempi morti',
              'Ideale con bambini e attrezzatura da portarsi dietro',
            ],
            contro: [
              '**Un\'architettura funzionale che molti trovano brutta**: cemento, grandi volumi, nessun centro storico',
              'Fuori dalla stagione dello sci non c\'è nulla, e anche in stagione la «vita» è quella dei residence',
              'Esposte al vento e alle chiusure degli impianti nelle giornate cattive',
              'Per chi non scia non c\'è alternativa',
            ],
            perChi: 'Chi scia tutti i giorni e tutto il giorno, famiglie con bambini piccoli, chi non vuole spostarsi per niente.',
          },
          {
            nome: 'Villaggio alpino tradizionale',
            sintesi: 'Chamonix, Megève, La Clusaz, Le Grand-Bornand, Samoëns, Serre Chevalier: paesi che c\'erano già, più bassi, con un centro e una vita propria.',
            costo: 'variabile, da accessibile a molto alto (Megève)',
            durata: 'la settimana classica, con più senso anche per chi non scia',
            pro: [
              'Sono paesi veri, con una chiesa, un mercato e gente che ci vive tutto l\'anno',
              'Molto più belli, e più piacevoli quando il tempo è brutto',
              'Per mangiare e per la sera l\'offerta è molto migliore',
              'Vanno bene anche per chi non scia o scia poco',
            ],
            contro: [
              '**Quote più basse e innevamento meno affidabile**, soprattutto a dicembre e a fine stagione',
              'Per raggiungere gli impianti servono la navetta o l\'auto, con tempi morti ogni giorno',
              'Megève e simili hanno prezzi alti per ragioni che con lo sci c\'entrano poco',
            ],
            perChi: 'Chi non scia tutti i giorni, chi viaggia con persone che non sciano, chi vuole una vacanza in montagna oltre che sulle piste.',
          },
        ],
        raccomandazione:
          'Se tutto il gruppo scia tutti i giorni, **vince la stazione integrata, senza discussione**: il tempo risparmiato ogni giorno vale molto più dell\'estetica. Se anche una sola persona non scia, o se si pensa di alternare, **l\'unica scelta sensata è il villaggio tradizionale**, perché in una stazione integrata chi non scia non ha niente da fare.',
      },
    ],
    miaEsperienza:
      'La prima volta che sono arrivato in una stazione integrata francese sono rimasto perplesso. Si sale in valle tra i boschi, si passa un tornante e compare un blocco di edifici degli anni Settanta a duemila metri, senza un campanile, senza una piazza, con gli sci appoggiati ovunque. Poi la mattina dopo esci dal portone con gli sci ai piedi, due spinte e sei sulla seggiovia, e alle nove e un quarto stai già sciando su una neve che a quella quota c\'è sempre. Al terzo giorno la questione estetica è sparita. Sono state costruite proprio per questo, e per chi scia sul serio funzionano meglio di qualunque villaggio da cartolina. Il rovescio si vede nei giorni di brutto tempo, quando gli impianti alti chiudono per il vento: in una stazione integrata non c\'è nient\'altro da fare, e la giornata è persa. Però le due cose che cambiano di più la settimana non riguardano lo sci, sono burocrazia. La prima è il calendario delle vacanze scolastiche, diviso in tre zone: le stesse piste, la stessa neve, la stessa settimana di febbraio possono costare il doppio e avere il triplo della gente, a seconda di quale zona è in vacanza. La seconda è l\'assicurazione del soccorso: qui il soccorso sulle piste si paga, e la polizza venduta con lo skipass costa pochi euro al giorno.',
    luoghi: [
      {
        nome: "Les Trois Vallées",
        testo: "Un grande comprensorio collegato, con Courchevel, Méribel, Val Thorens, Les Menuires e Saint-Martin-de-Belleville. Val Thorens è tra le stazioni più alte d'Europa.",
        come: "Treno fino a Moûtiers e navetta; Aeroporto di Lione o Ginevra con transfer.",
        quando: "Dicembre-aprile; Val Thorens ha neve più a lungo.",
        tempo: "minimo 4-5 giorni",
        costo: "Forfait adulto 6 giorni circa 421 € (stagione 2026/27)",
        lat: 45.4011,
        lng: 6.5656,
        url: "https://www.les3vallees.com/",
        consiglio: "Scegliere la base in base al livello: Méribel al centro, Val Thorens in quota.",
      },
      {
        nome: "Val Thorens",
        testo: "La stazione in cima alla valle des Belleville, a 2.300 metri, con la neve più affidabile delle Alpi francesi e una delle stagioni più lunghe. Si scia dal portone, e da qui parte il collegamento con Orelle e la Maurienne.",
        come: "Treno fino a Moûtiers, poi bus o transfer di circa un'ora sulla strada della valle.",
        quando: "Da fine novembre a inizio maggio; marzo e aprile per neve e giornate lunghe.",
        tempo: "una settimana",
        costo: "Forfait Tre Valli adulto 6 giorni circa 421 € (2026/27)",
        lat: 45.2981,
        lng: 6.58,
        consiglio: "Con il vento forte gli impianti più alti chiudono: tenere d'occhio l'app del comprensorio.",
      },
      {
        nome: "Paradiski",
        testo: "La Plagne e Les Arcs collegate dal Vanoise Express, la funivia a due piani che attraversa la valle a 380 metri d'altezza in circa 4 minuti.",
        come: "Treno fino a Bourg-Saint-Maurice e navetta; da Bourg una funicolare sale direttamente ad Arc 1600.",
        quando: "Dicembre-aprile.",
        tempo: "4-5 giorni",
        costo: "Forfait adulto 6 giorni circa 412 € (stagione 2026/27)",
        lat: 45.5494,
        lng: 6.7393,
        url: "https://www.paradiski.com/",
        consiglio: "Les Arcs ha più villaggi in quota, ognuno con un carattere diverso: scegliere la base con calma.",
      },
      {
        nome: "Tignes e Val d'Isère",
        testo: "Due stazioni ad alta quota, collegate nell'Espace Killy, con ghiacciai e neve più lunga della stagione. Val d'Isère ha più atmosfera, Tignes ha impianti moderni.",
        come: "Treno a Bourg-Saint-Maurice e navetta.",
        quando: "Dicembre-aprile; ghiacciaio anche in estate.",
        tempo: "4-5 giorni",
        costo: "Forfait adulto della settimana circa 468 € (stagione 2026/27)",
        lat: 45.4733,
        lng: 6.9139,
        consiglio: "Tignes ha neve più sicura a inizio e fine stagione.",
      },
      {
        nome: "Chamonix",
        testo: "Una valle, più che un comprensorio collegato, ai piedi del Monte Bianco, capitale dell'alpinismo. Per sciatori esperti, con la Vallée Blanche dalla Aiguille du Midi.",
        come: "Treno da Ginevra o Parigi; i bus collegano i settori. Da Ginevra bus diretti in 1h15-1h40, circa 15-30 €.",
        quando: "Gennaio-aprile.",
        tempo: "4-5 giorni",
        costo: "Aiguille du Midi andata e ritorno circa 83 €",
        lat: 45.9231,
        lng: 6.8697,
        url: "https://www.chamonix.com/",
        consiglio: "La Vallée Blanche va fatta con una guida.",
      },
      {
        nome: "Portes du Soleil e Avoriaz",
        testo: "Un dominio a cavallo tra Francia e Svizzera, con una dozzina di stazioni sotto lo stesso forfait. Avoriaz, costruita negli anni Sessanta su una falesia, è pedonale: ci si muove a piedi, con gli sci o in slitta.",
        come: "Treno fino a Thonon-les-Bains o Cluses, poi bus per Morzine; da Morzine una telecabina sale ad Avoriaz. Da Ginevra circa un'ora e mezza.",
        quando: "Gennaio-marzo; nel 2026/27 tutto il dominio apre il 19 dicembre.",
        tempo: "una settimana",
        lat: 46.1956,
        lng: 6.7679,
        url: "https://www.portesdusoleil.com/",
        consiglio: "Per i forfait di tre giorni o più serve la tessera «mani libere», 3 €.",
      },
      {
        nome: "Grand Massif e Flaine",
        testo: "Un grande dominio in Alta Savoia che scende da Flaine, la stazione in cemento progettata da Marcel Breuer, fino ai villaggi di Samoëns e Sixt nel bosco. La pista delle Cascades scende per quattordici chilometri fino a Sixt.",
        come: "Treno fino a Cluses, poi bus per Flaine; da Ginevra circa un'ora.",
        quando: "Gennaio-marzo.",
        tempo: "una settimana",
        lat: 46.0069,
        lng: 6.6919,
        consiglio: "Samoëns ha il carattere del villaggio vero e una telecabina che sale nel dominio.",
      },
      {
        nome: "Alpe d'Huez",
        testo: "Il grande dominio dell'Oisans, su un altopiano molto soleggiato sopra Bourg-d'Oisans. Dal Pic Blanc, a oltre 3.300 metri, parte la Sarenne, una delle piste nere più lunghe del mondo.",
        come: "Treno fino a Grenoble, poi bus di circa un'ora e mezza; i famosi ventuno tornanti portano alla stazione.",
        quando: "Dicembre-aprile; marzo per il sole.",
        tempo: "una settimana",
        lat: 45.09,
        lng: 6.07,
        url: "https://www.alpedhuez.com/",
        consiglio: "La Sarenne è lunga più che difficile: va fatta al mattino con la neve fresca.",
      },
      {
        nome: "Les 2 Alpes",
        testo: "Una stazione stretta in una conca dell'Oisans con un ghiacciaio sopra i tremila metri, dove si scia anche a inizio e fine stagione. Il dislivello dal paese alla cima è tra i maggiori di Francia.",
        come: "Treno fino a Grenoble, poi bus di circa un'ora e tre quarti.",
        quando: "Da fine novembre a inizio maggio; ghiacciaio anche d'estate.",
        tempo: "4-6 giorni",
        lat: 45.0072,
        lng: 6.1217,
        consiglio: "Le piste basse verso il paese sono spesso dure o chiuse in primavera: si rientra in telecabina.",
      },
      {
        nome: "Serre Chevalier",
        testo: "Una lunga valle sopra Briançon, la città più alta di Francia, con piste nei boschi di larici e quattro settori collegati. È uno dei grandi domini delle Alpi del Sud, con più sole e meno vento.",
        come: "Treno notturno da Parigi fino a Briançon, poi navetta; da Torino circa due ore in auto passando dal Monginevro.",
        quando: "Stagione 2026/27 dal 5 dicembre al 18 aprile (il settore di Briançon dal 12 dicembre al 4 aprile).",
        tempo: "una settimana",
        lat: 44.9444,
        lng: 6.5667,
        url: "https://www.serre-chevalier.com/",
        consiglio: "Nelle giornate di brutto tempo i boschi di larici sono il posto migliore per sciare.",
      },
      {
        nome: "La Clusaz e Le Grand-Bornand",
        testo: "Due villaggi veri degli Aravis, a meno di un'ora da Annecy, con chiese, mercati e i chalet degli alpeggi del Reblochon. I domini sono a quote medie, con piste nei boschi.",
        come: "Treno fino ad Annecy, poi bus di circa 45 minuti.",
        quando: "Gennaio-febbraio.",
        tempo: "3-6 giorni",
        lat: 45.905,
        lng: 6.4239,
        consiglio: "Il mercato del mercoledì a Le Grand-Bornand è il posto giusto per il Reblochon fermier.",
      },
      {
        nome: "Megève",
        testo: "La stazione nata negli anni Venti per volere della famiglia Rothschild, con un centro medievale pedonale, carrozze a cavallo e chalet di lusso. Le piste guardano il Monte Bianco e sono adatte a sciatori di livello medio.",
        come: "Treno fino a Sallanches, poi bus di circa 20 minuti; da Ginevra circa un'ora.",
        quando: "Gennaio-marzo.",
        tempo: "3-6 giorni",
        lat: 45.8578,
        lng: 6.6181,
        consiglio: "È il villaggio adatto a chi alterna sci e giornate senza sci.",
      },
      {
        nome: "Isola 2000",
        testo: "Una stazione integrata nelle Alpi Marittime, a circa un'ora e mezza da Nizza, sul confine con il Piemonte. Le piste sono esposte al sole e la neve arriva spesso dalle perturbazioni mediterranee.",
        come: "In auto o in bus stagionale da Nizza, circa 90 km di strada di montagna.",
        quando: "Gennaio-marzo; nevicate irregolari a inizio stagione.",
        tempo: "1-3 giorni",
        lat: 44.1847,
        lng: 7.1611,
        consiglio: "Si può sciare al mattino e scendere a Nizza per il pomeriggio sul mare.",
      },
      {
        nome: "Pirenei: Grand Tourmalet e Font-Romeu",
        testo: "Il Grand Tourmalet, tra La Mongie e Barèges, è il dominio più grande dei Pirenei francesi, con il Pic du Midi sopra le piste. Font-Romeu, nei Pirenei catalani, è una stazione molto soleggiata su un altopiano a quota alta.",
        come: "Per La Mongie treno fino a Lourdes o Tarbes, poi auto; per Font-Romeu treno notturno da Parigi fino a Latour-de-Carol e il Train Jaune.",
        quando: "Gennaio-marzo.",
        tempo: "3-6 giorni",
        lat: 42.91,
        lng: 0.1792,
        consiglio: "Prezzi e folla sono molto più bassi che nelle Alpi, anche durante le vacanze scolastiche.",
      },
    ],
    programmi: [
      {
        titolo: "Weekend di 3 giorni",
        tappe: [
          "Giorno 1: arrivo il venerdì sera in una stazione vicina a Ginevra (Portes du Soleil, Grand Massif, Aravis)",
          "Giorno 2: sci tutto il giorno sui settori principali",
          "Giorno 3: mattina sugli sci, partenza dopo pranzo per evitare il traffico della sera",
        ],
      },
      {
        titolo: "5 giorni",
        tappe: [
          "Giorno 1: arrivo e ritiro attrezzatura",
          "Giorno 2-4: sci tra le valli collegate",
          "Giorno 5: riposo o gita fuori pista con guida",
        ],
      },
      {
        titolo: "La settimana da sabato a sabato",
        tappe: [
          "Sabato: arrivo presto o di domenica per evitare le code in valle, ritiro forfait e noleggio",
          "Domenica-lunedì: settori vicini all'alloggio per capire il comprensorio",
          "Martedì-mercoledì: traversate tra le valli collegate",
          "Giovedì: Vallée Blanche o fuoripista con una guida, oppure riposo e ciaspole",
          "Venerdì: ultima giornata e riconsegna del noleggio la sera",
        ],
      },
      {
        titolo: "Neve e mare in 3 giorni",
        tappe: [
          "Giorno 1: Nizza",
          "Giorno 2: Isola 2000 al mattino, rientro sulla costa nel pomeriggio",
          "Giorno 3: seconda giornata di sci o la costa fino ad Antibes",
        ],
      },
    ],
    zone: [
      {
        nome: "Stazioni integrate",
        perChi: "chi vuole sciare dal portone",
        testo: "Alloggi ski-in/ski-out, brutti ma comodi, con tutto vicino. Val Thorens, Tignes, Les Arcs, La Plagne, Avoriaz, Flaine.",
      },
      {
        nome: "Villaggi storici",
        perChi: "chi vuole atmosfera",
        testo: "Chalet e ristoranti, ma serve la navetta per le piste. Chamonix, Megève, La Clusaz, Samoëns, Saint-Martin-de-Belleville.",
      },
      {
        nome: "Fondovalle della Tarentaise",
        perChi: "chi vuole risparmiare",
        testo: "Bourg-Saint-Maurice e Moûtiers hanno alloggi più economici e la stazione dei treni; da Bourg la funicolare sale ad Arc 1600 in pochi minuti.",
      },
      {
        nome: "Alpi del Sud e Pirenei",
        perChi: "chi ha un budget o pochi giorni",
        testo: "Isola 2000, Serre Chevalier, Font-Romeu e La Mongie: prezzi più bassi e meno gente, domini più piccoli.",
      },
    ],
    gite: [
      {
        nome: "Annecy",
        distanza: "45 minuti da La Clusaz",
        come: "Bus o auto dagli Aravis; il centro storico si gira a piedi.",
        testo: "La città vecchia sui canali e il lago, per una giornata senza sci o un rientro con calma verso Ginevra.",
      },
      {
        nome: "Aiguille du Midi",
        distanza: "20 minuti di funivia da Chamonix",
        come: "Funivia dal centro di Chamonix, circa 83 € andata e ritorno; prenotare online l'orario di salita.",
        testo: "La terrazza a 3.842 metri davanti al Monte Bianco, da dove parte la Vallée Blanche. Vale la salita anche senza sciare.",
      },
      {
        nome: "Mer de Glace",
        distanza: "20 minuti di trenino da Chamonix",
        come: "Trenino a cremagliera del Montenvers, con partenza dalla stazione accanto a quella SNCF di Chamonix.",
        testo: "Il ghiacciaio più grande di Francia, dove finisce la discesa della Vallée Blanche. Chi non scia ci arriva in treno.",
      },
    ],
    sapori: [
      {
        nome: "Tartiflette",
        testo: "Patate, lardo, cipolla e reblochon gratinati."
      },
      {
        nome: "Fondue savoiarda",
        testo: "Beaufort, comté ed emmental fusi, con pane."
      },
      {
        nome: "Raclette",
        testo: "Formaggio fuso su patate e salumi."
      },
      {
        nome: "Vin chaud",
        testo: "Vino caldo speziato, sulle piste."
      }
    ],
    attenzioni: [
      "Lo skipass si compra online prima: alla cassa costa di più e c'è coda.",
      "Il soccorso in pista può essere a pagamento: avere un'assicurazione.",
      "Fuori pista è pericoloso senza guida e attrezzatura: valanghe."
    ],
    faq: [
      {
        domanda: "Quanto costa lo skipass in Francia?",
        risposta: "Per la stagione 2026/27 il forfait adulto di 6 giorni costa circa 421 € nelle Tre Valli, circa 412 € in Paradiski e circa 468 € a Tignes-Val d'Isère. Comprato online in anticipo costa meno che alla cassa.",
      },
      {
        domanda: "Quando conviene andare a sciare in Francia?",
        risposta: "Da metà gennaio a metà marzo, evitando le settimane delle vacanze scolastiche francesi di febbraio, scaglionate in tre zone. Marzo ha neve, sole e giornate lunghe; Natale e Capodanno sono i periodi più cari.",
      },
      {
        domanda: "Il soccorso sulle piste si paga?",
        risposta: "Sì, in Francia il soccorso sulle piste è a pagamento. L'assicurazione Carré Neige, venduta con lo skipass, costa circa 3,50 € al giorno e copre anche il recupero in elicottero.",
      },
      {
        domanda: "Qual è il comprensorio migliore per una famiglia?",
        risposta: "Paradiski e le stazioni delle Tre Valli come Les Menuires hanno molte piste blu lunghe e aree protette per bambini. Con chi non scia conviene un villaggio come Megève, La Clusaz o Chamonix.",
      },
      {
        domanda: "Servono catene o gomme invernali?",
        risposta: "Sì: nei comuni di montagna catene a bordo o pneumatici invernali sono obbligatori per legge da novembre a marzo. In auto il sabato di cambio settimana le code in valle possono durare ore.",
      },
      {
        domanda: "Come si arriva alle stazioni senza auto?",
        risposta: "In treno fino a Moûtiers, Bourg-Saint-Maurice, Cluses o Briançon, poi bus e navette. Da Ginevra partono bus e transfer condivisi per tutte le grandi stazioni, da circa 30-70 € a persona.",
      },
    ],
    esperienzeSlugs: ['vallee-blanche', 'aiguille-du-midi', 'scialpinismo-francia'],
    tripSlugs: ['settimana-bianca-francia'],
    imageAlt: 'Una pista innevata sopra Chamonix con le guglie del massiccio del Monte Bianco sullo sfondo',
    immagine: '/images/francia/sciare-in-francia.jpg',
  },
  {
    slug: 'montagne-francesi',
    paeseSlug: 'francia',
    ordine: 12,
    nome: 'Camminare in montagna',
    tipologia: ['trekking', 'montagna', 'natura'],
    giorniConsigliati: '7-11 giorni per un trekking a tappe',
    visitataPersonalmente: true,
    introduzione:
      'La Francia ha il massiccio più alto delle Alpi, undici parchi nazionali, una rete di sentieri a lunga percorrenza (i **GR**) segnata da ottant\'anni con la stessa bandierina bianca e rossa, e due dei trekking più famosi d\'Europa: il giro del Monte Bianco e la traversata della Corsica. E ha una cosa che l\'Italia non ha: **il soccorso in montagna dei reparti pubblici è in linea di principio gratuito**.',
    percheAndarci:
      'Il **Tour du Mont Blanc** gira intorno alla montagna più alta delle Alpi attraversando tre paesi in una decina di giorni, con una notte in rifugio ogni sera, ed è forse il trekking a tappe più bello d\'Europa. Il **GR20** in Corsica è considerato il percorso segnalato più duro del continente, e per un certo tipo di persone questo basta come motivo.',
    cosaVedere: [
      'Il **Tour du Mont Blanc**: circa centosettanta chilometri intorno al massiccio, tra Francia, Italia e Svizzera, con circa diecimila metri di dislivello complessivo',
      'Il massiccio del **Monte Bianco** da Chamonix: il **Lac Blanc**, il **Grand Balcon** e l\'**Aiguille du Midi** a 3.842 metri, con la funivia che sale di quasi tremila metri in venti minuti',
      'La **Mer de Glace**, il ghiacciaio più grande di Francia, che si raggiunge con il trenino a cremagliera del Montenvers: **lungo la scala che scende alla grotta di ghiaccio sono segnati gli anni e il livello del ghiacciaio in quegli anni**, la testimonianza più diretta del ritiro glaciale che si possa vedere in Europa',
      'Il **Parco Nazionale della Vanoise**, il primo parco nazionale francese, istituito nel 1963, dove sul versante alpino occidentale lo stambecco è stato salvato dall\'estinzione',
      'Il **Parco Nazionale degli Écrins**, alta montagna severa, con la **Barre des Écrins**, il quattromila più meridionale delle Alpi',
      'I **Pirenei**: il **Cirque de Gavarnie**, patrimonio UNESCO, un anfiteatro glaciale con pareti di centinaia di metri e una delle cascate più alte d\'Europa, e la **Brèche de Roland**',
      'Il **GR20** in Corsica, circa centottanta chilometri da nord a sud lungo la dorsale montuosa dell\'isola',
    ],
    cosaFare: [
      'Il **Tour du Mont Blanc** completo o in versione ridotta (c\'è una scheda esperienza dedicata)',
      'Il **GR20**, per chi ha esperienza vera (c\'è una scheda esperienza dedicata)',
      'Le escursioni in giornata da Chamonix, che danno il novanta per cento del panorama con il dieci per cento della fatica',
      'Salire all\'**Aiguille du Midi** e affacciarsi dalla terrazza sospesa',
      'Una traversata breve in **Vanoise** o negli **Écrins**, meno noti e molto meno affollati',
    ],
    doveDormire:
      '**In rifugio**: è il senso di questi percorsi. Le regole sono quasi ovunque le stesse: **mezza pensione**, cena a orario fisso, camerate, **sacco lenzuolo obbligatorio**, silenzio presto e spesso **solo contanti**. **I rifugi del Tour du Mont Blanc si prenotano dall\'autunno prima** (per l\'estate 2027 la piattaforma ufficiale ha aperto il 15 ottobre 2026), e questo vincolo decide tutto l\'itinerario: il percorso si costruisce sulle disponibilità, non il contrario.',
    doveMangiare:
      'In rifugio la cucina è ripetitiva e sostanziosa (zuppe, polenta, formaggi, torte), e dopo tre giorni la si ama. In valle c\'è la cucina savoiarda: **raclette**, **fondue**, **tartiflette**, **Beaufort** e **Reblochon**, e i vini bianchi di Savoia. In Corsica è tutta un\'altra cosa: **charcuterie** di maiale allevato allo stato brado, **brocciu** (un formaggio fresco di siero), **castagne** in ogni forma.',
    comeArrivare:
      'Per il Monte Bianco: treno o bus fino a **Chamonix**, oppure Ginevra e navetta. Per la Vanoise e gli Écrins: le stazioni di fondovalle della Savoia e del Delfinato. Per i Pirenei: Lourdes, Pau, Tarbes. Per il GR20: aereo o traghetto per la Corsica, poi treno o bus fino a Calenzana o Conca.',
    comeSpostarsi:
      'Nei trekking a tappe ci si sposta a piedi: il problema, semmai, è tornare al punto di partenza, e per il Tour du Mont Blanc ci sono navette e trasferimenti bagagli su tutto il percorso. Nella valle di Chamonix i mezzi pubblici sono ottimi e **di solito sono inclusi nella tessera data dalle strutture dove si dorme**: conviene chiedere al momento della prenotazione.',
    periodoMigliore:
      '**da metà giugno a metà settembre**, la finestra in cui i rifugi sono aperti e i colli alti sono liberi dalla neve. **Luglio e agosto sono i mesi più affollati**, e sul Tour du Mont Blanc la folla si sente. **Il mese migliore è settembre**: aria limpida, meno gente, rifugi ancora aperti nella prima metà del mese. A giugno i nevai rimasti sui colli alti sono un problema serio. **Il GR20 si percorre indicativamente da giugno a settembre**, con i mesi centrali molto caldi nei tratti bassi.',
    costi: "La voce principale è la mezza pensione in rifugio, che in Francia sta nella fascia alta delle Alpi. Gli impianti di risalita sono cari e vanno messi in conto a parte: l'Aiguille du Midi andata e ritorno costa tra 60,20 e 83 € secondo la data, il biglietto Montenvers-Mer de Glace con treno, telecabina e grotta 51,30 €. Da Ginevra a Chamonix i bus diretti costano circa 15-30 €. Il soccorso pubblico è in linea di principio gratuito, ma **un'assicurazione che copra rimpatrio e spese mediche resta sensata**. Budget indicativo al giorno a persona sul Tour du Mont Blanc, con mezza pensione in rifugio o posto tappa: basso 70-90 € in camerata, medio 100-140 €, alto oltre 200 € con alberghi nei paesi e trasporto bagagli.",
    erroriDaEvitare: [
      '**Prenotare a maggio i rifugi del Tour du Mont Blanc per agosto.** Le prenotazioni aprono a metà ottobre dell\'anno prima e i rifugi più richiesti si riempiono presto: è il vincolo su cui si costruisce tutto il viaggio',
      'Sottovalutare i dislivelli: sul TMB le tappe hanno spesso otto-novecento metri di salita e altrettanti di discesa',
      'Partire tardi: **in quota d\'estate i temporali del pomeriggio sono regolari e violenti**, e la regola è arrivare al rifugio prima del pomeriggio',
      'Salire senza contanti: molti rifugi non hanno linea',
      'Affrontare il **GR20** come un\'escursione qualunque: ha tratti attrezzati, passaggi in cui servono le mani, roccia e dislivelli enormi, e ogni anno molti si ritirano dopo tre tappe',
      'Dimenticare il **sacco lenzuolo**, obbligatorio in tutti i rifugi',
      'Fidarsi del meteo del mattino: in alta montagna cambia in due ore',
    ],
    confronti: [
      {
        titolo: 'Quale trekking di montagna scegliere',
        introduzione:
          'Sono tutti percorsi a tappe con rifugi, e più che il paesaggio cambiano la difficoltà tecnica, la folla e la possibilità di ritirarsi a metà. Sceglierne uno sbagliato per la propria preparazione è il modo più sicuro di rovinarsi la vacanza.',
        opzioni: [
          {
            nome: 'Tour du Mont Blanc',
            sintesi: 'Il giro completo del massiccio, circa centosettanta chilometri in dieci giorni, attraverso Francia, Italia e Svizzera.',
            costo: 'medio-alto: mezza pensione in rifugio ogni notte',
            durata: '7-11 giorni; esistono versioni di 3-5 tappe',
            pro: [
              'Un paesaggio di primo livello dall\'inizio alla fine, con il massiccio sempre in vista da angolazioni diverse',
              '**Non è tecnico**: serve allenamento, non alpinismo. Non ci sono tratti attrezzati obbligatori',
              'Attraversa tre paesi e tre culture alpine, e la cucina cambia a ogni colle',
              'Logistica eccellente: trasferimento bagagli, navette, tappe che si possono saltare',
              'Si può fare in versione ridotta, la scelta giusta per chi non ha mai fatto un trekking a tappe',
            ],
            contro: [
              '**In luglio e agosto è molto affollato**: è il trekking più famoso d\'Europa, e si vede',
              'I rifugi si prenotano con mesi di anticipo e fissano l\'itinerario senza margini',
              'Le tappe sono lunghe e i dislivelli seri, anche se il terreno è facile',
            ],
            perChi: 'Chi è allenato, chi vuole un grande trekking senza difficoltà tecniche, chi lo fa per la prima volta.',
          },
          {
            nome: 'GR20, Corsica',
            sintesi: 'Circa centottanta chilometri lungo la dorsale montuosa dell\'isola, in quindici tappe: è considerato il percorso segnalato più duro d\'Europa.',
            costo: 'medio-basso: i rifugi sono spartani e si può portare la tenda',
            durata: '15 tappe, circa 12-16 giorni; si può fare anche solo la metà nord o la metà sud',
            pro: [
              'Un paesaggio unico nel Mediterraneo: creste di granito, laghi glaciali, boschi di pino laricio',
              'La **metà nord** è la più spettacolare e la più dura; la **metà sud** è più accessibile',
              'Fuori dall\'alta stagione, molto meno affollato del TMB',
              'Un obiettivo vero: chi lo finisce se lo ricorda',
            ],
            contro: [
              '**È duro sul serio**: passaggi in cui servono le mani, tratti attrezzati con catene, roccia instabile, dislivelli enormi',
              'I rifugi sono spartani e c\'è poco da mangiare: molti si portano tenda e cibo',
              'D\'estate nei tratti bassi fa molto caldo, e l\'acqua non c\'è sempre',
              '**Ritirarsi a metà è complicato**: le vie di fuga sono poche e lunghe',
            ],
            perChi: 'Chi ha già fatto trekking impegnativi, ha il piede fermo sulla roccia e sa cosa vuol dire camminare otto ore su terreno tecnico. Non è un trekking da cui cominciare.',
          },
          {
            nome: 'Vanoise',
            sintesi: 'Il primo parco nazionale francese, con una rete fitta di rifugi e anelli di tre-sei giorni tra ghiacciai, laghi e alpeggi.',
            costo: 'medio',
            durata: '3-7 giorni',
            pro: [
              'Molto meno affollato del Monte Bianco',
              'La fauna è straordinaria: **è il parco dove lo stambecco è stato salvato dall\'estinzione**, e oggi se ne vedono facilmente',
              'Anelli brevi, senza logistica per il rientro',
              'Rifugi ben distribuiti e più facili da prenotare',
            ],
            contro: [
              'Meno spettacolare del massiccio del Monte Bianco, che resta un altro ordine di grandezza',
              'Confina con grandi stazioni sciistiche, e ai margini si vedono gli impianti',
            ],
            perChi: 'Chi vuole un vero trekking alpino senza folla, chi ha meno di una settimana, chi ci va per la fauna.',
          },
          {
            nome: 'Écrins',
            sintesi: 'Alta montagna severa nel Delfinato, con il quattromila più meridionale delle Alpi e valli lunghe e selvagge.',
            costo: 'medio',
            durata: '4-7 giorni',
            pro: [
              'Il più alpinistico dei parchi francesi, dal carattere severo e poco addomesticato',
              'Pochissima gente rispetto al Monte Bianco',
              'Il **Glacier Blanc** è un\'escursione in giornata che porta a contatto con un ghiacciaio vero',
              'Prezzi più bassi in valle',
            ],
            contro: [
              'Più impegnativo del TMB: i colli sono alti e le tappe lunghe',
              'Meno servizi e meno logistica per bagagli e trasferimenti',
              'Il tempo è più variabile: è una zona di confine tra influssi atlantici e mediterranei',
            ],
            perChi: 'Chi ha già camminato in quota e vuole montagna seria senza folla.',
          },
          {
            nome: 'Pirenei: GR10 e Cirque de Gavarnie',
            sintesi: 'Una catena del tutto diversa dalle Alpi, più verde, più selvaggia e molto meno frequentata, attraversata da un sentiero che va da un oceano all\'altro.',
            costo: 'basso',
            durata: 'da 3 giorni a un mese e mezzo per il GR10 completo',
            pro: [
              'Il **Cirque de Gavarnie** è uno dei paesaggi glaciali più impressionanti d\'Europa, e ci si arriva con una camminata facile',
              'Molto meno frequentati e molto più economici delle Alpi',
              'Fauna eccezionale, con i grifoni e i camosci dei Pirenei',
              'La cultura locale, basca a ovest e catalana a est, è forte e riconoscibile',
            ],
            contro: [
              'Più lontani da tutto: non si uniscono a nessun altro itinerario di questa sezione',
              'Il meteo atlantico è molto variabile, con nebbie frequenti',
              'La rete dei rifugi è meno fitta che sulle Alpi',
            ],
            perChi: 'Chi cerca montagna senza folla, chi ha già fatto le Alpi, chi ha un budget.',
          },
        ],
        raccomandazione:
          'Al primo trekking a tappe: il **Tour du Mont Blanc in versione ridotta**, tre o quattro tappe, per capire cosa vuol dire camminare più giorni di fila dormendo in rifugio. Con esperienza e allenamento: **il TMB completo**, prenotando i rifugi appena aprono, a metà ottobre dell\'anno prima. Per chi vuole montagna vera senza folla: **Vanoise o Écrins**. Il **GR20** solo sapendo bene a cosa si va incontro.',
      },
    ],
    miaEsperienza:
      'In montagna, in Francia, c\'è una cosa che si nota subito e cambia il modo di stare in quota: **il soccorso pubblico è gratuito**. Sembra una nota amministrativa, ma ha un effetto concreto: nessuno esita a chiamare, e il rapporto con il rischio è più sereno che nei paesi dove un intervento in elicottero vuol dire una fattura da migliaia di euro. Poi c\'è la rete dei GR, che esiste dagli anni Quaranta ed è segnata con due bandierine, una bianca e una rossa, dipinte su rocce, alberi e muri per migliaia di chilometri: puoi partire da un paese qualunque e camminare per un mese seguendo dei tratti di vernice. Del Tour du Mont Blanc mi ha spiazzato quanto è internazionale. In rifugio dormi con persone di dieci nazionalità che fanno lo stesso giro in senso opposto, e le ritrovi tre giorni dopo su un colle. E poi quanto cambia il paesaggio girando intorno a una sola montagna. Il versante francese è verticale e ghiacciato; quello italiano si apre su prati larghissimi, con il massiccio come una parete continua; quello svizzero è ordinato e verde. Tre modi diversi di stare sotto la stessa cima. La cosa più dura da guardare è la Mer de Glace. Scendi la scala verso la grotta di ghiaccio e ai lati ci sono i cartelli con gli anni e il livello del ghiacciaio in quegli anni: 1990 qui, 2000 più sotto, 2010 ancora più sotto. E continui a scendere.',
    luoghi: [
      {
        nome: "Tour du Mont Blanc",
        testo: "Circa 165-170 km intorno al massiccio, tra Francia, Italia e Svizzera, con oltre 10.000 metri di dislivello. Di solito si fa in 9-14 giorni, da rifugio a rifugio, in senso antiorario.",
        come: "Partenza da Les Houches o Chamonix; bus e treni per i rientri. Da Chamonix a Les Houches bus locale o treno Mont-Blanc Express in 10-15 minuti: con la carta d'ospite il treno è gratis, il bus solo scontato.",
        quando: "Luglio-metà settembre; i rifugi sono aperti solo in estate.",
        tempo: "9-14 giorni",
        costo: "Sentiero libero; si pagano rifugi e trasporti",
        lat: 45.8908,
        lng: 6.7992,
        consiglio: "I rifugi vanno prenotati con mesi di anticipo. Il Refuge de la Croix du Bonhomme è chiuso per lavori fino al 2029: sulla tappa Les Contamines-Les Chapieux l'ultima sosta prima del colle è il Refuge de la Balme.",
      },
      {
        nome: "Lac Blanc e Grand Balcon",
        testo: "Escursione sopra Chamonix con vista sul massiccio del Monte Bianco, che si specchia nel lago. Il Grand Balcon Nord è un sentiero panoramico a mezza costa.",
        come: "Funivia fino a La Flégère, poi a piedi sul sentiero fino al lago.",
        quando: "Mattina; luglio-settembre.",
        tempo: "mezza giornata",
        lat: 45.9826,
        lng: 6.8889,
        consiglio: "Partire presto per non trovare folla al lago.",
      },
      {
        nome: "Mer de Glace e Montenvers",
        testo: "Uno dei più grandi ghiacciai di Francia, raggiungibile con il trenino a cremagliera del Montenvers. Lungo la scala per scendere sul ghiaccio, cartelli mostrano quanto si è ritirato.",
        come: "Trenino a cremagliera del Montenvers, con partenza da Chamonix.",
        quando: "Mattina; estate e autunno.",
        tempo: "mezza giornata",
        costo: "Biglietto Mer de Glace con treno, telecabina e grotta di ghiaccio 51,30 € (2026)",
        orari: "Treno chiuso dal 2 novembre al 4 dicembre; telecabina e grotta riaprono il 19 dicembre",
        lat: 45.9331,
        lng: 6.9172,
        url: "https://montenversmerdeglace.montblancnaturalresort.com/",
        consiglio: "Il ghiacciaio si è abbassato di decine di metri: i cartelli lo mostrano.",
      },
      {
        nome: "Aiguille du Midi",
        testo: "La funivia sale da Chamonix a 3.842 metri in due tratte, con la terrazza panoramica sul Monte Bianco e il «Pas dans le vide», una cabina di vetro sospesa sul vuoto. Da qui partono la Vallée Blanche e le vie alpinistiche verso il Monte Bianco.",
        come: "Funivia dal centro di Chamonix, circa 20 minuti fino in cima; conviene prenotare online l'orario di salita.",
        quando: "Mattina presto e giornate limpide; in estate la coda si forma presto.",
        tempo: "mezza giornata",
        costo: "Andata e ritorno da 60,20 a 83 € secondo la data (2026)",
        orari: "Chiusa a fine autunno, riapre il 19 dicembre 2026",
        lat: 45.8786,
        lng: 6.8872,
        url: "https://aiguilledumidi.montblancnaturalresort.com/",
        consiglio: "A quasi quattromila metri l'aria è sottile: salire con calma e coprirsi anche in agosto.",
      },
      {
        nome: "Parco della Vanoise",
        testo: "Il primo parco nazionale francese, istituito nel 1963. Sul versante alpino occidentale lo stambecco è facile da vedere. Da Pralognan un sentiero classico sale al rifugio del Col de la Vanoise, sotto la Grande Casse.",
        come: "In auto da Pralognan-la-Vanoise o Bonneval-sur-Arc.",
        quando: "Estate e inizio autunno.",
        tempo: "2-3 giorni",
        costo: "Ingresso al parco libero",
        lat: 45.3825,
        lng: 6.7222,
        url: "https://www.vanoise-parcnational.fr/",
        consiglio: "Portare un binocolo per vedere gli stambecchi.",
      },
      {
        nome: "Écrins: Glacier Blanc",
        testo: "Un'escursione in giornata che porta a contatto con un ghiacciaio vero, sotto la Barre des Écrins, il quattromila più meridionale delle Alpi. Il sentiero sale dal Pré de Madame Carle al rifugio del Glacier Blanc.",
        come: "In auto da Briançon fino a Vallouise e Ailefroide, poi la strada stretta fino al Pré de Madame Carle; da lì a piedi.",
        quando: "Luglio-settembre; la strada finale è chiusa d'inverno.",
        tempo: "1 giorno",
        costo: "Sentiero libero",
        lat: 44.9168,
        lng: 6.4213,
        url: "https://www.ecrins-parcnational.fr/",
        consiglio: "Non scendere sul ghiacciaio senza attrezzatura e guida: ci sono crepacci.",
      },
      {
        nome: "Cirque de Gavarnie (Pirenei)",
        testo: "Un anfiteatro glaciale con pareti alte fino a 1.500 metri e la cascata di Gavarnie, 422 metri, la seconda più alta d'Europa. Patrimonio UNESCO dal 1997. Sopra il circo, la Brèche de Roland è un varco nella cresta di confine con la Spagna.",
        come: "In auto fino a Gavarnie, poi a piedi lungo il sentiero di fondovalle fino al circo.",
        quando: "Estate, mattina presto.",
        tempo: "mezza giornata",
        costo: "Sentiero libero",
        lat: 42.6969,
        lng: -0.0081,
        consiglio: "Salire presto: il sentiero è fangoso in primavera.",
      },
      {
        nome: "Pont d'Espagne e Lac de Gaube",
        testo: "Cascate e ponti di pietra nel Parco nazionale dei Pirenei sopra Cauterets, e più in alto il lago di Gaube con il Vignemale sullo sfondo. È una delle passeggiate più belle e più facili della catena.",
        come: "In auto o in navetta da Cauterets fino al parcheggio del Pont d'Espagne; al lago a piedi in circa un'ora, oppure con telecabina e seggiovia.",
        quando: "Giugno-ottobre; d'inverno è un'area di sci di fondo.",
        tempo: "mezza giornata",
        lat: 42.8311,
        lng: -0.1397,
        consiglio: "Il sentiero delle cascate tra Cauterets e il Pont d'Espagne evita la strada.",
      },
      {
        nome: "Pic du Midi de Bigorre",
        testo: "Un osservatorio astronomico a 2.877 metri, raggiunto in funivia da La Mongie, con una terrazza che domina mezza catena dei Pirenei. Si può restare per la notte e osservare il cielo con gli astronomi.",
        come: "In auto fino a La Mongie, poi funivia in due tratte.",
        quando: "Giornate limpide; d'inverno per il panorama sulla neve.",
        tempo: "mezza giornata",
        costo: "Biglietto visita da 34 €, fino al 25% in meno prenotando in anticipo (stagione 2026/27)",
        orari: "Inverno 2026/27 dal 5 dicembre all'11 aprile, tutti i giorni: salite 9.30-16, chiuso 12.30-14, ultimo rientro alle 17",
        lat: 42.9364,
        lng: 0.1428,
        url: "https://picdumidi.com/",
      },
      {
        nome: "GR20 (Corsica)",
        testo: "Circa 180 chilometri lungo la dorsale montuosa dell'isola, da Calenzana a nord a Conca a sud, in quindici tappe. È considerato il percorso segnalato più duro d'Europa, con tratti attrezzati e passaggi in cui servono le mani.",
        come: "Aereo o traghetto per la Corsica, poi treno o bus fino a Calenzana, vicino a Calvi.",
        quando: "Giugno-settembre; i mesi centrali sono molto caldi nei tratti bassi.",
        tempo: "12-16 giorni, o la metà nord o sud",
        lat: 42.5086,
        lng: 8.8558,
        consiglio: "La metà nord è la più spettacolare e la più dura: chi ha dubbi parta dalla metà sud.",
      },
      {
        nome: "Lac d'Allos (Mercantour)",
        testo: "Uno dei più grandi laghi naturali d'alta quota d'Europa, a oltre 2.200 metri nel Parco nazionale del Mercantour, chiuso da pareti calcaree. Intorno ci sono marmotte e prati fioriti in luglio.",
        come: "In auto da Allos fino al parcheggio del lago, poi circa 45 minuti a piedi; in estate l'accesso alla strada è regolato.",
        quando: "Luglio-settembre.",
        tempo: "mezza giornata",
        costo: "Sentiero libero",
        lat: 44.2333,
        lng: 6.7083,
        url: "https://www.mercantour-parcnational.fr/",
      },
      {
        nome: "Bonneval-sur-Arc",
        testo: "L'ultimo villaggio della Haute-Maurienne, con case di pietra e tetti di lose, ai piedi del Col de l'Iseran. È una porta della Vanoise orientale e degli alpeggi del Beaufort.",
        come: "In auto da Modane in circa un'ora; d'estate il colle dell'Iseran porta a Val d'Isère.",
        quando: "Luglio-settembre per le escursioni.",
        tempo: "1 giorno",
        costo: "Paese libero",
        lat: 45.3722,
        lng: 7.0472,
        consiglio: "Il sentiero verso il rifugio del Carro è un balcone sui ghiacciai di confine.",
      },
    ],
    programmi: [
      {
        titolo: "1 giorno",
        tappe: [
          "Aiguille du Midi alla prima salita del mattino",
          "Discesa a piedi sul Grand Balcon Nord fino al Montenvers",
          "Mer de Glace e rientro in trenino a Chamonix",
        ],
      },
      {
        titolo: "3 giorni",
        tappe: [
          "Giorno 1: Chamonix e Lac Blanc",
          "Giorno 2: Mer de Glace",
          "Giorno 3: tappa del Tour du Mont Blanc",
        ],
      },
      {
        titolo: "Tour du Mont Blanc in 9 giorni",
        tappe: [
          "Giorno 1: Les Houches, partenza verso Les Contamines",
          "Giorno 2: Col du Bonhomme e Les Chapieux",
          "Giorno 3: ingresso in Italia, Val Veny",
          "Giorno 4: Courmayeur",
          "Giorno 5: Rifugio Bonatti",
          "Giorno 6: passaggio in Svizzera dal Col Ferret",
          "Giorno 7: La Fouly e Champex-Lac",
          "Giorno 8: Trient e rientro in Francia",
          "Giorno 9: Lac Blanc e discesa a Chamonix",
        ],
      },
    ],
    zone: [
      {
        nome: "Chamonix",
        perChi: "chi vuole la montagna",
        testo: "Ben servita, con funivie e treni. La carta d'ospite data dagli alloggi rende gratis il treno della valle tra Servoz e Vallorcine e dà sconti sui bus.",
      },
      {
        nome: "Les Houches",
        perChi: "chi vuole risparmiare",
        testo: "Più tranquillo, partenza del tour.",
      },
      {
        nome: "Pralognan o Bonneval-sur-Arc",
        perChi: "chi va in Vanoise",
        testo: "Villaggi di montagna ai margini del parco, con sentieri diretti verso i rifugi.",
      },
      {
        nome: "Cauterets o Gavarnie",
        perChi: "chi va nei Pirenei",
        testo: "Cauterets ha più servizi e terme, Gavarnie è ai piedi del circo.",
      },
    ],
    gite: [
      {
        nome: "Courmayeur e la Skyway",
        distanza: "circa 30 minuti da Chamonix",
        come: "Bus o auto attraverso il traforo del Monte Bianco; la Skyway sale a Punta Helbronner, circa 59-63 € andata e ritorno.",
        testo: "Il versante italiano del massiccio, con la funivia rotante che arriva a 3.466 metri davanti al Dente del Gigante.",
      },
      {
        nome: "Annecy",
        distanza: "circa 1 ora da Chamonix",
        come: "In auto per l'autostrada o in bus.",
        testo: "Il lago e la città vecchia sui canali, per una giornata di riposo dopo il trekking.",
      },
      {
        nome: "Briançon",
        distanza: "circa 45 minuti dal Pré de Madame Carle",
        come: "In auto per Vallouise; Briançon ha la stazione con il treno notturno da Parigi.",
        testo: "La città più alta di Francia, con le fortificazioni di Vauban iscritte all'UNESCO e la città vecchia sulla Grande Gargouille.",
      },
    ],
    sapori: [
      {
        nome: "Tartiflette",
        testo: "Patate, lardo, cipolla e reblochon gratinati."
      },
      {
        nome: "Fondue savoiarda",
        testo: "Formaggi fusi con pane."
      },
      {
        nome: "Diots",
        testo: "Salsicce di maiale della Savoia."
      }
    ],
    attenzioni: [
      "Fuori dalle aree sciistiche il soccorso in montagna in Francia è gratuito: in emergenza chiamare il 112. Un'assicurazione resta consigliata.",
      "Il tempo cambia in fretta: partire presto e controllare le previsioni di Météo-France.",
      "Segnalare la propria escursione al rifugio o a un amico."
    ],
    faq: [
      {
        domanda: "Quanto è difficile il Tour du Mont Blanc?",
        risposta: "Non è tecnico ma è faticoso: tappe di sei-otto ore con spesso otto-novecento metri di salita e altrettanti di discesa. Serve allenamento, non esperienza alpinistica.",
      },
      {
        domanda: "Quando si prenotano i rifugi del TMB?",
        risposta: "Dall'autunno prima: per l'estate 2027 la piattaforma ufficiale montourdumontblanc.com ha aperto le prenotazioni il 15 ottobre 2026. I più richiesti, come il Bonatti e l'Elisabetta sul versante italiano, si riempiono per primi. L'itinerario si costruisce sulle disponibilità dei rifugi.",
      },
      {
        domanda: "Quanto costa salire sull'Aiguille du Midi?",
        risposta: "Tra 60,20 e 83 € andata e ritorno nel 2026, secondo la data e la fascia oraria. Conviene prenotare online l'orario di salita, soprattutto in estate.",
      },
      {
        domanda: "Il soccorso in montagna è gratuito in Francia?",
        risposta: "Il soccorso dei reparti pubblici in montagna è in linea di principio gratuito, mentre quello sulle piste da sci si paga. In emergenza si chiama il 112; un'assicurazione per rimpatrio e spese mediche resta consigliata.",
      },
      {
        domanda: "Il GR20 è adatto a chi è alle prime armi?",
        risposta: "No: ha passaggi su roccia in cui servono le mani, tratti con catene e dislivelli enormi, e ritirarsi a metà è complicato. Per un primo trekking a tappe è meglio il TMB in versione ridotta.",
      },
      {
        domanda: "Qual è il periodo migliore per camminare nelle Alpi francesi?",
        risposta: "Da metà giugno a metà settembre, con settembre come mese migliore: aria limpida e meno gente. A giugno i colli alti possono avere ancora nevai.",
      },
    ],
    esperienzeSlugs: ['tour-du-mont-blanc', 'gr20-corsica', 'mer-de-glace'],
    tripSlugs: ['tour-du-mont-blanc'],
    imageAlt: 'Il Mont Pourri innevato e l\'Aiguille Rouge sopra i boschi e i pascoli di Sainte-Foy-Tarentaise, nelle Alpi francesi',
    immagine: '/images/francia/montagne-francesi.jpg',
  },
]
