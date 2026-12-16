import type { Esperienza } from '@/lib/types'

// Schede costruite sulla guida "Maldive" (src/content/viaggi/79-maldive-guida.md) e sulla
// ricerca del 16 dicembre 2026 (docs/esperienze-ricerca/a-indonesia-filippine-maldive.md).
// miaEsperienza solo dove il racconto di Rick lo dice; prezzi delle escursioni indicativi.

export const esperienzeMaldive: Esperienza[] = [
  {
    slug: 'squalo-balena-ari-sud',
    paeseSlug: 'maldive',
    destinazioneSlug: 'ari-sud',
    nome: 'Snorkeling con lo squalo balena ad Ari Sud',
    localita: 'Barriera esterna tra Dhigurah e Maamigili, area marina protetta di Ari Sud',
    cosE:
      'Un\'uscita in barca lungo la barriera esterna di Ari Sud, dove gli squali balena giovani salgono verso la superficie. Le guide li cercano dalla barca e il gruppo entra in acqua solo quando uno è vicino; si nuota di lato all\'animale finché lo permette. Spesso l\'uscita comprende una sosta di snorkeling sulla barriera.',
    percheFarla: 'Ari Sud è uno dei pochi posti al mondo dove gli squali balena si incontrano tutto l\'anno, con maschera e pinne e senza nutrirli.',
    durata: 'mezza giornata',
    periodo: 'tutto l\'anno; da dicembre ad aprile il mare è più calmo e limpido, da maggio a novembre gli squali si vedono più spesso sul lato est',
    costo: 'le uscite condivise dalle guesthouse di Dhigurah costano in genere tra 60 e 120 $ a persona; una guesthouse dell\'isola indica 95 $ con attrezzatura, guida e tasse',
    comePrenotare: 'Con la guesthouse o un centro diving di Dhigurah, alla prima giornata di mare buono. Molti offrono una seconda uscita scontata se la prima va a vuoto.',
    cosaPortare: 'Maglia anti-UV a maniche lunghe, crema minerale, maschera che conosci bene.',
    perChiEAdatta: 'A chi nuota con sicurezza in mare aperto: lo squalo si segue in superficie, a volte per qualche minuto.',
    miaEsperienza:
      'Siamo usciti in barca in mattinata lungo la barriera esterna tra Dhigurah e Maamigili; il pomeriggio ce lo siamo tenuti libero, tra la spiaggia e la barriera davanti all\'isola.',
    giudizio: 'da-verificare',
    alternative: ['Immersione con lo squalo balena con un centro diving di Dhigurah, per chi ha il brevetto'],
    tripSlugs: ['maldive-guida'],
    imageAlt: 'Uno squalo balena nuota sotto la superficie nell\'acqua blu di Ari Sud, con uno snorkelista di lato',
  },
  {
    slug: 'mante-maldive',
    paeseSlug: 'maldive',
    destinazioneSlug: 'ari-sud',
    nome: 'Snorkeling con le mante alle Maldive',
    localita: 'Stazioni di pulizia di Ari Sud; baia di Hanifaru (Baa)',
    cosE:
      'Si guarda dall\'alto una stazione di pulizia, un punto della barriera dove piccoli pesci puliscono pelle e branchie delle mante, che girano lente sopra il fondale. Nella stagione delle piogge, a Hanifaru, le mante si radunano a decine per nutrirsi di plancton.',
    percheFarla: 'Le Maldive hanno la più grande popolazione di mante della barriera conosciuta al mondo, e molte stazioni si vedono anche solo in snorkeling.',
    durata: 'mezza giornata, spesso abbinata a una sandbank',
    periodo: 'ad Ari Sud da gennaio a maggio sul lato ovest e da giugno a novembre sul lato est; Hanifaru da maggio a novembre, con il picco tra agosto e ottobre',
    costo: 'uscita di snorkeling dalle isole locali indicativamente 70-130 $ a persona; a Hanifaru c\'è un biglietto di 20 $ a persona al giorno per il fondo dell\'atollo, di solito compreso',
    comePrenotare: 'Con la guesthouse o il centro diving; le guide scelgono il punto la mattina stessa in base a corrente e visibilità. Per Hanifaru tra agosto e ottobre si prenota con anticipo.',
    cosaPortare: 'Lycra, crema minerale, maschera propria.',
    perChiEAdatta: 'A chi nuota bene. Si entra a 10 metri di distanza, si resta ad almeno 3 metri e non si scende sopra la stazione.',
    confronti: [
      {
        titolo: 'Ari Sud o Hanifaru',
        introduzione: 'Le due esperienze sono diverse per stagione, regole e numero di animali.',
        opzioni: [
          {
            nome: 'Stazioni di pulizia di Ari Sud',
            sintesi: 'Poche mante alla volta che girano sopra la barriera.',
            pro: ['Si fa tutto l\'anno cambiando lato dell\'atollo', 'Si abbina allo squalo balena'],
            contro: ['Visibilità variabile con le correnti'],
            perChi: 'Chi dorme ad Ari Sud o fa la rotta classica.',
          },
          {
            nome: 'Baia di Hanifaru',
            sintesi: 'Grandi raduni di mante in alimentazione in una baia protetta.',
            pro: ['A volte decine di mante insieme'],
            contro: ['Solo da maggio a novembre', 'Solo snorkeling, a numero chiuso, con guida autorizzata'],
            perChi: 'Chi viaggia tra agosto e ottobre e può dormire nell\'atollo di Baa.',
          },
        ],
      },
    ],
    miaEsperienza:
      'La barca ci ha portati in una stazione di pulizia dell\'atollo per guardare dall\'alto le mante che giravano lente; la seconda parte della giornata l\'abbiamo passata su una sandbank.',
    giudizio: 'da-verificare',
    alternative: ['Immersione su una stazione di pulizia con il centro diving, per chi ha il brevetto'],
    tripSlugs: ['maldive-guida'],
    imageAlt: 'Una manta della barriera gira sopra una stazione di pulizia di corallo, vista dalla superficie',
  },
  {
    slug: 'pesca-tramonto-dhoni',
    paeseSlug: 'maldive',
    destinazioneSlug: 'ari-sud',
    nome: 'Pesca a lenza al tramonto su un dhoni',
    localita: 'Isole locali di Ari Sud, per esempio Dhigurah',
    cosE:
      'Un\'uscita al tramonto sul dhoni, la barca tradizionale maldiviana, per pescare come fanno i pescatori dell\'isola: filo avvolto su un rocchetto, niente canna. Le guide insegnano a sentire l\'abboccata; il pescato, di solito, lo cucina la guesthouse la sera.',
    percheFarla: 'È il modo più semplice per vedere come si vive su un\'isola di pescatori, lontano dalle escursioni in acqua.',
    durata: 'circa 2-3 ore',
    periodo: 'tutto l\'anno, con il mare calmo',
    costo: 'indicativamente qualche decina di dollari a persona; chiedere se la cena con il pescato è compresa',
    comePrenotare: 'Con la guesthouse, il giorno prima. Il venerdì le uscite possono essere ridotte.',
    cosaPortare: 'Una felpa leggera per il ritorno, crema solare, abiti coperti per il villaggio.',
    perChiEAdatta: 'A tutti, anche a chi non nuota.',
    miaEsperienza:
      'Al tramonto siamo usciti su un dhoni per la pesca a lenza come la fanno i maldiviani; il pescato ce l\'hanno cucinato la sera in guesthouse.',
    giudizio: 'da-verificare',
    alternative: ['Uscita al tramonto per vedere i delfini', 'Picnic su una sandbank'],
    tripSlugs: ['maldive-guida'],
    imageAlt: 'Un dhoni di legno al tramonto con le lenze in acqua nella laguna di Ari Sud',
  },
  {
    slug: 'house-reef-resort',
    paeseSlug: 'maldive',
    destinazioneSlug: 'ari-sud',
    nome: 'La house reef del resort, all\'alba e al tramonto',
    localita: 'Resort con barriera raggiungibile a nuoto, Ari Sud e altri atolli',
    cosE:
      'Lo snorkeling sulla barriera che circonda l\'isola del resort, entrando e uscendo dai punti segnati. Si incontrano tartarughe, squali pinna nera, razze e pesci napoleone; con una guida, la sera, anche squali nutrice e aragoste.',
    percheFarla: 'Una buona house reef vale più del bungalow: il mare si ha davanti, a tutte le ore, senza barca.',
    durata: 'un\'ora al mattino e una al tardo pomeriggio',
    periodo: 'tutto l\'anno',
    costo: 'compreso nel soggiorno al resort; lo snorkeling notturno guidato e le uscite in barca si pagano a parte',
    comePrenotare: 'Prima di prenotare il resort conviene chiedere com\'è la house reef, se si raggiunge a nuoto e in che stato è il corallo. All\'arrivo si chiedono i punti di entrata e uscita sicuri e gli orari delle maree.',
    cosaPortare: 'Lycra a maniche lunghe, boa colorata se il resort la fornisce, scarpette per la laguna.',
    perChiEAdatta: 'A chi nuota, sempre in coppia. Fuori dal bordo della barriera le correnti possono essere forti.',
    miaEsperienza:
      'Io la house reef l\'ho girata presto al mattino e di nuovo nel tardo pomeriggio, quando le tartarughe salgono a respirare, e le ore centrali le ho passate all\'ombra.',
    giudizio: 'da-verificare',
    alternative: ['Day pass in un resort di Ari Sud per chi dorme su un\'isola locale'],
    tripSlugs: ['maldive-guida'],
    imageAlt: 'Una tartaruga sale verso la superficie lungo il bordo della house reef di un resort maldiviano',
  },
  {
    slug: 'squali-tigre-fuvahmulah',
    paeseSlug: 'maldive',
    destinazioneSlug: 'fuvahmulah',
    nome: 'Immersione con gli squali tigre a Fuvahmulah',
    localita: 'Tiger Harbour, Fuvahmulah, Maldive del sud',
    cosE:
      'Immersioni poco profonde vicino al porto di Fuvahmulah, l\'isola-atollo nel sud dell\'arcipelago, dove gli squali tigre si avvicinano ai sub; capita di vedere anche squali martello, volpe e pinna argentata. Gli squali sono richiamati con esca, ed è giusto saperlo prima.',
    percheFarla: 'È uno dei posti al mondo dove gli squali tigre si vedono più spesso, quasi tutto l\'anno.',
    durata: 'più giorni, con due o tre immersioni al giorno',
    periodo: 'tutto l\'anno; da gennaio a marzo la visibilità è in genere migliore',
    costo: 'un centro diving dell\'isola indica 100 $ a immersione, tasse incluse; volo interno da Malé a parte',
    comePrenotare: 'Con un centro diving di Fuvahmulah, insieme al volo interno da Malé.',
    cosaPortare: 'Brevetto, libretto delle immersioni, assicurazione con copertura subacquea.',
    perChiEAdatta: 'Solo a sub certificati; molti centri chiedono l\'Advanced o un buon numero di immersioni registrate.',
    giudizio: 'da-verificare',
    alternative: ['Gli squali martello all\'alba a Rasdhoo, da dicembre ad aprile, per sub esperti'],
    tripSlugs: ['maldive-guida'],
    imageAlt: 'Uno squalo tigre passa sopra il fondale sabbioso davanti ai sub a Fuvahmulah',
  },
]
