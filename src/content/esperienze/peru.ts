import type { Esperienza } from '@/lib/types'

// Paese visitato di persona: Huayna Picchu e Amantaní sono nell'articolo
// peru-itinerario; Cammino Inca classico e Choquequirao no (tripSlugs vuoti).
// miaEsperienza assente, giudizio lasciato com'è. Prezzi e regole di prenotazione in Perù
// cambiano spesso, vanno riverificati prima di prenotare.

export const esperienzePeru: Esperienza[] = [
  {
    slug: 'huayna-picchu',
    paeseSlug: 'peru',
    destinazioneSlug: 'machu-picchu',
    nome: 'Salita al Huayna Picchu',
    localita: 'Machu Picchu, Cusco',
    cosE:
      'La montagna che fa da sfondo alle foto classiche di Machu Picchu. Il sentiero sale molto ripido lungo gradini inca scavati nella roccia, con tratti esposti assicurati da cavi, fino a una piattaforma da cui si guarda la cittadella dall\'alto. Richiede un biglietto specifico, con quota giornaliera separata e molto più ristretta di quella generale.',
    percheFarla: 'È l\'unico modo per vedere Machu Picchu dall\'alto e capirne l\'impianto: dalla cittadella non si percepisce la forma dell\'insieme. Io l\'ho fatto ed è bellissimo, ma va prenotato per tempo.',
    durata: 'circa 2-3 ore andata e ritorno, oltre alla visita del sito',
    periodo: 'tutto l\'anno, con fasce orarie assegnate; nella stagione delle piogge i gradini diventano scivolosi',
    costo: 'il circuito che include Huayna Picchu o la Montaña Machu Picchu costa circa 211 soles (circa 61 $), contro i circa 163 soles del circuito base',
    comePrenotare:
      'Solo sul portale ufficiale del Ministero della Cultura, tuboleto.cultura.pe. La disponibilità va controllata con almeno 2-3 mesi di anticipo in qualsiasi stagione e 3-4 mesi per i mesi di punta (giugno, luglio, agosto): i posti sono pochissimi e finiscono in fretta.',
    cosaPortare: 'Scarpe con buona presa, acqua, e la consapevolezza che alcuni tratti sono stretti ed esposti.',
    perChiEAdatta: 'Chi non soffre di vertigini e ha un minimo di allenamento: è breve ma molto ripida, a 2.700 metri di quota.',
    giudizio: 'da-verificare',
    alternative: [
      'Montaña Machu Picchu: più lunga e meno ripida, vista più ampia ma più distante',
      'Porta del Sole (Intipunku): raggiungibile senza biglietto extra, con vista panoramica sulla cittadella',
    ],
    tripSlugs: ['peru-itinerario', 'peru-due-settimane'],
    imageAlt: 'La vetta del Huayna Picchu tra le nuvole sopra le rovine di Machu Picchu, Perù',
    immagine: '/images/peru/huayna-picchu.jpg',
  },
  {
    slug: 'cammino-inca',
    paeseSlug: 'peru',
    destinazioneSlug: 'machu-picchu',
    nome: 'Cammino Inca classico',
    localita: 'Da km 82 a Machu Picchu, regione di Cusco',
    cosE:
      'Quattro giorni lungo la via lastricata originale costruita dagli Inca, con tre notti in campo, il valico di Warmiwañusca a 4.215 metri e l\'arrivo a Machu Picchu all\'alba dell\'ultimo giorno attraverso Intipunku, la Porta del Sole. Si può percorrere solo con un\'agenzia autorizzata, mai in autonomia.',
    percheFarla: 'Perché è il percorso per cui la cittadella era stata pensata: chi arriva in treno non vede l\'arrivo dall\'alto, dalla Porta del Sole.',
    durata: '4 giorni, 3 notti',
    periodo:
      'da marzo a gennaio; il sentiero chiude tutto febbraio per manutenzione. La stagione migliore, da maggio a settembre, è anche quella in cui i permessi si esauriscono prima',
    costo: 'indicativamente 600-900$ a persona, con permesso, guida, portatori, tende, pasti e treno di rientro inclusi',
    comePrenotare:
      'Tramite agenzie autorizzate, con 5-6 mesi di anticipo per i mesi da maggio ad agosto. Il permesso è nominale e legato al passaporto: non è trasferibile né modificabile.',
    cosaPortare: 'Sacco a pelo adatto a temperature sotto zero, scarpe da trekking rodate, abbigliamento a strati, torcia frontale. I portatori si occupano del grosso del bagaglio.',
    perChiEAdatta: 'Serve una discreta forma fisica e, soprattutto, acclimatamento: il valico supera i 4.200 metri il secondo giorno.',
    giudizio: 'da-verificare',
    alternative: [
      'Cammino Inca corto (2 giorni), dal km 104, che arriva comunque alla Porta del Sole',
      'Trek del Salkantay, senza permessi contingentati e più economico',
    ],
    tripSlugs: [],
    imageAlt: 'Sentiero lastricato in pietra del Cammino Inca tra la vegetazione e la nebbia verso Machu Picchu, Perù',
    immagine: '/images/peru/cammino-inca.jpg',
  },
  {
    slug: 'trek-choquequirao',
    paeseSlug: 'peru',
    destinazioneSlug: 'choquequirao',
    nome: 'Trek a Choquequirao',
    immagine: '/images/peru/choquequirao.jpg',
    imageAlt: 'I terrazzamenti di Choquequirao con i lama di pietra, alla fine della salita del trek da Cachora',
    localita: 'Da Cachora, regione di Apurímac',
    cosE:
      'Quattro o cinque giorni di cammino andata e ritorno da Cachora, con la discesa di circa 1.500 metri nel canyon dell\'Apurímac e la risalita sull\'altro versante fino alla cittadella inca di Choquequirao, scavata solo in parte e quasi sempre deserta.',
    percheFarla:
      'Perché è l\'unico sito inca di scala monumentale che si può ancora vedere in solitudine: meno di diecimila visitatori l\'anno, contro il milione e mezzo di Machu Picchu. E perché il progetto di teleferica, se mai partirà, cambierà le cose.',
    durata: '4-5 giorni andata e ritorno; 8-9 giorni per la traversata fino a Machu Picchu',
    periodo: 'da aprile a ottobre; nella stagione delle piogge il sentiero sul fianco del canyon è pericoloso per le frane',
    costo: 'trek organizzato indicativamente 400-700$ a persona per 4-5 giorni con guida, muli e pasti; molto meno in autonomia, più l\'ingresso al sito (attorno ai 60 soles)',
    comePrenotare: 'Tramite agenzie di Cusco; non servono permessi contingentati come per il Cammino Inca, quindi si può organizzare anche con pochi giorni di anticipo.',
    cosaPortare:
      'Scarpe da trekking solide, protezione solare alta (il fondovalle è caldissimo e senza ombra), almeno 3 litri d\'acqua al giorno, sacco a pelo. I muli per i bagagli valgono ogni sol speso.',
    perChiEAdatta:
      'Camminatori allenati: le guide di Cusco lo considerano più duro sia del Cammino Inca sia del Salkantay, perché il dislivello è concentrato e il caldo nel canyon pesa.',
    giudizio: 'da-verificare',
    alternative: ['Traversata Choquequirao-Machu Picchu in 8-9 giorni, per chi ha tempo ed esperienza'],
    tripSlugs: [],
  },
  {
    slug: 'homestay-amantani',
    paeseSlug: 'peru',
    destinazioneSlug: 'lago-titicaca',
    nome: 'Notte in famiglia ad Amantaní',
    localita: 'Isola di Amantaní, lago Titicaca',
    cosE:
      'Il tour classico di due giorni sul Titicaca prevede la notte a casa di una famiglia dell\'isola di Amantaní: si cena con loro, si sale al tempio di Pachatata per il tramonto e si partecipa alla festa serale del villaggio con gli abiti tradizionali prestati dagli ospiti.',
    percheFarla: 'Perché è l\'unico momento del giro sul lago in cui si esce dal circuito turistico degli Uros e si sta con chi ci vive: per me è il ricordo del lago rimasto più impresso.',
    durata: '2 giorni, 1 notte, partendo dal porto di Puno',
    periodo: 'tutto l\'anno; da maggio a settembre le giornate sono più soleggiate ma le notti gelide',
    costo: 'indicativamente 65-120$ a persona per il tour di due giorni, secondo l\'operatore, tra i migliori rapporti qualità-prezzo del Perù',
    comePrenotare: 'Tramite le agenzie di Puno, anche il giorno prima; conviene sceglierne una che lavori direttamente con le famiglie dell\'isola.',
    cosaPortare:
      'Vestiti pesanti per la notte (a 3.800 metri non c\'è riscaldamento nelle case), torcia, contanti in piccoli tagli e, se si vuole, un piccolo dono utile per la famiglia ospitante: generi alimentari più che souvenir.',
    perChiEAdatta: 'Chiunque accetti sistemazioni essenziali: bagno condiviso, niente acqua calda garantita, niente elettricità continua.',
    giudizio: 'da-verificare',
    alternative: ['Notte a Taquile, meno organizzata per l\'ospitalità ma con lo stesso tipo di esperienza'],
    tripSlugs: ['peru-itinerario', 'peru-due-settimane'],
    imageAlt: 'Una barca a remi sul lago Titicaca con l\'isola di Amantaní sullo sfondo, Perù',
    immagine: '/images/peru/homestay-amantani.jpg',
  },
  {
    slug: 'machu-picchu-alba',
    paeseSlug: 'peru',
    destinazioneSlug: 'machu-picchu',
    nome: 'Machu Picchu al primo turno',
    localita: 'Machu Picchu, da Aguas Calientes',
    cosE:
      'L\'ingresso alla cittadella con il primo turno del mattino, salendo da Aguas Calientes con la prima navetta o a piedi lungo la scalinata nel bosco. Il circuito assegnato con il biglietto è a senso unico: i punti alti per le foto sono all\'inizio.',
    percheFarla:
      'Per una quarantina di minuti il sito è quasi silenzioso, prima che arrivino i gruppi del treno. È il consiglio che ricorre in quasi tutte le guide, e la luce del mattino sulle terrazze è la più morbida.',
    durata: '2-3 ore di visita, più la salita',
    periodo:
      'tutto l\'anno; da giugno ad agosto i biglietti del primo turno finiscono settimane o mesi prima. Nella stagione delle piogge l\'alba è spesso nella nebbia, che si alza nel corso della mattina',
    costo:
      'ingresso circa 163 soles per gli stranieri adulti (circuito base, 2026); navetta circa 24 dollari andata e ritorno, con gestione cambiata nel 2025 e prezzo da ricontrollare sul posto',
    comePrenotare:
      'Solo su tuboleto.cultura.pe, il portale del Ministero della Cultura: gli altri siti sono rivenditori con ricarico. Biglietti della navetta da comprare in paese la sera prima.',
    cosaPortare: 'Passaporto (viene controllato con il biglietto), uno strato caldo per l\'attesa all\'alba, impermeabile leggero. Niente treppiedi, droni o borse grandi.',
    perChiEAdatta: 'Chiunque; la salita a piedi da Aguas Calientes richiede un\'ora e mezza-due su gradini ripidi.',
    miaEsperienza:
      'Il momento che mi porto dietro dal Perù è Machu Picchu all\'alba. Entrare tra i primi, con la cittadella ancora quasi vuota, ripaga la sveglia nel buio.',
    giudizio: 'imperdibile',
    alternative: [
      'Biglietto combinato con il Huayna Picchu o la Montaña Machu Picchu',
      'Arrivo a piedi con il Cammino Inca, entrando dalla Porta del Sole',
    ],
    tripSlugs: ['peru-due-settimane', 'peru-itinerario'],
    imageAlt: 'Le terrazze di Machu Picchu nella prima luce del mattino, con il Huayna Picchu sullo sfondo',
  },
  {
    slug: 'monastero-santa-catalina',
    paeseSlug: 'peru',
    destinazioneSlug: 'arequipa-colca',
    nome: 'Il Monastero di Santa Catalina',
    localita: 'Centro storico di Arequipa',
    cosE:
      'Una piccola città murata nel centro di Arequipa, fondata nel 1579 e chiusa al mondo per quasi quattro secoli: vicoli dipinti di blu e arancione, cortili, celle, cucine con il nerofumo sui muri. Una parte è ancora abitata dalle monache.',
    percheFarla:
      'È la visita di Arequipa che guide e viaggiatori citano per prima. Con una guida del monastero si capisce come vivevano le monache di clausura, molte delle quali venivano da famiglie ricche e portavano con sé servitù.',
    durata: 'almeno 2 ore',
    periodo: 'tutto l\'anno, aperto ogni giorno dalle 9, con chiusura serale in alcune giornate; chiuso il 25 dicembre. All\'apertura i cortili sono vuoti',
    costo: '50 soles per gli stranieri adulti (2026); guida facoltativa, pagata a parte',
    comePrenotare: 'Biglietto all\'ingresso; la guida si prende alla biglietteria.',
    cosaPortare: 'Cappello e crema solare: ad Arequipa il sole picchia anche d\'inverno.',
    perChiEAdatta: 'Chiunque; è anche la visita giusta per il primo giorno ad Arequipa, senza sforzi in quota.',
    miaEsperienza: 'Non mi aspettavo che fosse così grande, ed è il posto di Arequipa che mi è rimasto più impresso.',
    giudizio: 'la-rifarei',
    alternative: ['Museo Santuarios Andinos con la mummia Juanita, visitabile solo con la guida del museo'],
    tripSlugs: ['peru-due-settimane', 'peru-itinerario'],
    imageAlt: 'Un vicolo del Monastero di Santa Catalina ad Arequipa con i muri blu e i vasi di gerani',
  },
  {
    slug: 'cruz-del-condor-colca',
    paeseSlug: 'peru',
    destinazioneSlug: 'arequipa-colca',
    nome: 'Il Canyon del Colca e la Cruz del Cóndor',
    localita: 'Canyon del Colca, da Chivay o Cabanaconde',
    cosE:
      'Due giorni da Arequipa: il passo di Patapampa oltre i 4.800 metri, le terme di La Calera a Chivay, la notte nel canyon e all\'alba la Cruz del Cóndor, il belvedere dove i condor andini si alzano con le correnti termiche del mattino. Al ritorno, i villaggi di Maca e Yanque con le chiese coloniali.',
    percheFarla:
      'Il Colca è tra i canyon più profondi del mondo e compare in quasi tutti gli itinerari del sud del Perù. Dormire nel canyon invece di farlo in giornata cambia tutto: si arriva alla Cruz del Cóndor all\'ora giusta, senza dieci ore di pullman di fila.',
    durata: '2 giorni, 1 notte',
    periodo: 'tutto l\'anno; i condor sono più attivi tra le 8 e le 10, senza garanzia. Da giugno a settembre il cielo è più limpido',
    costo: 'Boleto Turístico del Colca circa 70 soles per gli stranieri, in contanti, controllato lungo la strada; terme di La Calera a parte',
    comePrenotare: 'Tour di due giorni con trasporto e notte, da fissare ad Arequipa la sera prima confrontando più agenzie; in alternativa il bus di linea fino a Chivay.',
    cosaPortare: 'Strati caldi per l\'alba sul bordo del canyon, crema solare, contanti, acqua; un tè o caramelle di coca per il passo.',
    perChiEAdatta: 'Chi ha già passato un paio di giorni ad Arequipa: il passo supera i 4.800 metri.',
    miaEsperienza:
      'I condor non sono garantiti e la piazzola è piena di gente. Quando succede, però, vederli planare a pochi metri è impressionante, e vale comunque la sveglia all\'alba.',
    giudizio: 'la-rifarei',
    alternative: [
      'Trek di due giorni da Cabanaconde all\'oasi di Sangalle, con una risalita di circa 1.100 metri',
      'Tour in giornata da Arequipa, più economico ma con partenza alle 3 del mattino',
    ],
    tripSlugs: ['peru-due-settimane', 'peru-itinerario'],
    imageAlt: 'Un condor andino plana sopra il Canyon del Colca dal belvedere della Cruz del Cóndor',
  },
  {
    slug: 'rainbow-mountain-vinicunca',
    paeseSlug: 'peru',
    destinazioneSlug: 'cusco',
    nome: 'Rainbow Mountain (Vinicunca)',
    localita: 'Vinicunca, a circa tre ore di strada a sud-est di Cusco',
    cosE:
      'Le colline striate di minerali rossi, gialli e verdi sopra i 5.000 metri, raggiunte con un tour in giornata da Cusco: partenza nel buio, colazione lungo la strada, poi un\'ora e mezza-due di salita a piedi fino al belvedere, con cavalli disponibili per buona parte del percorso.',
    percheFarla:
      'È l\'escursione da Cusco più venduta su piattaforme e agenzie. Le strisce di colore sono reali, ma l\'altitudine è il vero tema: arrivarci acclimatati fa la differenza tra una giornata dura e una giornata persa.',
    durata: 'giornata intera, partenza tra le 3.30 e le 5 e rientro nel pomeriggio',
    periodo: 'tutto l\'anno; da maggio a settembre il cielo è più limpido, nella stagione delle piogge la neve può coprire i colori',
    costo: 'ingresso della comunità circa 25 soles, in contanti, di solito fuori dal prezzo del tour; Red Valley e cavalli a parte',
    comePrenotare: 'Con un\'agenzia di Cusco il giorno prima, confrontando prezzi e recensioni. Conviene inserirla dopo qualche giorno in quota.',
    cosaPortare: 'Strati caldi, guanti, crema solare, acqua, contanti in tagli piccoli.',
    perChiEAdatta: 'Chi è già acclimatato e non ha problemi di cuore o di respiro: l\'ultimo tratto è sopra i 5.000 metri.',
    miaEsperienza: 'Rainbow Mountain e la laguna Humantay le ho fatte entrambe, e ho aggiunto un\'altra montagna colorata, credo Palcoyo.',
    giudizio: 'da-verificare',
    alternative: [
      'Palccoyo, un\'altra montagna colorata con una salita più breve e meno gente',
      'Laguna Humantay, a 4.200 metri, più tranquilla',
    ],
    tripSlugs: ['peru-due-settimane', 'peru-itinerario'],
    imageAlt: 'Le strisce rosse, gialle e verdi della Rainbow Mountain di Vinicunca sotto un cielo limpido',
  },
  {
    slug: 'laguna-humantay',
    paeseSlug: 'peru',
    destinazioneSlug: 'cusco',
    nome: 'La laguna Humantay',
    localita: 'Soraypampa, sopra Mollepata, a circa tre ore da Cusco',
    cosE:
      'Un lago glaciale turchese a 4.200 metri, ai piedi del ghiacciaio dell\'Humantay e del Salkantay. Dal parcheggio di Soraypampa si sale a piedi per un\'ora-un\'ora e mezza su un sentiero ripido, poi si resta sulla riva prima di scendere.',
    percheFarla:
      'Le agenzie di Cusco la propongono come alternativa più tranquilla alla Rainbow Mountain: quota un po\' più bassa e un colore dell\'acqua che cambia con la luce.',
    durata: 'giornata intera da Cusco',
    periodo: 'tutto l\'anno; da maggio a settembre il cielo è più limpido. A luglio 2026 la stampa peruviana ha segnalato rischio di valanghe nell\'area di Soraypampa: conviene chiedere all\'agenzia',
    costo: 'ingresso della comunità in contanti, non compreso nel tour; le cifre riportate dagli operatori vanno da 20 a 30 soles',
    comePrenotare: 'Con un\'agenzia di Cusco il giorno prima. È anche la prima tappa del trek del Salkantay.',
    cosaPortare: 'Strati caldi, crema solare, acqua, contanti.',
    perChiEAdatta: 'Chi ha già un paio di giorni di acclimatamento: la salita è breve ma ripida.',
    miaEsperienza: 'La laguna Humantay e Rainbow Mountain le ho fatte entrambe, insieme a un paio di lagune di cui non ricordo il nome.',
    giudizio: 'da-verificare',
    alternative: ['Trek del Salkantay fino a Machu Picchu, che passa dalla laguna il primo giorno'],
    tripSlugs: ['peru-due-settimane', 'peru-itinerario'],
    imageAlt: 'L\'acqua turchese della laguna Humantay sotto il ghiacciaio, con i viaggiatori sulla riva',
  },
]
