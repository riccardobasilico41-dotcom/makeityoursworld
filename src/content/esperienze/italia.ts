import type { Esperienza } from '@/lib/types'

// Nessun nome di rifugio, hotel, ristorante o cantina è stato inventato.
// Prezzi e regole di accesso cambiano ogni stagione: vanno riverificati.

export const esperienzeItalia: Esperienza[] = [
  {
    slug: 'alta-via-1',
    paeseSlug: 'italia',
    destinazioneSlug: 'dolomiti',
    nome: 'Alta Via 1 delle Dolomiti',
    localita: 'Da Lago di Braies a Belluno, Alto Adige e Veneto',
    cosE:
      'Il trekking a tappe più classico delle Dolomiti: circa 125 chilometri da nord a sud, dal Lago di Braies fino a Belluno, dormendo nei rifugi. Si attraversano il Parco Fanes-Sennes-Braies, le Tofane, il gruppo del Pelmo e le Dolomiti Bellunesi, con un dislivello complessivo di diverse migliaia di metri distribuito su 8-12 tappe.',
    percheFarla:
      'Le Dolomiti vanno viste così: camminandoci dentro per giorni invece che da un parcheggio, con lo zaino leggero perché a cena e al letto pensano i rifugi. È il modello alpino, e una rete così fitta non c\'è da nessun\'altra parte al mondo.',
    durata: '8-12 giorni a seconda di come si accorpano le tappe; esistono versioni ridotte di 4-5 giorni',
    periodo:
      '**da fine giugno a metà settembre**, la finestra in cui i rifugi sono aperti. A giugno i nevai residui sui passi alti sono una variabile seria; a fine settembre i rifugi cominciano a chiudere e le giornate si accorciano. **Settembre è il mese migliore**: meno gente, aria limpida, rifugi ancora attivi fino a fine mese.',
    costo:
      'mezza pensione in rifugio indicativamente 60-80 € a notte, con sconti importanti per i soci CAI e delle associazioni alpinistiche affiliate: la tessera si ripaga in tre notti. Aggiungere pranzi al sacco, funivie dove si usano e il rientro.',
    comePrenotare:
      '**I rifugi si prenotano da gennaio-febbraio per l\'estate**, e per le camere private anche prima: è il vincolo che determina tutto il resto. Si prenota direttamente con ogni rifugio, per telefono o email, oppure attraverso il portale di prenotazione del CAI dove disponibile. L\'itinerario va costruito tutto prima, perché le tappe si incastrano e spostarne una vuol dire rifare tutto.',
    cosaPortare:
      'Zaino da 30-40 litri e non di più, sacco lenzuolo (obbligatorio in tutti i rifugi), scarponi rodati, strati per temperature che dai 25 gradi del fondovalle scendono vicino allo zero di notte in quota, guscio antipioggia, torcia frontale e **contanti**, perché in molti rifugi la carta non si usa: non c\'è linea. Tappi per le orecchie, per le camerate.',
    perChiEAdatta:
      'Servono allenamento e abitudine a camminare più giorni di fila con lo zaino, non tecnica alpinistica: l\'Alta Via 1 è la più accessibile delle Alte Vie e non ha tratti attrezzati obbligatori, ma le tappe sono lunghe e i dislivelli seri. Chi non ha mai fatto un trekking a tappe faccia una versione ridotta.',
    miaEsperienza:
      'La prima cosa che ho imparato è che nelle Dolomiti i numeri ingannano: una tappa di dodici chilometri sembra corta, poi ha novecento metri di salita e altrettanti di discesa, e alle cinque del pomeriggio le gambe la sentono. La seconda è che il rifugio cambia tutto. Si arriva stanchi, si tolgono gli scarponi all\'ingresso come impone la regola, si cena alle sette a tavolate comuni con altre venti persone che hanno fatto lo stesso percorso in senso opposto, e alle dieci si spengono le luci, alla lettera. Il giorno dopo si parte alle sette. Dopo tre giorni quel ritmo ti entra nel corpo, e uscirne al ritorno è la parte difficile. Prima di tutto bisogna conoscere il calendario delle prenotazioni: i rifugi dell\'Alta Via 1 si esauriscono da febbraio, e chi ci pensa a giugno per agosto non parte. Poi c\'è la regola dei temporali, che sembra folklore e invece è seria: qui d\'estate i temporali pomeridiani sono regolari, e si parte alle sette per essere al rifugio prima delle due.',
    giudizio: 'imperdibile',
    alternative: [
      'L\'Alta Via 2, più lunga e più impegnativa, con tratti attrezzati',
      'Una versione ridotta di 4-5 tappe, per chi non ha mai fatto un trekking a rifugi',
      'Il giro del Sassolungo o dell\'Alpe di Siusi in giornata, per chi vuole solo assaggiare',
    ],
    tripSlugs: ['dolomiti-roadtrip'],
    imageAlt: 'La casetta delle barche sul Lago di Braies, punto di partenza dell\'Alta Via 1, con le pareti dolomitiche sullo sfondo',
    immagine: '/images/italia/alta-via-1.jpg',
  },
  {
    slug: 'tre-cime-lavaredo',
    paeseSlug: 'italia',
    destinazioneSlug: 'dolomiti',
    nome: 'Il giro delle Tre Cime di Lavaredo',
    localita: 'Parco Naturale Tre Cime, tra Alto Adige e Veneto',
    cosE:
      'L\'anello attorno alla base delle Tre Cime, circa 10 chilometri con 350 metri di dislivello, che parte dal Rifugio Auronzo e passa dal Rifugio Lavaredo, dalla Forcella Lavaredo, dal Rifugio Locatelli, con la vista classica sulle tre pareti nord, e rientra dal versante opposto.',
    percheFarla:
      'È il simbolo delle Dolomiti, e il giro completo mostra le tre cime da tutti i lati: la sagoma che si conosce dalle fotografie è quella vista dal Locatelli, e per arrivarci bisogna camminare.',
    durata: '3-4 ore per l\'anello completo con soste',
    periodo:
      'da fine giugno a inizio ottobre, quando la strada è aperta. **Il momento giusto è l\'alba o il tardo pomeriggio**: nelle ore centrali di luglio e agosto il sentiero è una fila continua.',
    costo:
      '**pedaggio della strada attorno ai 40 € per auto**, valido 12 ore dall\'orario prenotato, oltre a moto, camper e bus con tariffe proprie. Il sentiero in sé è gratuito.',
    comePrenotare:
      '**Dal 2026 l\'accesso in auto al parcheggio del Rifugio Auronzo richiede prenotazione online obbligatoria con fascia oraria**, oltre al pedaggio: chi arriva senza torna indietro. La prenotazione si fa sul portale ufficiale e le fasce migliori si esauriscono. In alternativa si sale in bus dai fondovalle, o a piedi da Misurina o dalla Val Fiscalina: si faceva così prima, e il problema non si pone.',
    cosaPortare:
      'Scarpe da trekking (il fondo è sassoso e irregolare), acqua, strati: a 2.400 metri il vento gira e la temperatura cambia in fretta. Contanti per i rifugi lungo il percorso.',
    perChiEAdatta:
      'A quasi tutti: il dislivello è modesto e il sentiero è largo e ben tracciato. È forse l\'escursione dolomitica più accessibile in rapporto a quello che si vede, ed è anche il motivo per cui è così affollata.',
    miaEsperienza:
      'È l\'escursione più famosa delle Dolomiti, e bisogna sapere bene in cosa ci si infila. Nel pieno di agosto, tra le dieci e le quattro, il sentiero attorno alle Tre Cime è una processione: si cammina in fila, si aspetta per fare una fotografia al Locatelli, e il parcheggio del Rifugio Auronzo si riempie prestissimo, tanto che dal 2026 hanno dovuto introdurre la prenotazione obbligatoria della strada. Alle sei e mezza del mattino però è un altro posto. Le pareti nord sono ancora in ombra e il sole prende le cime dall\'altro lato, l\'aria è ferma, e per la prima ora si incontra pochissima gente. La vista dal parcheggio si ha appena scesi dall\'auto; il giro però lo vale il tratto dopo la Forcella Lavaredo, quando ci si gira e le tre pareti nord si allineano come nelle fotografie. Chi vuole evitare del tutto il pedaggio e la coda può salire a piedi dalla Val Fiscalina: è una giornata intera, e si faceva così prima che ci fosse la strada.',
    giudizio: 'la-rifarei',
    alternative: [
      'Il giro del Sassolungo o il sentiero delle Odle, altrettanto spettacolari e molto meno affollati',
      'Il Lago di Sorapis, con il turchese da farina glaciale, anch\'esso contingentato ma meno battuto',
      'Salire alle Tre Cime a piedi dalla Val Fiscalina, evitando pedaggio e prenotazione',
    ],
    tripSlugs: ['dolomiti-roadtrip'],
    imageAlt: "Le Tre Cime di Lavaredo dorate all'alba sopra la valle in ombra, viste dal drone",
    immagine: '/images/italia/tre-cime-alba-riccardo.jpg',
  },
  {
    slug: 'via-ferrata-dolomiti',
    paeseSlug: 'italia',
    destinazioneSlug: 'dolomiti',
    nome: 'Una via ferrata',
    localita: 'Dolomiti, in tutte le province',
    cosE:
      'Un percorso attrezzato su parete rocciosa con cavi d\'acciaio, scale e pioli fissati alla roccia, che si percorre assicurati con un kit specifico. Le ferrate dolomitiche nascono in gran parte dalle opere militari della Prima guerra mondiale, e oggi sono la rete più fitta al mondo.',
    percheFarla:
      'Permette di arrivare in posti verticali senza essere alpinisti, e nelle Dolomiti molte ferrate passano dentro gallerie e camminamenti scavati nella roccia dai soldati tra il 1915 e il 1917: oltre alla parete, si sale dentro la storia.',
    durata: 'da 2 a 8 ore secondo l\'itinerario',
    periodo:
      'da fine giugno a settembre, quando la roccia è asciutta e libera da neve. **Mai con temporali in arrivo**: il cavo d\'acciaio è un conduttore, ed è la ragione per cui si parte presto e si è fuori dalla parete entro il primo pomeriggio.',
    costo: 'noleggio del kit completo (imbrago, set da ferrata con dissipatore, casco) indicativamente 15-25 € al giorno; una guida alpina per un gruppo piccolo costa molto di più ma è l\'investimento giusto la prima volta',
    comePrenotare:
      'Le ferrate non si prenotano: si va. Quello che va prenotato è il noleggio dell\'attrezzatura nei periodi di punta e, la prima volta, una **guida alpina**. È fondamentale scegliere l\'itinerario in base alla difficoltà reale: le ferrate hanno scale di difficoltà, e «facile» non vuol dire banale.',
    cosaPortare:
      '**Kit da ferrata omologato con dissipatore** (niente imbragature improvvisate né moschettoni da arrampicata generici), casco, guanti, scarponi con suola rigida. Acqua e strati. La torcia se il percorso passa in galleria.',
    perChiEAdatta:
      'Bisogna non soffrire di vertigini, avere una discreta forza nelle braccia e soprattutto saper gestire l\'esposizione. **Non è un\'escursione con le catene**: si sta su pareti verticali con centinaia di metri sotto. La prima volta si va con una guida, punto.',
    miaEsperienza:
      'La ferrata fa capire cosa sono le Dolomiti: si passa dal camminare su un sentiero al salire una parete verticale con il vuoto sotto i piedi, e il cambio di prospettiva è immediato. Tecnicamente non è difficile (ci si aggancia al cavo con due moschettoni e si sale): la parte difficile è la testa. Ci sono tratti in cui si è appesi a una scala metallica su una parete strapiombante e sotto ci sono trecento metri d\'aria, e lì la differenza tra chi regge e chi no non ha niente a che vedere con l\'allenamento. A distinguere le ferrate dolomitiche da quelle di altre zone alpine è la storia: molti percorsi seguono le opere militari della Grande Guerra, e si attraversano gallerie scavate a mano nella roccia, postazioni, camminamenti. Sul Lagazuoi si cammina dentro una montagna che gli austriaci e gli italiani si sono scavati addosso per due anni. Due cose non si discutono, e vanno dette senza giri di parole: **il kit deve essere omologato con dissipatore**, e non si entra in parete con un temporale in arrivo. Il soccorso alpino in Italia si paga, e questi due errori sono la ragione più frequente per cui viene chiamato.',
    giudizio: 'imperdibile',
    alternative: [
      'Il Sentiero delle Gallerie del Lagazuoi, la parte storica con molta meno esposizione',
      'Un sentiero attrezzato di difficoltà bassa, per capire se l\'esposizione è gestibile prima di impegnarsi',
    ],
    tripSlugs: ['dolomiti-roadtrip'],
    imageAlt: 'Alpinisti con imbrago e casco lungo il cavo della via ferrata del Piz de Lech tra le rocce, Alta Badia',
    immagine: '/images/italia/via-ferrata-dolomiti.jpg',
  },
  {
    slug: 'sellaronda',
    paeseSlug: 'italia',
    destinazioneSlug: 'sciare-in-italia',
    nome: 'Il giro del Sellaronda',
    localita: 'Gruppo del Sella, tra Val Gardena, Val Badia, Arabba e Val di Fassa',
    cosE:
      'Il giro completo sugli sci attorno al massiccio del Sella, attraversando quattro passi dolomitici e quattro valli in una sola giornata, con circa 26 chilometri di discese e altrettanti di risalite. Si può fare in senso orario (indicato in arancione) o antiorario (in verde).',
    percheFarla:
      'Non c\'è in nessun altro comprensorio al mondo: si gira attorno a un intero massiccio dolomitico usando solo gli sci e gli impianti, attraversando quattro valli con quattro lingue e quattro cucine, e si torna al punto di partenza.',
    durata: 'una giornata intera, 5-6 ore effettive senza contare le soste',
    periodo:
      'da dicembre ad aprile, con la stagione completa. **Va fatto partendo presto, entro le nove**: gli ultimi impianti chiudono nel primo pomeriggio, e chi parte tardi rischia di restare dalla parte sbagliata del massiccio.',
    costo: 'compreso nello skipass Dolomiti Superski, con il giornaliero adulto 2026/27 a 89 € in alta stagione e 80 € in stagione ordinaria',
    comePrenotare:
      'Non si prenota. Serve però lo skipass Dolomiti Superski (o almeno quello valido per tutte le aree attraversate) e serve controllare il meteo: con vento forte gli impianti dei passi chiudono e il giro si interrompe, lasciando a valle dalla parte opposta rispetto all\'auto.',
    cosaPortare:
      'Uno skipass valido su tutte le aree, il telefono carico e una copia della mappa del giro. **Il piano B**: sapere in anticipo come si torna con i mezzi se il giro si interrompe, perché i bus di collegamento tra le valli esistono ma sono lunghi.',
    perChiEAdatta:
      'A sciatori di livello intermedio: le piste sono in gran parte blu e rosse, senza difficoltà tecniche, ma sono sei ore di sci con poche pause. Più della pendenza, conta la resistenza.',
    miaEsperienza:
      'Il Sellaronda è la cosa più bella che si possa fare sugli sci in Italia e, nelle settimane sbagliate, anche una delle più frustranti. L\'idea è perfetta: si parte al mattino, si scende in una valle, si risale un passo, si scende nella successiva, e a un certo punto ci si accorge di aver girato attorno a un massiccio intero e di essere in una valle dove si parla ladino invece che tedesco. Il problema è che nelle settimane di punta lo fanno tutti insieme, e a metà giornata le code agli impianti dei passi diventano lunghe: il giro che dovrebbe durare cinque ore ne dura sette, con l\'ansia crescente che l\'ultima seggiovia chiuda. La regola pratica che risolve quasi tutto: **partire alle nove in punto**. Il senso antiorario è il meno battuto, ma io il giro l\'ho fatto tante volte in tutti e due i sensi, e vanno bene entrambi. E controllare il vento la sera prima, perché è il vento a chiudere gli impianti dei passi, e restare bloccati dalla parte opposta rispetto all\'auto vuol dire due ore di bus di valle.',
    giudizio: 'imperdibile',
    alternative: [
      'Il Giro della Grande Guerra, l\'altro anello sciistico dolomitico, meno battuto e con le postazioni storiche lungo il percorso',
      'Una giornata concentrata su una sola valle, per chi vuole sciare invece che spostarsi',
    ],
    tripSlugs: ['settimana-bianca'],
    imageAlt: "Il Gruppo del Sella sopra i tornanti del passo e i pascoli d'autunno, sul giro del Sellaronda",
    immagine: '/images/italia/gruppo-sella-tornanti-riccardo.jpg',
  },
  {
    slug: 'scialpinismo-ciaspole',
    immagine: '/images/italia/scialpinismo-ciaspole.jpg',
    paeseSlug: 'italia',
    destinazioneSlug: 'sciare-in-italia',
    nome: 'Scialpinismo e ciaspole',
    localita: 'Tutto l\'arco alpino e l\'Appennino',
    cosE:
      'La montagna invernale senza impianti: lo scialpinismo sale con le pelli di foca applicate sotto gli sci e scende fuoripista, le ciaspole permettono di camminare sulla neve fresca senza sprofondare. Entrambi portano dove gli impianti non arrivano.',
    percheFarla:
      'È l\'unico modo di stare in montagna d\'inverno in silenzio, e il rapporto tra fatica e ricompensa è tutt\'altro rispetto allo sci in pista: si sale per due ore per una discesa di venti minuti su neve che nessuno ha toccato.',
    durata: 'da mezza giornata a itinerari di più giorni con notti in rifugio invernale',
    periodo:
      'da dicembre ad aprile, con marzo e aprile come mesi migliori per lo scialpinismo primaverile. **Le condizioni della neve contano più della data**, e vanno controllate prima di partire.',
    costo: 'noleggio attrezzatura scialpinistica indicativamente 30-50 € al giorno, ciaspole 10-15 €; una guida alpina per una giornata è la spesa più sensata la prima volta',
    comePrenotare:
      'Niente da prenotare, salvo la guida e i rifugi invernali. Quello che va fatto prima è **leggere il bollettino valanghe**, che in Italia viene emesso quotidianamente per ogni settore alpino con una scala da 1 a 5, e adeguare l\'itinerario al grado di pericolo.',
    cosaPortare:
      '**ARTVA, pala e sonda, e saperli usare.** Sono l\'unica cosa che permette di recuperare una persona sepolta da una valanga nei primi quindici minuti, prima che le probabilità di sopravvivenza crollino. Chi non ha fatto un corso di autosoccorso vada con una guida. Poi: strati, occhiali, crema solare (la neve riflette), torcia frontale e cibo.',
    perChiEAdatta:
      'Le ciaspole sono per tutti su itinerari facili. Lo scialpinismo richiede di saper sciare bene fuoripista e, soprattutto, di saper valutare il rischio valanghe, oppure di andare con qualcuno che sappia farlo. **Non è sci in pista con una salita davanti.**',
    miaEsperienza:
      'La prima volta che si sale con le pelli si capisce che è un altro sport: si cammina per due ore in silenzio, con il rumore degli sci sulla neve e basta, e mentre gli impianti portano centinaia di persone sulla stessa pista, qui non c\'è nessuno. Poi si arriva in cima, si tolgono le pelli, e i venti minuti di discesa su neve fresca valgono le due ore di salita: lo dice chiunque abbia provato, e sembra retorica finché non succede. Ma una cosa va detta senza giri di parole, perché è il motivo per cui ogni inverno in Italia muoiono persone in montagna: **il rischio valanghe è reale, si legge in un bollettino pubblico e lo si sottovaluta di continuo**. ARTVA, pala e sonda non bastano se non si sa usarli, e non bastano comunque se si entra su un pendio a 35 gradi con il bollettino a 3. La prima volta si va con una guida alpina, si fa un corso di autosoccorso, e poi si decide. Le ciaspole, per chi non vuole entrare in questo mondo, danno il novanta per cento del silenzio con una frazione del rischio.',
    giudizio: 'la-rifarei',
    alternative: [
      'Le ciaspole su itinerari segnati, che danno la montagna invernale senza il rischio valanghe dei pendii aperti',
      'Lo sci di fondo, su anelli battuti, per chi cerca la fatica senza l\'esposizione',
    ],
    tripSlugs: ['settimana-bianca'],
    imageAlt: 'Scialpinisti in fila che salgono con le pelli lungo una cresta innevata, in bianco e nero',
  },
  {
    slug: 'roma-sotterranea',
    paeseSlug: 'italia',
    destinazioneSlug: 'roma',
    nome: 'Roma sotterranea',
    localita: 'Roma, vari siti nel centro',
    cosE:
      'La città sotto la città: la Basilica di San Clemente, dove si scende attraverso tre livelli fino a un mitreo del II secolo; le Case Romane del Celio sotto i Santi Giovanni e Paolo; la Domus Aurea di Nerone, visitabile con visite guidate a numero molto limitato; le catacombe lungo l\'Appia.',
    percheFarla:
      'È il modo più diretto di capire cosa vuol dire «stratificazione»: a San Clemente si entra in una basilica del XII secolo, si scende a una del IV, e da lì si scende ancora a un edificio romano del I secolo con un tempio di Mitra: tre epoche una sopra l\'altra, a due rampe di scale di distanza.',
    durata: '1-2 ore per sito',
    periodo:
      'tutto l\'anno, e d\'estate è il modo migliore di passare le ore centrali: sottoterra la temperatura è costante attorno ai 15 gradi mentre in superficie ce ne sono 38.',
    costo: 'ingressi contenuti per San Clemente e le Case Romane; la Domus Aurea ha una visita guidata con biglietto più alto',
    comePrenotare:
      'San Clemente e le Case Romane si visitano senza grande difficoltà. **La Domus Aurea va prenotata con largo anticipo**: le visite sono guidate, a gruppi piccoli, in un cantiere di restauro permanente, e i posti si esauriscono. Alcune catacombe chiudono un giorno a settimana, diverso per ciascuna.',
    cosaPortare: 'Una felpa anche d\'estate (sottoterra fa fresco e c\'è umidità) e scarpe con suola che tenga: i pavimenti sono bagnati e irregolari.',
    perChiEAdatta:
      'A tutti, con l\'avvertenza per chi soffre di claustrofobia: alcuni passaggi sono stretti e bassi, e nella Domus Aurea si cammina in ambienti sotterranei per un\'ora.',
    miaEsperienza:
      'San Clemente è il posto che spiega Roma meglio di qualsiasi guida, e ci va una frazione delle persone che fanno la fila al Colosseo a quattrocento metri di distanza. Si entra in una basilica medievale con un mosaico absidale dorato, si paga qualche euro, si scende una scala e ci si trova in una basilica paleocristiana del quarto secolo con gli affreschi ancora sui muri; si scende ancora e c\'è un edificio romano del primo secolo con dentro un mitreo, un tempio del culto di Mitra con l\'altare al centro e le panche di pietra ai lati, e si sente scorrere l\'acqua di un canale sotterraneo che porta ancora acqua da duemila anni. Tre livelli, tre religioni, novecento anni di distanza tra il primo e l\'ultimo. L\'altra cosa che vale, e dove sono entrato, è la Domus Aurea, ed è diversa: è la villa che Nerone si fece costruire dopo l\'incendio del 64 e che i suoi successori seppellirono di proposito per cancellarne la memoria. Si visita con il casco, dentro un cantiere, ed è proprio questo a renderla impressionante: è uno scavo in corso.',
    giudizio: 'imperdibile',
    alternative: [
      'Le catacombe di San Callisto o San Sebastiano lungo l\'Appia Antica',
      'Il complesso archeologico di Vicus Caprarius, la «città dell\'acqua» sotto la zona di Fontana di Trevi',
    ],
    tripSlugs: ['roma-4-giorni', 'grandi-citta-italia'],
    imageAlt: 'Un affresco del IX secolo nella basilica inferiore di San Clemente, il livello sotterraneo sotto la chiesa attuale, Roma',
    immagine: '/images/italia/roma-sotterranea.jpg',
  },
  {
    slug: 'appia-antica',
    paeseSlug: 'italia',
    destinazioneSlug: 'roma',
    nome: 'L\'Appia Antica a piedi',
    localita: 'Parco dell\'Appia Antica, Roma',
    cosE:
      'La «regina delle vie», aperta nel 312 a.C., che usciva da Roma verso sud fino a Brindisi. Il primo tratto dentro il parco regionale conserva il basolato originale, i sepolcri ai lati, i resti delle ville e, poco oltre, gli acquedotti del Parco degli Acquedotti.',
    percheFarla:
      'Si cammina su una strada romana originale, con le pietre segnate dai carri, a mezz\'ora dal Colosseo. E la domenica è chiusa al traffico e diventa il posto più bello e meno visitato di Roma.',
    durata: 'da 2 ore a una giornata, secondo quanto si prosegue',
    periodo:
      'tutto l\'anno; **la domenica il tratto principale è chiuso al traffico**, ed è il giorno giusto. Primavera e autunno sono ideali; d\'estate serve partire presto perché l\'ombra è discontinua.',
    costo: 'gratuito camminare; le catacombe, la Villa dei Quintili e il Mausoleo di Cecilia Metella hanno biglietti separati o cumulativi',
    comePrenotare:
      'Nulla da prenotare per la passeggiata. Le biciclette si noleggiano all\'ingresso del parco, ed è un buon modo per coprire più chilometri, sapendo che sul basolato romano si sobbalza parecchio.',
    cosaPortare: 'Acqua, cappello e scarpe con suola robusta: i basoli sono grandi, sconnessi e scivolosi quando piove.',
    perChiEAdatta: 'A tutti. Il percorso è pianeggiante; l\'unica difficoltà è il fondo irregolare della pavimentazione antica.',
    miaEsperienza:
      'È la cosa che consiglio sempre a chi dice di aver «già visto Roma». Si prende un autobus, si scende all\'inizio del parco e si comincia a camminare su una strada aperta nel 312 avanti Cristo, con il basolato originale sotto i piedi, i pini marittimi ai lati e i sepolcri delle famiglie romane affacciati sulla via: le tombe stavano fuori dalle mura, lungo le strade, per essere viste da chi passava. La domenica la strada è chiusa al traffico e ci sono ciclisti, famiglie e gente che corre: è un parco urbano che è anche un sito archeologico, e nessuno dei milioni di visitatori del centro storico ci arriva. Proseguendo si arriva alla Villa dei Quintili, così bella che l\'imperatore Commodo fece uccidere i proprietari per prendersela (una storia che rende bene l\'idea del posto), e poco più in là c\'è il Parco degli Acquedotti, dove sei acquedotti romani attraversano un prato con gli archi ancora in piedi. È l\'esatto contrario della Roma in coda: si cammina per chilometri in mezzo a duemila anni di roba e c\'è silenzio.',
    giudizio: 'imperdibile',
    alternative: [
      'Il Parco degli Acquedotti da solo, raggiungibile in metropolitana, per chi ha meno tempo',
      'Il quartiere dell\'EUR o la Garbatella, per una Roma novecentesca che quasi nessuno visita',
    ],
    tripSlugs: ['roma-4-giorni', 'grandi-citta-italia'],
    imageAlt: 'Il basolato dell\'Appia Antica tra pini marittimi, cipressi e resti di sepolcri romani',
    immagine: '/images/italia/appia-antica.jpg',
  },
  {
    slug: 'cupola-brunelleschi',
    paeseSlug: 'italia',
    destinazioneSlug: 'firenze',
    nome: 'Salire la cupola di Brunelleschi',
    localita: 'Duomo di Santa Maria del Fiore, Firenze',
    cosE:
      'La salita dei 463 gradini fino alla lanterna della cupola, passando tra i due gusci, quello interno e quello esterno, che Brunelleschi progettò autoportanti, senza centine, risolvendo un problema che era rimasto aperto per più di un secolo dopo l\'inizio della costruzione del Duomo.',
    percheFarla:
      'Oltre al panorama, si attraversa l\'interno di una struttura che è ancora oggi la più grande cupola in muratura mai costruita, si passa a pochi centimetri dagli affreschi del Giudizio Universale, e si vede la tecnica del mattone a spinapesce che la tiene in piedi.',
    durata: '1 ora circa la salita e la discesa',
    periodo:
      'tutto l\'anno. **La prima fascia del mattino** è quella giusta: meno gente sulle scale, che sono strette e a senso unico, e luce migliore dalla lanterna.',
    costo: 'compreso nel biglietto cumulativo del complesso del Duomo, che include anche battistero, campanile, cripta e museo',
    comePrenotare:
      '**Prenotazione obbligatoria con fascia oraria assegnata**, e le fasce si esauriscono con giorni di anticipo in alta stagione. Si prenota sul sito ufficiale del complesso del Duomo. Senza prenotazione non si sale.',
    cosaPortare:
      'Poco o niente: gli zaini grandi non sono ammessi. Scarpe comode. Chi ha problemi di claustrofobia lo valuti prima: alcuni tratti sono corridoi stretti tra i due gusci, a senso unico e senza possibilità di tornare indietro.',
    perChiEAdatta:
      'Serve una discreta condizione: sono 463 gradini senza ascensore e senza punti di sosta veri. Sconsigliata a chi soffre di claustrofobia o ha problemi cardiaci: è scritto anche all\'ingresso, e non è una formalità.',
    miaEsperienza:
      'La salita alla cupola è una delle poche esperienze turistiche italiane in cui la coda vale la pena, a una condizione: prenotare la prima fascia. Alle otto e mezza si sale con poche persone davanti, e la parte interessante è il percorso: si sale **dentro la cupola**, nell\'intercapedine tra i due gusci, su scale che seguono la curvatura. A un certo punto si esce su un ballatoio interno e ci si trova a pochi metri dagli affreschi del Giudizio Universale di Vasari e Zuccari, che dal basso sono lontanissimi: da lì si vedono i dannati a grandezza reale. Poi si continua a salire, le scale si stringono e si inclinano seguendo la cupola, e alla fine si esce sulla lanterna con tutta Firenze sotto e le colline intorno. Quello che resta però è la tecnica: Brunelleschi vinse il concorso proponendo di costruirla senza centine (l\'impalcatura di legno che fino ad allora sosteneva una volta durante la costruzione), con i mattoni disposti a spinapesce che si sostengono da soli. Lo si vede salendo, nei tratti in cui la muratura è a vista. Nessuno è mai riuscito a ricostruire con certezza tutto il procedimento.',
    giudizio: 'imperdibile',
    alternative: [
      'Il campanile di Giotto, accanto, con la stessa vista e la cupola nell\'inquadratura, ma senza l\'esperienza dell\'interno',
      'San Miniato al Monte al tramonto, gratuito, con il panorama migliore sulla città',
    ],
    tripSlugs: ['firenze-3-giorni', 'grandi-citta-italia'],
    imageAlt: 'I visitatori affacciati alla terrazza della lanterna in cima alla cupola di Brunelleschi, Firenze',
    immagine: '/images/italia/cupola-brunelleschi.jpg',
  },
  {
    slug: 'venezia-alba',
    paeseSlug: 'italia',
    destinazioneSlug: 'venezia',
    nome: 'Venezia all\'alba',
    localita: 'Venezia, sestieri centrali e mercato di Rialto',
    cosE:
      'La città nelle due ore prima che arrivino i treni e le navi: le calli vuote, le barche delle consegne che scaricano, il mercato del pesce di Rialto in piena attività, i bacari che aprono per chi va al lavoro.',
    percheFarla:
      'È l\'unica finestra in cui Venezia è come ce la si aspetta, ed è gratis. Le stesse calli che alle undici sono un flusso compatto, alle sette sono vuote e si sente l\'acqua battere contro i muri.',
    durata: '2-3 ore, dall\'alba fino alle nove',
    periodo:
      'tutto l\'anno, con l\'inverno che aggiunge la nebbia sulla laguna. Il **mercato del pesce di Rialto è chiuso la domenica e il lunedì**, quindi quei due giorni si sceglie un altro percorso.',
    costo: 'gratuito, salvo il vaporetto e il caffè',
    comePrenotare:
      'Niente da prenotare. **L\'unico requisito è dormire in centro**: chi alloggia a Mestre o arriva in giornata non può farlo, ed è il vero motivo per spendere di più e dormire una notte in città.',
    cosaPortare: 'Poco. D\'inverno qualcosa di caldo: l\'umidità della laguna al mattino entra nelle ossa più del freddo secco.',
    perChiEAdatta: 'A chiunque riesca ad alzarsi presto in vacanza: è l\'unica difficoltà.',
    miaEsperienza:
      'È il consiglio che cambia di più il giudizio su Venezia, e costa solo una sveglia. Alle sette del mattino la calle che porta a Rialto, che alle undici è una fila compatta di persone che si muove a scatti, è vuota. Si sentono i motori delle barche delle consegne, i carrelli sui ponti, le serrande che si alzano. Al mercato del pesce, sotto la loggia, i banchi sono già in piena attività dalle cinque: si vende ai ristoranti e alle massaie, si urla, e ci sono pesci che nel resto d\'Italia non si vedono, come le moeche, i granchi in muta, che si pescano poche settimane l\'anno. Poi si entra in un bacaro, si prende un caffè o già un\'ombra di bianco con un cicheto in piedi al banco accanto a gente che va al lavoro, e per un\'ora Venezia è una città vera. Alle dieci arrivano i treni e finisce. Chi giudica Venezia avendola vista solo tra le dieci e le cinque, sugli assi principali, ha visto una cosa che non esiste il resto del tempo.',
    giudizio: 'imperdibile',
    alternative: [
      'Venezia dopo le sette di sera, la seconda finestra, quando chi è venuto in giornata è ripartito',
      'Il campanile di San Giorgio Maggiore, con la vista migliore su San Marco e senza la coda del campanile principale',
    ],
    tripSlugs: ['venezia-3-giorni', 'grandi-citta-italia'],
    imageAlt: 'Le gondole ormeggiate sul Bacino di San Marco all\'alba, con l\'isola di San Giorgio Maggiore sullo sfondo',
    immagine: '/images/italia/venezia-alba.jpg',
  },
  {
    slug: 'pompei-ercolano',
    paeseSlug: 'italia',
    destinazioneSlug: 'napoli',
    nome: 'Pompei ed Ercolano',
    localita: 'Provincia di Napoli, ai piedi del Vesuvio',
    cosE:
      'Le due città sepolte dall\'eruzione del 79 d.C. Pompei, coperta da metri di cenere e lapilli, è vastissima (sessantasei ettari) e conserva la struttura urbana intera. Ercolano, investita da flussi piroclastici e fango, è molto più piccola ma conserva i piani superiori, le travi di legno carbonizzate e perfino i mobili.',
    percheFarla:
      'Nessun altro posto al mondo ha una città romana fermata in un giorno preciso e rimasta lì. E le due si completano a vicenda: Pompei dà la scala, Ercolano il dettaglio.',
    durata: '4-5 ore per Pompei, 2-3 per Ercolano',
    periodo:
      'da ottobre ad aprile per evitare il caldo. **A Pompei d\'estate non c\'è ombra su sessantasei ettari**, e ogni anno ci sono malori. Se si va d\'estate, si entra all\'apertura.',
    costo:
      'biglietti separati, oppure il cumulativo valido tre giorni che comprende anche Oplontis e Stabia: conviene sempre se se ne visitano almeno due.',
    comePrenotare:
      '**A Pompei il biglietto è nominativo dal 2024 e c\'è un tetto di 20.000 visitatori al giorno**, con fasce orarie nel periodo estivo (massimo 15.000 dalle 9 alle 12, 5.000 dalle 12 in poi). Esaurita la quota giornaliera **non si entra**, né online né in biglietteria. Si prenota sul canale ufficiale con anticipo, soprattutto in alta stagione e nei fine settimana.',
    cosaPortare:
      'Molta acqua (ci sono fontanelle, ma le distanze sono grandi), cappello, crema solare e scarpe comode: si cammina su basoli romani sconnessi per ore. A Ercolano il percorso è più breve ma con dislivelli, perché la città è sotto il livello attuale.',
    perChiEAdatta:
      'A tutti, con la sola avvertenza della fatica: Pompei è una città intera, e farla bene vuol dire camminare per chilometri. Chi ha problemi di deambulazione trovi il percorso accessibile, che esiste ed è segnalato.',
    miaEsperienza:
      'Il consiglio che vale più di qualsiasi altro su Pompei riguarda l\'ordine delle visite: **il Museo Archeologico Nazionale di Napoli va visto prima, non dopo**. Nell\'Ottocento quasi tutti i mosaici, gli affreschi e i bronzi migliori furono staccati e portati lì (il mosaico di Alessandro dalla Casa del Fauno, i Corridori di Ercolano, il Toro Farnese), e chi arriva a Pompei senza averli visti cammina per quattro ore in mezzo a muri di tufo chiedendosi dove sia la meraviglia. Con quel passaggio, invece, si guardano gli stessi muri sapendo cosa c\'era appeso. La seconda cosa è che quasi tutti fanno solo Pompei, mentre Ercolano impressiona di più: è un decimo della superficie, ma essendo stata sepolta dal fango e non dalla cenere si sono conservati i piani superiori, le porte, le travi del tetto carbonizzate e in alcuni casi i mobili in legno. Si cammina dentro case a due piani con le scale ancora al loro posto, e nei fornici sulla spiaggia ci sono i calchi degli scheletri di chi aspettava le barche. In due ore si capiscono cose che a Pompei, dove tutto è a livello di fondamenta, restano astratte.',
    giudizio: 'imperdibile',
    alternative: [
      'Il Museo Archeologico Nazionale di Napoli, che va visto prima più che al posto dei siti',
      'Oplontis, la villa di Poppea, compresa nel biglietto cumulativo e quasi sempre vuota',
      'La salita al cratere del Vesuvio, per vedere da dove è venuto tutto',
    ],
    tripSlugs: ['napoli-3-giorni', 'grandi-citta-italia'],
    imageAlt: 'Il Foro di Pompei con le colonne e i resti dei templi e il Vesuvio sullo sfondo',
    immagine: '/images/italia/pompei-ercolano.jpg',
  },
  {
    slug: 'napoli-sotterranea',
    immagine: '/images/italia/napoli.jpg',
    paeseSlug: 'italia',
    destinazioneSlug: 'napoli',
    nome: 'Napoli sotterranea',
    localita: 'Centro storico di Napoli',
    cosE:
      'Quaranta metri sotto il centro storico c\'è una città parallela: le cave di tufo greche da cui è stata estratta la pietra per costruire quella di sopra, trasformate in cisterne dell\'acquedotto romano, poi in discariche, poi in rifugi antiaerei durante la Seconda guerra mondiale.',
    percheFarla:
      'Racconta duemilacinquecento anni della città in un solo percorso, e la parte sui rifugi antiaerei, con gli oggetti lasciati dalle famiglie che ci vissero per mesi, è una delle cose più forti che si vedano a Napoli.',
    durata: '1h30-2 ore',
    periodo: 'tutto l\'anno; la temperatura sotterranea è costante e d\'estate è un sollievo.',
    costo: 'biglietto contenuto, con visita guidata inclusa',
    comePrenotare:
      'Le visite sono guidate e a orari fissi. Conviene prenotare nei fine settimana e in alta stagione. Esistono percorsi diversi gestiti da operatori differenti: conviene chiedere quale include il tratto stretto e quale no.',
    cosaPortare:
      'Una felpa (sotto ci sono circa 15 gradi tutto l\'anno) e scarpe chiuse. **Chi soffre di claustrofobia valuti prima**: una parte del percorso passa attraverso cunicoli larghi poco più di cinquanta centimetri, che si affrontano di lato con una candela.',
    perChiEAdatta:
      'A tutti tranne a chi ha problemi seri con gli spazi stretti. Il tratto dei cunicoli è facoltativo in diversi percorsi e si può aspettare.',
    miaEsperienza:
      'La parte che si racconta di più è quella claustrofobica: a un certo punto la guida spegne le luci elettriche, distribuisce delle candele, e si passa attraverso un cunicolo largo cinquanta centimetri camminando di lato. È teatrale e funziona. Ma quello che resta è un\'altra cosa, ed è storica: quelle cisterne, durante la Seconda guerra mondiale, sono state usate come rifugio antiaereo, e ci sono vissute migliaia di persone per mesi durante i bombardamenti del 1943. Sono rimasti i giocattoli, i letti improvvisati, le scritte sui muri. La guida racconta che i bambini nati là sotto vedevano la luce del giorno per la prima volta quando finiva l\'allarme. È un pezzo di storia del Novecento che sta sotto un centro storico greco, dentro cave scavate duemilacinquecento anni fa, e questa sovrapposizione è Napoli. Sopra, nella stessa piazza da cui si è scesi, c\'è gente che mangia una pizza.',
    giudizio: 'imperdibile',
    alternative: [
      'Le catacombe di San Gennaro, gestite da una cooperativa di giovani del rione Sanità, anche un progetto sociale riuscito',
      'Il Museo Archeologico Nazionale, per la Napoli di sopra e di duemila anni fa',
    ],
    tripSlugs: ['napoli-3-giorni', 'grandi-citta-italia'],
    imageAlt: 'Il golfo di Napoli con il Vesuvio sullo sfondo, una nave in rada e le barche ormeggiate nel porticciolo',
  },
  {
    slug: 'pizza-napoletana',
    paeseSlug: 'italia',
    destinazioneSlug: 'napoli',
    nome: 'La pizza, dove è nata',
    localita: 'Napoli, centro storico e quartieri',
    cosE:
      'La pizza napoletana: impasto ad alta idratazione lievitato a lungo, steso a mano senza mattarello lasciando il cornicione, cotto in forno a legna a circa 450 gradi per 60-90 secondi. L\'arte del pizzaiuolo napoletano è patrimonio immateriale UNESCO dal 2017.',
    percheFarla:
      'È un piatto diverso da tutto quello che altrove porta lo stesso nome: il centro resta così morbido che la fetta si piega, ed è proprio così che deve essere. E a Napoli costa quanto un panino.',
    durata: 'il tempo di un pasto, più la coda',
    periodo: 'tutto l\'anno. Le pizzerie storiche hanno code serie a cena e nei fine settimana: si va presto o si prende il numero.',
    costo: 'una margherita in una pizzeria di quartiere costa pochi euro: a Napoli la pizza è cibo popolare, non un piatto da ristorante',
    comePrenotare:
      'Le pizzerie storiche in genere **non prenotano**: si arriva, si prende il numero e si aspetta in strada. È parte del rito. Le insegne più recenti e quelle di fascia alta accettano prenotazioni.',
    cosaPortare: 'Appetito e pazienza per la coda. E contanti, che in alcune pizzerie storiche restano preferiti.',
    perChiEAdatta: 'A tutti. Per i celiaci l\'offerta senza glutine esiste ma è limitata nelle pizzerie storiche.',
    miaEsperienza:
      'La prima volta che si mangia una pizza a Napoli si nota subito una cosa che spiazza: il centro è morbido e bagnato, e la fetta non sta dritta. Altrove sarebbe considerato un errore; qui è il risultato voluto di novanta secondi a quattrocentocinquanta gradi, che cuociono il cornicione e lasciano il cuore appena rappreso. Si mangia piegata in quattro, il famoso «a libretto», e da strada si compra la pizza a portafoglio per due euro, piegata in un foglio, camminando. La differenza con la pizza del resto d\'Italia va oltre il campanile: è un altro prodotto, con un\'altra idratazione e un\'altra cottura. A sorprendere chi arriva, invece, è il prezzo: nelle pizzerie storiche di quartiere una margherita costa quanto un caffè e una brioche altrove, perché a Napoli la pizza è nata come cibo dei poveri e in larga parte lo è rimasta. Il rovescio sono le code, che nelle insegne più famose superano l\'ora: si prende il numero, si aspetta in strada, e fa parte del pacchetto.',
    giudizio: 'imperdibile',
    alternative: [
      'La pizza a portafoglio da strada, che costa due euro e si mangia camminando',
      'Il ragù napoletano in una trattoria di quartiere la domenica, l\'altro piatto simbolo della città',
    ],
    tripSlugs: ['napoli-3-giorni', 'grandi-citta-italia'],
    imageAlt: 'Una pizza marinara napoletana con il cornicione alto e gonfio su una tovaglia a quadri, Napoli',
    immagine: '/images/italia/pizza-napoletana.jpg',
  },
  {
    slug: 'etna',
    paeseSlug: 'italia',
    destinazioneSlug: 'sicilia',
    nome: 'Salire sull\'Etna',
    localita: 'Parco dell\'Etna, versanti sud (Nicolosi) e nord (Linguaglossa)',
    cosE:
      'La salita al vulcano attivo più alto d\'Europa, oltre 3.300 metri e in continua variazione per via delle eruzioni. Si sale in funivia e poi con mezzi fuoristrada fino a circa 2.900 metri; **oltre quella quota l\'accompagnamento di una guida alpina o vulcanologica è obbligatorio**.',
    percheFarla:
      'È un vulcano in attività, molto più di un panorama: si cammina su lapilli neri che scricchiolano, il terreno in certi punti è caldo al tatto, le fumarole escono dalle fessure e la conformazione dei crateri cambia da un anno all\'altro.',
    durata: 'mezza giornata per la zona sommitale, una giornata per le escursioni più lunghe',
    periodo:
      'tutto l\'anno, con caratteristiche diverse. In primavera e in autunno le condizioni sono migliori; d\'estate fa caldo alle quote basse ma in vetta il vento è freddo; d\'inverno **si scia sull\'Etna**, con due piccole stazioni sui due versanti. **L\'attività eruttiva può chiudere l\'accesso alla zona sommitale senza preavviso.**',
    costo:
      'funivia più fuoristrada più guida fino alla zona sommitale: è una spesa consistente, da controllare prima perché varia per versante e stagione. Le escursioni ai crateri laterali, a quote più basse, costano molto meno.',
    comePrenotare:
      'Le guide si prenotano il giorno prima o direttamente alla base della funivia; nei periodi di punta conviene prima. **Va controllato lo stato di allerta del vulcano**: l\'INGV pubblica bollettini, e in caso di attività l\'accesso sopra una certa quota viene interdetto.',
    cosaPortare:
      'Abbigliamento a strati, sul serio: si parte con venticinque gradi a Catania e a tremila metri ce ne possono essere cinque con vento forte. Scarponi (i lapilli entrano ovunque), occhiali da sole, mascherina o buff per la cenere se c\'è attività, e acqua. In vetta la maschera antipolvere non è un eccesso.',
    perChiEAdatta:
      'La salita con funivia e fuoristrada è accessibile a tutti; il tratto finale a piedi richiede fiato per via della quota e del fondo di lapilli, dove si scivola indietro a ogni passo. Le escursioni ai crateri laterali sono più facili.',
    miaEsperienza:
      'L\'Etna è una montagna che fa qualcosa mentre la si guarda, e questo cambia tutta l\'esperienza. Si sale con la funivia sopra il limite della vegetazione e da lì in poi è tutto nero: lapilli, sabbia lavica e colate solidificate, senza un filo d\'erba. Si cammina su un terreno che scricchiola e cede sotto i piedi come sabbia grossa, e in certi punti, dove le colate sono recenti, appoggiando la mano sul terreno si sente il calore. Dalle fessure escono fumarole di vapore con l\'odore di zolfo. In cima, se la giornata è pulita, si vede tutta la Sicilia orientale e la costa calabrese. Più della vetta, però, colpiscono i paesi sul versante, con le colate che si vedono scendere e fermarsi a pochi metri dalle case, e la gente che ci vive coltivando vigne su quella stessa lava, perché il suolo vulcanico è eccezionale. Un dettaglio pratico che quasi nessuno dice prima: sopra i duemilanovecento metri la guida è obbligatoria per legge (non è un modo per vendere un servizio), e in caso di attività eruttiva l\'accesso si chiude e basta.',
    giudizio: 'imperdibile',
    alternative: [
      'I crateri Silvestri, a quota bassa, raggiungibili in auto e gratuiti, per chi non vuole salire',
      'La Valle del Bove da un punto panoramico, per vedere la scala delle colate',
      'Le cantine dell\'Etna sui versanti, l\'altro modo di conoscere il vulcano',
    ],
    tripSlugs: ['sicilia-itinerario', 'sicilia-completa'],
    imageAlt: 'I crateri laterali dell\'Etna con le pareti di scorie rosse e la cima del vulcano sullo sfondo',
    immagine: '/images/italia/etna.jpg',
  },
  {
    slug: 'gorropu',
    paeseSlug: 'italia',
    destinazioneSlug: 'sardegna',
    nome: 'La gola di Gorropu',
    localita: 'Supramonte, tra Urzulei e Orgosolo, Sardegna',
    cosE:
      'Una delle gole più profonde d\'Europa, scavata dal Rio Flumineddu tra pareti che in alcuni punti superano i cinquecento metri, con un fondo di massi calcarei grandi come automobili. Si raggiunge a piedi da due lati: da Genna \'e Silana (in discesa e poi risalita) o dal ponte sul Flumineddu (in piano).',
    percheFarla:
      'In Sardegna non ci si aspetta niente del genere: si cammina in una fenditura tra pareti verticali con una striscia di cielo sopra, in un ambiente che somiglia più a un canyon americano che a un\'isola mediterranea.',
    durata: '4-6 ore andata e ritorno secondo l\'accesso scelto',
    periodo:
      'primavera e autunno. **D\'estate fa molto caldo e non c\'è ombra sull\'avvicinamento**; dopo forti piogge il fondo della gola può essere pericoloso per la portata del fiume.',
    costo: 'ingresso contenuto alla gola; il percorso guidato oltre il primo tratto ha un costo aggiuntivo',
    comePrenotare:
      'L\'accesso al primo tratto è libero previo pagamento del ticket. **Il proseguimento nella parte stretta e più profonda richiede una guida**, perché il terreno diventa un ammasso di blocchi dove serve progressione assistita. Le guide si prenotano nei paesi vicini.',
    cosaPortare:
      'Scarponi con suola che tenga sui massi, molta acqua (lungo il percorso non ce n\'è), cappello e bastoncini per la risalita se si sceglie l\'accesso da Genna \'e Silana. **Segnale telefonico assente** per gran parte dell\'itinerario.',
    perChiEAdatta:
      'Serve allenamento. L\'accesso dall\'alto comporta una discesa di circa seicento metri di dislivello e la stessa risalita alla fine, quando si è già stanchi: è la parte che in tanti sottovalutano. L\'accesso dal ponte è quasi pianeggiante ma più lungo.',
    miaEsperienza:
      'Gorropu ribalta l\'idea di Sardegna. Si arriva dopo aver guidato su strade di montagna strette nel Supramonte, si scende per due ore in un vallone secco, e a un certo punto le pareti si stringono: da lì in poi si cammina sul fondo di una gola dove il cielo è una striscia, la temperatura scende di parecchi gradi rispetto a fuori e i massi sotto i piedi sono grandi come automobili. Nel punto più profondo le pareti arrivano a circa cinquecento metri e stanno a poche decine di metri l\'una dall\'altra. Non c\'è nessun altro: sta in una regione conosciuta per il mare, e ci va una frazione minima delle persone che riempiono le cale a quaranta chilometri di distanza. La parte da mettere in conto è la risalita: se si scende da Genna \'e Silana si perdono seicento metri di dislivello all\'andata, e tutta quella quota va recuperata alla fine della giornata, con il sole e senz\'acqua lungo il percorso. È il motivo per cui ogni anno il soccorso interviene su quel sentiero.',
    giudizio: 'imperdibile',
    alternative: [
      'La Valle della Luna e il Supramonte di Orgosolo, per l\'interno sardo con meno fatica',
      'Tiscali, il villaggio nuragico dentro una dolina, raggiungibile con un\'escursione simile per impegno',
    ],
    tripSlugs: ['sardegna-due-anime'],
    imageAlt: 'Le pareti di calcare chiaro della gola di Gorropu viste dall\'alto, dalla statale 125 nel Supramonte',
    immagine: '/images/italia/gorropu.jpg',
  },
  {
    slug: 'cala-goloritze',
    immagine: '/images/viaggi/sardegna-due-anime/giorno-5-cala-goloritze.jpg',
    paeseSlug: 'italia',
    destinazioneSlug: 'sardegna',
    nome: 'Scendere a Cala Goloritzé',
    localita: 'Golfo di Orosei, Baunei, Sardegna',
    cosE:
      'La cala più celebre della Sardegna, formata da una frana nel 1962, con il pinnacolo di calcare alto 143 metri che la chiude a sud e i ciottoli bianchi sul fondo. **Si raggiunge solo a piedi** dall\'altopiano del Golgo, con un sentiero di circa un\'ora e mezza, o via mare senza possibilità di attracco.',
    percheFarla:
      'È un monumento naturale protetto e ci si arriva solo camminando o in barca: è proprio l\'accesso difficile ad averla conservata così.',
    durata: '3-4 ore andata e ritorno, più il tempo in spiaggia',
    periodo:
      'maggio-giugno e settembre. D\'estate il sentiero, esposto, va fatto presto al mattino o nel tardo pomeriggio. **Diversi accessi del Golfo di Orosei sono contingentati con prenotazione obbligatoria**, e Goloritzé ha un numero massimo di ingressi giornalieri.',
    costo: 'ticket di accesso obbligatorio e contingentato, da prenotare online',
    comePrenotare:
      '**Prenotazione obbligatoria online con numero chiuso giornaliero.** Senza, non si scende. Il sistema è stato introdotto proprio per limitare l\'affluenza, e in alta stagione i posti si esauriscono con giorni di anticipo.',
    cosaPortare:
      'Molta acqua (**in spiaggia non c\'è nessun servizio, nessun chiosco e nessuna ombra artificiale**), scarpe da trekking per la discesa su pietra, cappello e tutto quello che serve, perché lì sotto non si compra niente. Si riporta indietro ogni rifiuto.',
    perChiEAdatta:
      'Serve gamba: la discesa è un sentiero roccioso e la risalita alla fine della giornata, con il caldo, è la parte dura. Non è adatta a chi ha problemi di deambulazione, e non ci sono alternative per scendere.',
    miaEsperienza:
      'A Cala Goloritzé la fatica fa parte del risultato. Si parcheggia sull\'altopiano del Golgo, si cammina un\'ora e mezza in discesa su un sentiero di roccia e ginepri, e a un certo punto il vallone si apre e sotto c\'è una cala di ciottoli bianchi con l\'acqua di un turchese che sembra ritoccato e il pinnacolo di calcare che sale per centoquarantatré metri dal mare. È un monumento naturale e si vede: non c\'è un chiosco, non c\'è un ombrellone, non c\'è niente. Si porta tutto e si riporta indietro tutto. Bisogna sapere che ormai si scende **solo con prenotazione**: gli accessi sono contingentati, e chi arriva al parcheggio senza averla fatta torna indietro. All\'inizio la restrizione infastidisce, ma arrivati giù, su una spiaggia non sovraffollata, la si capisce. Un\'ultima cosa pratica: la risalita si fa a fine giornata, in salita, con il sole. Chi scende senza acqua a sufficienza la paga.',
    giudizio: 'imperdibile',
    alternative: [
      'Cala Mariolu e Cala Luna, raggiungibili in barca, con accessi anch\'essi regolamentati',
      'Il giro in gommone del Golfo di Orosei, che permette di vedere più cale in una giornata senza camminare',
    ],
    tripSlugs: ['sardegna-due-anime'],
    imageAlt: 'L\'Aguglia di Cala Goloritzé, la guglia di calcare sopra la cala, vista dal mare',
  },
  {
    slug: 'cammini-italia',
    paeseSlug: 'italia',
    destinazioneSlug: 'italia-inesplorata',
    nome: 'Camminare un cammino',
    localita: 'Via degli Dei, Via Francigena, Cammino di San Benedetto e altri',
    cosE:
      'I cammini italiani sono itinerari a tappe percorribili a piedi in più giorni, con una rete di ostelli, parrocchie, conventi e piccole strutture convenzionate lungo il percorso. La Via degli Dei collega Bologna a Firenze in 5-6 giorni sull\'Appennino; la Francigena attraversa il paese da nord a sud; altri cammini seguono percorsi storici e devozionali.',
    percheFarla:
      'È il modo più economico ed efficace di vedere l\'Italia interna. Camminando si attraversano paesi dove nessuno si ferma mai, e l\'accoglienza nasce proprio dal fatto che arrivi a piedi.',
    durata: 'da 3 giorni a diverse settimane, secondo il cammino',
    periodo:
      'primavera e autunno. D\'estate l\'Appennino centro-meridionale è troppo caldo; d\'inverno molti tratti in quota sono impraticabili e diverse strutture chiudono.',
    costo:
      'il modo più economico di viaggiare in Italia: ostelli e accoglienze lungo i cammini costano tra i 15 e i 40 €, spesso con cena, e in alcuni casi funzionano a offerta.',
    comePrenotare:
      'La **credenziale del pellegrino**, il documento che si fa timbrare lungo il percorso, dà accesso alle accoglienze a tariffa ridotta e si richiede alle associazioni che gestiscono ciascun cammino. Le strutture si prenotano tappa per tappa, spesso il giorno prima; nei periodi di punta e sui cammini più battuti conviene con più anticipo.',
    cosaPortare:
      'Zaino leggero (la regola è non superare il dieci per cento del proprio peso), scarpe rodate (le vesciche sono la prima causa di abbandono), sacco lenzuolo, qualcosa per il bucato serale e i cerotti giusti. **Meno roba possibile**: ogni chilo si sente al terzo giorno.',
    perChiEAdatta:
      'A chiunque possa camminare 15-25 chilometri al giorno per più giorni consecutivi. Non serve allenamento sportivo ma l\'abitudine a camminare, e soprattutto bisogna aver rodato le scarpe prima di partire.',
    miaEsperienza:
      'Il cammino cambia il rapporto con i posti come nessun altro modo di viaggiare, e la ragione è meccanica: arrivando a piedi si entra nei paesi dalla parte sbagliata, quella dove non c\'è il parcheggio e non c\'è niente da vedere, e si viene trattati diversamente. In un paese dell\'Appennino con duecento abitanti, chi arriva in auto è un turista; chi arriva a piedi con lo zaino è qualcuno a cui si offre da bere. La Via degli Dei tra Bologna e Firenze è il cammino giusto per cominciare: cinque o sei giorni, tappe umane, e si passa sopra la vecchia strada romana Flaminia Militare, con tratti di basolato del secondo secolo avanti Cristo ancora in mezzo al bosco. La sera si arriva in un ostello o in una canonica, si lavano i calzini nel lavandino, si cena con gli altri che stanno facendo lo stesso percorso, e alle nove si dorme. Il terzo giorno è quello in cui le gambe capiscono e il cervello si spegne. Il problema pratico che fa fallire più cammini di ogni altro: **le scarpe**. Non si parte con scarpe nuove, mai, e non si porta più del dieci per cento del proprio peso.',
    giudizio: 'imperdibile',
    alternative: [
      'La Via Francigena nel tratto toscano, il più attrezzato e frequentato',
      'Il Sentiero Italia del CAI, che attraversa tutto il paese ed è pensato per escursionisti più che per pellegrini',
    ],
    tripSlugs: [],
    imageAlt: 'Una strada bianca tra i cipressi e le colline della Val d\'Orcia al tramonto, terra attraversata dalla Via Francigena',
    immagine: '/images/italia/cammini-italia.jpg',
  },
  {
    slug: 'degustazione-cantina',
    paeseSlug: 'italia',
    destinazioneSlug: 'rotte-dei-vini',
    nome: 'Visita e degustazione in cantina',
    localita: 'Tutte le zone vitivinicole italiane',
    cosE:
      'La visita a un\'azienda vitivinicola: il vigneto, la cantina di vinificazione, quella di affinamento con le botti, e la degustazione guidata di alcuni vini, quasi sempre con il produttore o con chi lavora in azienda invece che con una guida turistica.',
    percheFarla:
      'In Italia, a differenza di molte zone francesi, le cantine sono in gran parte aziende familiari, dove chi ti riceve è chi fa il vino. E la conversazione diventa un\'altra.',
    durata: '1h30-2 ore per cantina',
    periodo:
      '**settembre e ottobre durante la vendemmia**, quando le cantine lavorano e si vede il processo. Da aprile a giugno è la seconda finestra. Ad agosto molte chiudono o sono in preparazione; d\'inverno le visite si riducono.',
    costo: 'indicativamente 15-40 € a persona secondo i vini e il livello dell\'accoglienza, spesso scalati sull\'acquisto',
    comePrenotare:
      '**Sempre su appuntamento, con qualche giorno di anticipo.** È la regola che quasi tutti ignorano: una cantina è un\'azienda agricola con un ciclo di lavoro, e chi si presenta senza preavviso di solito trova chiuso. Una mail o una telefonata tre giorni prima risolvono tutto.',
    cosaPortare:
      'Niente profumi forti, che interferiscono con la degustazione. Qualcosa per proteggere le bottiglie acquistate durante il viaggio. E **una soluzione per chi guida**, decisa prima: si assaggia e si sputa, come fanno i professionisti, oppure si paga un autista.',
    perChiEAdatta: 'A tutti, anche a chi non conosce il vino: i produttori sono in genere felici di spiegare a chi è curioso, molto più che a chi finge di sapere.',
    miaEsperienza:
      'La differenza tra una buona e una cattiva giornata in cantina si decide tre giorni prima, con una mail. Chi scrive e prenota viene ricevuto dal produttore, che ha un\'ora per te, ti porta in vigna e ti spiega perché quella parcella dà un vino diverso da quella a cento metri; chi si presenta senza avvisare trova il cancello chiuso. La seconda cosa che ho capito è che due o tre cantine al giorno sono il massimo: dopo la terza non si assaggia più niente con attenzione e la giornata diventa una collezione di timbri. Meglio due fatte bene, con il tempo di camminare tra i filari. La terza è la più scomoda, e va detta: si guida su strade collinari e intanto si beve. Le soluzioni serie sono due: fare come i professionisti (si assaggia, si tiene il vino in bocca, si valuta e lo si sputa nel contenitore che in ogni cantina è sul tavolo), oppure pagare qualcuno che guidi. Sembra di perderci qualcosa, invece no: il vino si giudica in bocca, non nello stomaco.',
    giudizio: 'imperdibile',
    alternative: [
      'La vendemmia partecipata, che alcune aziende offrono a settembre',
      'Le enoteche regionali e i consorzi, per assaggiare molti produttori in un posto solo senza spostarsi',
    ],
    tripSlugs: ['rotte-dei-vini-itinerario'],
    imageAlt: 'Le grandi botti di rovere in una cantina di invecchiamento a Volpaia, nel Chianti',
    immagine: '/images/italia/degustazione-cantina.jpg',
  },
  {
    slug: 'museo-egizio',
    paeseSlug: 'italia',
    destinazioneSlug: 'torino',
    nome: 'Il Museo Egizio di Torino',
    localita: 'Torino, centro',
    cosE:
      'La collezione egizia più importante al mondo dopo quella del Cairo: oltre quarantamila reperti, statuari monumentali, papiri e, pezzo unico, la **tomba di Kha e Merit**, trovata intatta nel 1906 con tutto il corredo funerario, mobili, cibo e vestiti compresi.',
    percheFarla:
      'È l\'unico museo egizio fuori dall\'Egitto ad avere questa scala, e la tomba intatta di Kha mostra, più che i reperti di una civiltà, **l\'arredamento completo di una casa** di tremilacinquecento anni fa: il letto, le sedie, i sandali, il cibo nei vasi.',
    durata: 'almeno 3 ore, meglio 4',
    periodo: 'tutto l\'anno; **d\'inverno è quasi vuoto**, ed è il momento migliore. Aperto anche il lunedì, a differenza di molti musei italiani.',
    costo: 'biglietto contenuto rispetto al livello della collezione; compreso nella Torino+Piemonte Card',
    comePrenotare:
      'Prenotazione online consigliata nei fine settimana e nei periodi di punta, con fascia oraria. Non è contingentato come altri grandi musei italiani, ma le code in alta stagione esistono.',
    cosaPortare: 'Niente di particolare. Una bottiglia d\'acqua: tre ore in un museo si sentono.',
    perChiEAdatta: 'A tutti. Il percorso è accessibile e ordinato cronologicamente, con un allestimento rinnovato che spiega anche il contesto archeologico degli scavi.',
    miaEsperienza:
      'Il Museo Egizio è il pezzo che rende Torino una città da due giorni invece che da uno, e la cosa da sapere è che **un\'ora non basta**: ci vogliono tre ore, e chi le sottovaluta esce a metà. La sala che resta in mente è quella della tomba di Kha e Merit, per una ragione precisa: invece di reperti raccolti qua e là, c\'è **un corredo funerario trovato intatto** nel 1906 dall\'archeologo Schiaparelli, mai saccheggiato né disperso. Ci sono i mobili di casa loro, le sedie, il letto con il poggiatesta, i sandali, i vasi con dentro il cibo, i vestiti piegati. Più che la morte di un faraone, è la vita quotidiana di una coppia della classe media di tremilacinquecento anni fa, arredamento compreso. Nell\'altra sala grande, lo Statuario, il museo ha fatto una scelta scenografica che funziona: le statue monumentali sono allineate con specchi e luci basse, e l\'effetto è quello di entrare in un tempio. Ed è un museo dove, a differenza di Firenze o Roma, d\'inverno si è quasi soli.',
    giudizio: 'imperdibile',
    alternative: [
      'Il Museo Nazionale del Cinema dentro la Mole, con l\'ascensore che sale nel vuoto della cupola',
      'I Musei Reali e l\'Armeria, con la Cappella della Sindone di Guarini restaurata',
    ],
    tripSlugs: ['torino-2-giorni'],
    imageAlt: 'Vasi in ceramica dipinta con motivi a spirale del periodo Naqada II esposti in una vetrina del Museo Egizio di Torino',
    immagine: '/images/italia/museo-egizio.jpg',
  },
  {
    slug: 'sentiero-degli-dei',
    paeseSlug: 'italia',
    destinazioneSlug: 'costiera-amalfitana',
    nome: 'Il Sentiero degli Dei',
    localita: 'Da Bomerano (Agerola) a Nocelle (Positano), Costiera Amalfitana',
    cosE:
      'Il sentiero più famoso della Costiera: circa otto chilometri lungo il costone, a quattro-cinquecento metri sopra il mare, che collega Agerola a Positano seguendo le vecchie mulattiere che univano i paesi prima che esistesse la statale. Si conclude con 1.700 gradini di discesa fino a Positano.',
    percheFarla:
      'È la Costiera vista da sopra invece che dalla strada, con Positano che compare sotto e Capri all\'orizzonte, ed è gratis. E mostra i terrazzamenti per cui questa costa è patrimonio UNESCO, che dal basso non si vedono.',
    durata: '3-4 ore da Bomerano a Nocelle, più la discesa a Positano',
    periodo:
      '**primavera e autunno.** D\'estate il sentiero è esposto e senza ombra per gran parte del percorso, e va fatto all\'alba. D\'inverno è praticabile ma con giornate corte.',
    costo: 'gratuito; si paga solo il bus per raggiungere la partenza',
    comePrenotare:
      'Niente da prenotare. La logistica è l\'unica cosa da organizzare: si sale in bus ad **Agerola/Bomerano** da Amalfi o da Sorrento, si cammina fino a Nocelle e si scende a Positano, da cui si riparte in bus o traghetto. Farlo al contrario vuol dire salire tutto.',
    cosaPortare:
      'Scarpe da trekking o da avvicinamento (**non sandali**: il fondo è roccioso e in alcuni punti esposto), molta acqua perché lungo il percorso non se ne trova, cappello e crema solare.',
    perChiEAdatta:
      'Serve un po\' di gamba e nessun problema con l\'esposizione: ci sono tratti stretti con il vuoto a lato, senza protezioni. **I 1.700 gradini finali fino a Positano pesano sulle ginocchia** più della camminata.',
    miaEsperienza:
      'È la cosa migliore della Costiera Amalfitana e costa il prezzo di un biglietto dell\'autobus. Si sale in bus ad Agerola, a seicento metri, e si comincia a camminare lungo un costone con il mare quattrocento metri sotto: il sentiero passa tra i terrazzamenti a limoni e vite, attraversa qualche casa isolata dove qualcuno vende ancora acqua e limoni sul ciglio, e a ogni curva si apre una vista diversa. A metà percorso compare Positano sotto, e all\'orizzonte c\'è Capri. Da qui si capisce anche perché questa costa sia patrimonio UNESCO come **paesaggio culturale** più che naturale: quei terrazzamenti, su pendenze del quaranta per cento, li ha costruiti qualcuno a mano, nei secoli, per poter coltivare. Dal fondovalle non si vedono. La parte che va messa in conto sono i **1.700 gradini finali** che scendono a Positano: dopo tre ore di cammino le ginocchia li sentono, e chi ha problemi articolari valuti di fermarsi a Nocelle e prendere il bus. E una regola pratica: farlo **da Bomerano verso Positano**, in discesa, e non al contrario.',
    giudizio: 'imperdibile',
    alternative: [
      'Il Sentiero dei Limoni tra Maiori e Minori, più corto e più facile, che quasi nessuno fa',
      'La Valle delle Ferriere sopra Amalfi, con le felci giganti sopravvissute dall\'era glaciale',
    ],
    tripSlugs: ['costiera-e-isole'],
    imageAlt: 'Il Sentiero degli Dei che corre a strapiombo sul mare, con Positano tra le nuvole in basso, Costiera Amalfitana',
    immagine: '/images/italia/sentiero-degli-dei.jpg',
  },
  {
    slug: 'sorgeto-ischia',
    immagine: '/images/viaggi/costiera-e-isole/giorno-8-sorgeto.jpg',
    paeseSlug: 'italia',
    destinazioneSlug: 'isole-golfo-napoli',
    nome: 'Le terme naturali di Sorgeto',
    localita: 'Panza, Forio, isola di Ischia',
    cosE:
      'Una baia sul versante sud-ovest di Ischia dove **sorgenti termali bollenti sgorgano direttamente sul fondale** e si mescolano con il mare. Si scende una scalinata di circa duecento gradini, si sceglie un punto dove l\'acqua è alla temperatura giusta, si scava una buca nella ghiaia e ci si siede. È gratuito e aperto sempre.',
    percheFarla:
      'È termalismo allo stato naturale, senza stabilimento e senza biglietto: l\'acqua esce dal fondale a temperature che in alcuni punti superano i novanta gradi e si raffredda mescolandosi al mare, creando zone a temperature diverse a pochi metri di distanza.',
    durata: '2-3 ore',
    periodo:
      'tutto l\'anno, e **l\'inverno è il momento migliore**: con il mare freddo il contrasto è massimo, e ci si sta molto meglio che d\'estate. Il **bagno notturno** è la versione più bella.',
    costo: 'gratuito; esiste un servizio di taxi-boat da Sant\'Angelo per chi non vuole fare le scale',
    comePrenotare:
      'Niente da prenotare. Si arriva in auto o in bus a Panza e si scende a piedi. **In alta stagione la baia è affollata**: si va presto al mattino o dopo il tramonto.',
    cosaPortare:
      'Ciabatte da scoglio (**la ghiaia in alcuni punti è bollente**), asciugamano, acqua da bere e una torcia se si va di sera. Non portare gioielli d\'argento: lo zolfo li annerisce in modo permanente.',
    perChiEAdatta:
      'A tutti, con due avvertenze: i **duecento gradini di risalita** alla fine pesano, e chi ha problemi cardiovascolari o di pressione dovrebbe stare attento alle zone più calde: in alcuni punti l\'acqua è bollente e ci si scotta.',
    miaEsperienza:
      'Sorgeto è ciò che rende Ischia diversa da Capri e da Procida, ed è gratis. Si scende una scalinata lunga verso una baia di ciottoli, e già a metà si sente l\'odore di zolfo. Sotto, il mare è normale a venti metri dalla riva e bollente a due: le sorgenti escono direttamente dal fondale, in alcuni punti a temperature che scottano, e si mescolano con l\'acqua fredda creando una gradazione che cambia a ogni passo. Il gioco è trovare il proprio punto: ci si sposta di mezzo metro alla volta finché la temperatura è giusta, si scava una buca nella ghiaia con le mani e ci si siede, con il mare freddo che arriva a ondate e cambia tutto ogni pochi secondi. La gente del posto porta le uova a cuocere nelle pozze più calde, e non è folklore: funziona. Il momento migliore è **d\'inverno o di notte**: con il mare freddo il contrasto è pieno, e di sera la baia si svuota. Una cosa pratica che nessuno dice: le ciabatte da scoglio servono, perché in certi punti la ghiaia è così calda che non ci si sta in piedi.',
    giudizio: 'imperdibile',
    alternative: [
      'I parchi termali attrezzati di Ischia (Poseidon, Negombo), l\'altra faccia del termalismo isolano',
      'Le terme di Cavascura, scavate nella roccia della gola, raggiungibili a piedi da Maronti',
    ],
    tripSlugs: ['costiera-e-isole'],
    imageAlt: 'La baia di Sorgeto a Ischia vista dall\'alto, con le persone nelle pozze termali tra gli scogli',
  },
  {
    slug: 'stromboli-notte',
    paeseSlug: 'italia',
    destinazioneSlug: 'eolie',
    nome: 'Stromboli in eruzione dal mare',
    localita: 'Sciara del Fuoco, isola di Stromboli, Eolie',
    cosE:
      'Uno dei pochissimi vulcani al mondo in **eruzione permanente**, attivo in modo continuo da almeno duemila anni con esplosioni ogni pochi minuti. Il materiale incandescente scende lungo la **Sciara del Fuoco**, il versante nudo che precipita in mare, e di notte si vede da lontano. Si guarda dal mare, in barca, oppure dal punto di osservazione a terra.',
    percheFarla:
      'È l\'unico posto in Europa dove si può guardare un vulcano esplodere ogni pochi minuti, di notte, da poche centinaia di metri, con un paese abitato sotto. Il tipo di eruzione qui è così caratteristico che i manuali di vulcanologia di tutto il mondo lo chiamano **«stromboliano»**.',
    durata: 'un\'uscita serale in barca dura 2-3 ore',
    periodo:
      'da aprile a ottobre per le uscite in barca. **L\'attività varia**: ci sono fasi più intense e periodi di calma, e va messo in conto che possa esserci poco da vedere. Le uscite si annullano con mare mosso.',
    costo: 'escursione serale in barca da Stromboli o dalle isole vicine, con prezzo per persona; gratuito guardarlo da terra dal punto di osservazione',
    comePrenotare:
      'Le uscite in barca si prenotano sull\'isola o dagli operatori di Lipari e Salina. **La salita a piedi verso i crateri è tutt\'altra cosa: l\'accesso oltre quota è regolamentato dalla protezione civile, cambia con l\'attività del vulcano e negli ultimi anni è stato più volte limitato o sospeso.** Conviene informarsi prima; quando è consentita, la guida autorizzata è obbligatoria.',
    cosaPortare:
      'Qualcosa di caldo: in mare di sera, anche d\'estate, si prende freddo. Torcia e un telefono con una buona modalità notturna, anche se le esplosioni sono difficili da fotografare e conviene guardarle.',
    perChiEAdatta:
      'L\'uscita in barca è per tutti, salvo chi soffre il mare. La salita ai crateri, quando consentita, è impegnativa: diverse ore di salita su terreno di lapilli, con la discesa al buio.',
    miaEsperienza:
      'Di tutto quello che ho visto in Italia, è la cosa che somiglia meno al resto. Si esce in barca dopo il tramonto, si naviga fino davanti alla **Sciara del Fuoco**, il versante nudo e nero lungo cui il vulcano scarica, e a un certo punto lo skipper spegne il motore. Da lì in poi c\'è solo il rumore dell\'acqua contro lo scafo, e si aspetta. Ogni pochi minuti, in cima, c\'è un bagliore arancione e poi una specie di fontana di materiale incandescente che sale e ricade, e i pezzi più grossi rotolano lungo il pendio fino all\'acqua, con un rumore sordo che arriva qualche secondo dopo. Non c\'è illuminazione artificiale né spettacolo organizzato: è un vulcano che fa questa cosa da duemila anni, senza interruzioni, e sotto, a poche centinaia di metri dalla colata, ci sono le luci accese delle case di un paese dove la gente vive normalmente. Sulla salita a piedi invece conviene essere chiari: l\'accesso ai crateri **dipende dall\'attività e viene limitato o sospeso dalla protezione civile**, è cambiato più volte negli ultimi anni, e non è una cosa su cui si costruisce un viaggio.',
    giudizio: 'imperdibile',
    alternative: [
      'Il punto di osservazione a terra sull\'isola, gratuito, per chi non vuole uscire in mare',
      'Il Gran Cratere di Vulcano, quando l\'accesso è consentito, per le fumarole e i fanghi',
    ],
    tripSlugs: ['eolie-in-vela'],
    imageAlt: 'Il cono dello Stromboli all\'orizzonte visto dal mare al tramonto, Isole Eolie',
    immagine: '/images/italia/stromboli-notte.jpg',
  },
  {
    slug: 'eolie-in-vela',
    paeseSlug: 'italia',
    destinazioneSlug: 'eolie',
    nome: 'Le Eolie in barca a vela',
    localita: 'Arcipelago delle Eolie, base di partenza Milazzo o Capo d\'Orlando',
    cosE:
      'Una settimana a bordo di una barca a vela, spostandosi tra le sette isole, dormendo in rada o in porto e vivendo a bordo. Si noleggia con skipper (se non si ha la patente nautica) o in autonomia, dividendo il costo tra l\'equipaggio.',
    percheFarla:
      'Le Eolie sono un arcipelago e vanno viste dal mare, e la barca è l\'unico modo di stare alla fonda davanti allo Stromboli di notte, di raggiungere cale inaccessibili da terra e di non dipendere dagli orari degli aliscafi né dal trovare alloggio in alta stagione.',
    durata: '7 giorni, il formato standard del noleggio (sabato-sabato)',
    periodo:
      '**maggio-giugno e settembre**, con luglio e agosto più affollati e con i posti in rada contesi. In inverno il noleggio si ferma quasi del tutto.',
    costo:
      'il noleggio di una barca da 8-10 posti diviso per l\'equipaggio è spesso competitivo con sette notti in hotel a testa in alta stagione. A questo si aggiungono **skipper** (se necessario), carburante, ormeggi e cassa comune per il vitto.',
    comePrenotare:
      'Con largo anticipo per luglio e agosto, attraverso le basi di noleggio di Milazzo, Capo d\'Orlando, Portorosa o Palermo. **Senza patente nautica serve lo skipper**, che va messo in conto nel budget. Conviene chiarire prima se il prezzo include ormeggi e carburante, che spesso sono a parte.',
    cosaPortare:
      '**Borsa morbida e non valigia rigida**, perché a bordo non c\'è spazio per i trolley. Scarpe con suola chiara che non lasci segni sul ponte, cerata leggera, crema solare e farmaci per il mal di mare presi **prima** di partire, non quando serve.',
    perChiEAdatta:
      'A gruppi che si sopportano: sette giorni in spazi stretti con acqua razionata e docce brevi non sono per tutti. Non serve saper navigare se c\'è lo skipper, ma chi soffre il mare lo scopre il primo giorno.',
    miaEsperienza:
      'La vela alle Eolie risolve tre problemi in un colpo solo e ne crea uno. Risolve gli alloggi, che ad agosto su isole piccole si esauriscono; risolve gli orari degli aliscafi, che condizionano tutto per chi sta a terra; e risolve l\'accesso, perché in barca si arriva in cale dove da terra non si scende. Il problema che crea è banale, e va detto: si vive in sette metri quadrati con altre otto persone per una settimana, con la doccia contingentata e nessuna privacy. Con il gruppo giusto è la vacanza migliore possibile; con quello sbagliato sono sette giorni lunghi. Ma c\'è una sera che giustifica tutto il resto: ci si ferma alla fonda davanti alla Sciara del Fuoco di Stromboli, si cena in pozzetto mentre fa buio, e poi si sta lì a guardare il vulcano esplodere ogni pochi minuti, con il motore spento e il rumore dell\'acqua. Nessuna formula a terra permette di farlo. Il consiglio pratico più utile: **borsa morbida, mai il trolley** (a bordo non c\'è dove metterlo), e il farmaco per il mal di mare va preso prima di uscire dal porto, non dopo.',
    giudizio: 'imperdibile',
    alternative: [
      'Base a terra a Salina con aliscafi giornalieri, per chi non vuole vivere in barca',
      'Un\'uscita giornaliera in barca da Lipari, per assaggiare la formula senza impegnarsi una settimana',
    ],
    tripSlugs: ['eolie-in-vela'],
    imageAlt: 'Barche a vela all\'ancora davanti agli isolotti di Panarea, con il cono dello Stromboli sullo sfondo',
    immagine: '/images/italia/eolie-in-vela.jpg',
  },
  {
    slug: 'monreale',
    paeseSlug: 'italia',
    destinazioneSlug: 'sicilia-occidentale',
    nome: 'Il Duomo di Monreale',
    localita: 'Monreale, sopra Palermo',
    cosE:
      'Una cattedrale del XII secolo costruita da re normanni con architetti e maestranze arabe e mosaicisti bizantini: **seimila metri quadrati di mosaici a fondo oro** che coprono l\'intera superficie interna, con un Cristo Pantocratore nell\'abside. Accanto, un chiostro con 228 colonnine binate dove **ogni capitello è diverso dagli altri**. Fa parte dell\'itinerario arabo-normanno patrimonio UNESCO.',
    percheFarla:
      'È uno dei capolavori del Medioevo europeo, e in un solo edificio si vedono tre culture che lavorano insieme invece di sostituirsi: è stata questa la Sicilia normanna.',
    durata: '2 ore per duomo, chiostro e terrazze',
    periodo:
      'tutto l\'anno. **Il momento giusto è l\'apertura mattutina**: dalle dieci in poi arrivano i pullman da Palermo e la navata si riempie.',
    costo: 'ingressi separati per duomo, chiostro e terrazze, tutti contenuti; il chiostro è gestito dal ministero e ha orari propri',
    comePrenotare:
      'Non serve prenotare, ma vanno controllati gli orari: **il duomo chiude in alcune fasce per le funzioni** e il chiostro ha un calendario diverso da quello della chiesa. È l\'errore più comune di chi ci arriva a metà giornata.',
    cosaPortare:
      'Spalle e ginocchia coperte, che all\'ingresso vengono controllate. Un paio di euro per la gettoniera che accende le luci dei mosaici: **con le luci spente si perde metà di quello che si è venuti a vedere**.',
    perChiEAdatta: 'A tutti. Le terrazze richiedono di salire una scala stretta, ma sono facoltative.',
    miaEsperienza:
      'Monreale da sola giustifica la Sicilia occidentale, e più della bellezza, che è evidente, conta quello che rappresenta. Nel Dodicesimo secolo un re normanno, in una Sicilia appena strappata agli arabi, commissiona una cattedrale: la struttura è romanica del nord Europa, gli archi e le decorazioni sono di maestranze arabe rimaste sull\'isola, i mosaici li fanno artigiani bizantini chiamati da Costantinopoli. Nessuno cancella nessuno. Il risultato è una navata in cui seimila metri quadrati di mosaici a fondo oro raccontano tutta la Bibbia, con un Cristo Pantocratore alto quasi venti metri nell\'abside che guarda chi entra. Ma a colpirmi ancora di più è stato il chiostro accanto: duecentoventotto colonnine binate, e **ogni singolo capitello è diverso** (scene bibliche, animali, motivi geometrici arabi, mostri), scolpito da qualcuno uno per uno. Due cose pratiche che fanno la differenza: andarci **all\'apertura**, perché dalle dieci arrivano i pullman, e avere **monete per la gettoniera** delle luci: al buio quei mosaici non si vedono.',
    giudizio: 'imperdibile',
    alternative: [
      'La Cappella Palatina a Palermo, più piccola e altrettanto bella, con il soffitto a muqarnas arabo',
      'La Martorana e San Cataldo a Palermo, dove la stratificazione arabo-normanna si vede in scala ridotta',
    ],
    tripSlugs: ['sicilia-completa'],
    imageAlt: 'L\'interno del Duomo di Monreale con le pareti e gli archi interamente rivestiti di mosaici dorati, Sicilia',
    immagine: '/images/italia/monreale.jpg',
  },
  {
    slug: 'street-food-palermo',
    paeseSlug: 'italia',
    destinazioneSlug: 'sicilia-occidentale',
    nome: 'I mercati e lo street food di Palermo',
    localita: 'Ballarò, Vucciria e Capo, Palermo',
    cosE:
      'I tre mercati storici del centro di Palermo, eredi diretti dei suq arabi nella struttura e nel modo di vendere, dove si mangia in piedi camminando: **panelle** di farina di ceci, **arancine**, **sfincione**, crocchè, stigghiola e il **pane con la milza**.',
    percheFarla:
      'Palermo è considerata una delle capitali mondiali dello street food, e i mercati non sono un\'attrazione ricostruita: ci si fa ancora la spesa. L\'**abbanniata**, il richiamo cantato dei venditori, è una forma di teatro quotidiano.',
    durata: 'una mattinata per il mercato, una serata per il cibo',
    periodo:
      'tutto l\'anno. **I mercati si vedono al mattino**, indicativamente fino alle due; la sera la Vucciria diventa un luogo di ritrovo notturno, tutt\'altra cosa.',
    costo: 'pochissimo: si mangia con pochi euro, ed è cibo nato come pasto dei lavoratori',
    comePrenotare: 'Niente da prenotare. I mercati si attraversano e ci si ferma ai banchi.',
    cosaPortare:
      'Contanti in piccolo taglio e nessuna fretta. Attenzione agli oggetti in tasca nei punti più affollati, come in qualsiasi mercato di città.',
    perChiEAdatta:
      'A tutti, con una precisazione onesta: il **pane con la milza** (milza e polmone di vitello bolliti nella sugna, serviti in un panino) non è per tutti, e non c\'è niente di male a saltarlo.',
    miaEsperienza:
      'I mercati spiegano Palermo meglio di qualsiasi monumento, e la ragione è strutturale: nella pianta, nel modo di disporre i banchi e nel richiamo cantato dei venditori si vede ancora il suq arabo da cui derivano. A Ballarò al mattino si cammina in un corridoio di banchi con il pesce sul ghiaccio, le cassette di verdura e i venditori che urlano l\'**abbanniata**, un richiamo cantato e ritmico, diverso da banco a banco. In mezzo si mangia: le **panelle**, frittelle sottili di farina di ceci servite nel pane; le **arancine** (qui femminili, e a Catania maschili: è una faglia culturale seria); lo **sfincione**, una focaccia alta con cipolla, acciughe e caciocavallo. Con cinque euro si pranza in piedi camminando. Sul **pane con la milza** conviene essere onesti: è milza e polmone di vitello bolliti nella sugna, si mangia «schietto» o «maritato» con ricotta e caciocavallo, ed è la cosa più identitaria e più divisiva della città. Va provato una volta, e se non piace non è un fallimento.',
    giudizio: 'imperdibile',
    alternative: [
      'Il mercato di Ortigia a Siracusa, sull\'altro versante dell\'isola, con la stessa energia e più pesce',
      'Le friggitorie storiche fuori dai mercati, per la stessa cucina seduti',
    ],
    tripSlugs: ['sicilia-completa'],
    imageAlt: 'Porta Carini a Palermo, con gli ombrelloni rossi dei banchi del Mercato del Capo che iniziano subito oltre la porta',
    immagine: '/images/italia/street-food-palermo.jpg',
  },
  {
    slug: 'passito-pantelleria',
    paeseSlug: 'italia',
    destinazioneSlug: 'isole-siciliane',
    nome: 'Il passito e la vite ad alberello di Pantelleria',
    localita: 'Pantelleria',
    cosE:
      'La viticoltura pantesca: lo **zibibbo** coltivato ad alberello in **buche scavate nel terreno**, per proteggere la pianta da un vento che non smette mai, con i **giardini panteschi**, muri circolari di pietra lavica che racchiudono e riparano un solo albero. La pratica dell\'alberello pantesco è **patrimonio immateriale UNESCO dal 2014**.',
    percheFarla:
      'È l\'unico caso al mondo di una **tecnica agricola** iscritta nel patrimonio immateriale dell\'umanità, e spiega meglio di qualsiasi museo cosa voglia dire coltivare in un posto ostile: qui ogni pianta è difesa da una buca e da un muro, uno per uno, a mano.',
    durata: '2-3 ore per una visita in cantina con degustazione',
    periodo:
      'la vendemmia dello zibibbo si fa in **agosto**, molto prima che altrove, e le uve vengono poi stese ad appassire al sole su graticci. Primavera e autunno sono i momenti migliori per visitare.',
    costo: 'degustazioni con prezzi contenuti rispetto alle grandi denominazioni continentali',
    comePrenotare:
      '**Su appuntamento**, come in tutte le cantine italiane: sono aziende agricole piccole e non ricevono senza preavviso. Una mail o una telefonata qualche giorno prima.',
    cosaPortare: 'Nulla di particolare. **L\'auto è indispensabile** per raggiungere le cantine, che sono sparse sull\'isola.',
    perChiEAdatta: 'A tutti, anche a chi non beve vino dolce: qui conta la viticoltura quanto il prodotto.',
    miaEsperienza:
      'A Pantelleria si capisce cosa vuol dire agricoltura eroica come in nessun\'altra zona del vino italiana. Il vento qui è una costante: soffia per giorni, e una vite allevata in alto verrebbe distrutta. Allora si fa il contrario: si scava una **conca nel terreno** e ci si pianta dentro la vite, bassa, in modo che i grappoli restino sotto il livello del suolo, protetti. Ogni pianta è una buca. Accanto, per gli agrumi, ci sono i **giardini panteschi**: muri circolari di pietra lavica alti quattro metri che racchiudono un albero solo, uno, creando un microclima al riparo dal vento e trattenendo l\'umidità notturna. Si vedono sparse per l\'isola e sembrano ruderi; invece sono macchine agricole. Il risultato, nel bicchiere, è il **passito di Pantelleria**: uve zibibbo vendemmiate ad agosto, stese ad appassire al sole e poi vinificate: un vino denso, con l\'albicocca e il miele, che regge il confronto con i grandi dolci del mondo. Va bevuto lì, seduti, guardando il muretto a secco che ha reso possibile quell\'uva.',
    giudizio: 'imperdibile',
    alternative: [
      'Le cantine dell\'Etna, con le viti a piede franco sopravvissute alla fillossera',
      'La Malvasia delle Lipari a Salina, l\'altro grande passito delle isole siciliane',
    ],
    tripSlugs: ['isole-siciliane'],
    imageAlt: 'Un dammuso in pietra lavica tra la macchia fiorita nella campagna di Pantelleria, l\'isola del passito e della vite ad alberello',
    immagine: '/images/italia/passito-pantelleria.jpg',
  },
  {
    slug: 'cenacolo-leonardo',
    paeseSlug: 'italia',
    destinazioneSlug: 'milano-nord',
    nome: "Il Cenacolo di Leonardo in Santa Maria delle Grazie",
    titoloBreve: 'Il Cenacolo di Leonardo a Milano',
    localita: 'Milano',
    cosE: "La visita all'Ultima Cena dipinta da Leonardo sulla parete del refettorio di Santa Maria delle Grazie: si entra a piccoli gruppi, attraverso porte a tenuta, per circa quindici minuti.",
    percheFarla: "È una delle opere più famose al mondo, e la si vede dove è stata dipinta. Leonardo la fece a tempera su muro asciutto e non ad affresco, ed è per questo che cominciò a rovinarsi quando lui era ancora vivo: sapendolo, quei minuti si guardano in un altro modo.",
    durata: 'circa 15 minuti nel refettorio',
    periodo: "tutto l'anno, chiuso il lunedì; le date si aprono a blocchi e vanno prese il giorno in cui escono",
    costo: "15 € il biglietto intero per le visite del 2026; per quelle dal 1° gennaio 2027 è stato annunciato un aumento a 25 € (dicembre 2026). Ridotti e gratuità invariati, minori di 18 anni gratis",
    comePrenotare: "solo su prenotazione, sul canale di vendita ufficiale del museo: presentarsi senza biglietto non serve. Le visite guidate dei rivenditori costano molto di più",
    cosaPortare: 'il biglietto e un documento; borse grandi al guardaroba',
    perChiEAdatta: 'chiunque, anche i ragazzi: sotto i 18 anni si entra gratis',
    miaEsperienza: "Il Cenacolo l'ho visto, con il biglietto prenotato online molto tempo prima.",
    giudizio: 'da-verificare',
    alternative: [
      "San Maurizio al Monastero Maggiore, interamente affrescata, gratuita e a cinque minuti a piedi",
      "Sant'Ambrogio, la basilica romanica con l'altare d'oro carolingio",
    ],
    tripSlugs: ['milano-e-i-laghi'],
    imageAlt: "L'Ultima Cena di Leonardo sulla parete del refettorio di Santa Maria delle Grazie, Milano",
  },
  {
    slug: 'terrazze-duomo-milano',
    paeseSlug: 'italia',
    destinazioneSlug: 'milano-nord',
    nome: 'Le terrazze del Duomo di Milano',
    localita: 'Milano',
    cosE: "La salita sul tetto della cattedrale, a piedi o in ascensore, per camminare sul marmo di Candoglia tra le guglie e i doccioni fino sotto la Madonnina.",
    percheFarla: "Il Duomo ha 135 guglie e più di tremila statue, e da sotto se ne vede poco. Da sopra si gira tra le sculture, e nelle giornate limpide si vedono le Alpi.",
    durata: '45 minuti-1 ora sulle terrazze; 2 ore con la cattedrale',
    periodo: "tutto l'anno; la mattina all'apertura o verso il tramonto",
    costo: 'biglietti a fasce: a piedi costa meno che in ascensore, e ci sono formule cumulative con cattedrale, museo e area archeologica. Prezzi aggiornati sul sito ufficiale',
    comePrenotare: 'sul sito ufficiale del Duomo, con data e orario: in alta stagione conviene prenotare',
    cosaPortare: "abiti che coprano spalle e ginocchia per entrare in cattedrale; niente borse grandi",
    perChiEAdatta: "chiunque; dall'ascensore si arriva al primo livello, l'ultimo tratto è comunque a piedi",
    giudizio: 'da-verificare',
    alternative: [
      'Il Museo del Novecento, con la sala affacciata sul Duomo',
      'La chiesa paleocristiana di San Giovanni alle Fonti, sotto il sagrato',
    ],
    tripSlugs: ['milano-e-i-laghi'],
    imageAlt: 'Le guglie di marmo bianco sulle terrazze del Duomo di Milano, con la Madonnina dorata in cima',
  },
  {
    slug: 'battelli-lago-di-como',
    paeseSlug: 'italia',
    destinazioneSlug: 'milano-nord',
    nome: 'Il Lago di Como in battello: Varenna, Bellagio e Menaggio',
    titoloBreve: 'Lago di Como in battello da Varenna',
    localita: 'Lago di Como',
    cosE: "La gita in giornata da Milano: treno diretto per Varenna, poi i traghetti che collegano in pochi minuti Varenna, Bellagio e Menaggio, il triangolo centrale del lago, con le ville e i giardini sulle rive.",
    percheFarla: "Il lago si vede meglio dall'acqua che dalla strada costiera, stretta e senza parcheggi. Varenna è l'unico dei tre paesi raggiungibile in treno, ed è più piccola e più bella di quanto la sua fama dica.",
    durata: 'una giornata',
    periodo: "da aprile a ottobre; maggio per le azalee di Villa Carlotta e Villa Melzi",
    costo: "treno regionale da Milano Centrale; per i battelli esiste il biglietto giornaliero di libera circolazione sul bacino centrale. Tariffe aggiornate sul sito di Navigazione Laghi",
    comePrenotare: 'nessuna prenotazione per i battelli; Villa del Balbianello ha accesso regolamentato e giorni di chiusura: va controllata prima',
    cosaPortare: 'scarpe comode per le scalinate di Varenna e Bellagio',
    perChiEAdatta: 'chiunque, anche senza auto',
    giudizio: 'da-verificare',
    alternative: [
      'Villa del Balbianello, bene del FAI tra Lenno e Ossuccio, a piedi o in taxi-boat',
      'Como città e la funicolare per Brunate, più comoda ma meno bella',
    ],
    tripSlugs: ['milano-e-i-laghi'],
    imageAlt: 'Un battello sul Lago di Como davanti alle case colorate di Varenna, con le montagne sullo sfondo',
  },
  {
    slug: 'isole-borromee',
    paeseSlug: 'italia',
    destinazioneSlug: 'milano-nord',
    nome: 'Le Isole Borromee da Stresa',
    localita: 'Lago Maggiore',
    cosE: "Il giro in battello da Stresa alle tre isole: Isola Bella con il palazzo barocco e il giardino a terrazze con i pavoni bianchi, Isola dei Pescatori, ancora abitata, e Isola Madre con il giardino botanico.",
    percheFarla: "È la gita più scenografica da Milano, ed è una giornata intera. I giardini di Isola Bella e di Isola Madre sono tra i più curati dei laghi.",
    durata: 'una giornata',
    periodo: 'palazzi e giardini aperti dal 12 marzo all\'8 novembre nella stagione 2026; aprile e maggio per le fioriture',
    costo: 'biglietti separati per Isola Bella e Isola Madre, con un cumulativo; battelli a parte. Prezzi sul sito ufficiale delle Isole Borromee e di Navigazione Laghi',
    comePrenotare: 'online sul sito delle Isole Borromee; gli orari dei battelli vanno controllati prima di partire',
    cosaPortare: 'gli orari del battello di ritorno, scarpe comode per i giardini',
    perChiEAdatta: 'chi ama i giardini e i palazzi storici; famiglie',
    miaEsperienza: 'Le Borromee sono una sorpresa, se non le si conosce, perché sono super curate.',
    giudizio: 'da-verificare',
    alternative: [
      "Il Lago d'Orta con l'Isola di San Giulio, più piccolo e più quieto",
      'Villa Taranto a Verbania, con i giardini botanici',
    ],
    tripSlugs: ['milano-e-i-laghi'],
    imageAlt: 'Il palazzo e i giardini a terrazze di Isola Bella sul Lago Maggiore visti dal battello',
  },
  {
    slug: 'bergamo-alta',
    paeseSlug: 'italia',
    destinazioneSlug: 'milano-nord',
    nome: 'Bergamo Alta in funicolare',
    localita: 'Bergamo',
    cosE: "La mezza giornata da Milano: treno per Bergamo, funicolare fino alla città murata, poi Piazza Vecchia, la Cappella Colleoni, Santa Maria Maggiore e il giro sulle mura venete, patrimonio UNESCO.",
    percheFarla: "Costa poco, si fa in mezza giornata e non ha la calca del lago. Si chiude a tavola, con i casoncelli e la polenta.",
    durata: 'mezza giornata',
    periodo: "tutto l'anno; la sera, quando i gruppi scendono",
    costo: 'treno regionale da Milano, circa cinquanta minuti; la funicolare si paga con il biglietto del trasporto urbano',
    comePrenotare: 'nessuna prenotazione',
    cosaPortare: 'scarpe comode per i sampietrini e le salite',
    perChiEAdatta: 'chiunque; comoda anche arrivando o ripartendo da Orio al Serio',
    miaEsperienza: 'Bergamo non è essenziale, ma è autentica.',
    giudizio: 'bella-non-essenziale',
    alternative: [
      'La seconda funicolare per San Vigilio, sopra la città alta',
      'La Certosa di Pavia, mezz\'ora di treno da Milano',
    ],
    tripSlugs: ['milano-e-i-laghi'],
    imageAlt: 'Piazza Vecchia a Bergamo Alta con la Torre Civica e il Palazzo della Ragione',
  },
]
