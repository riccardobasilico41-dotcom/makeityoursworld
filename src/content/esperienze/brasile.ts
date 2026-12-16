import type { Esperienza } from '@/lib/types'

// Schede dal viaggio brasile-itinerario (src/content/viaggi/68-brasile-itinerario.md).
// Il viaggio non ha ancora ricordi personali scritti: niente miaEsperienza, giudizio 'da-verificare'.
// Prezzi dal testo del viaggio (ricerca di ottobre 2026) e dalle fonti in docs/esperienze-ricerca/c-americhe.md.

export const esperienzeBrasile: Esperienza[] = [
  {
    slug: 'rio-corcovado-pao-de-acucar',
    paeseSlug: 'brasile',
    destinazioneSlug: 'rio-de-janeiro',
    nome: 'Rio dall\'alto: il Cristo Redentor e il Pão de Açúcar',
    titoloBreve: 'Cristo Redentor e Pão de Açúcar',
    localita: 'Rio de Janeiro',
    cosE:
      'Le due salite classiche di Rio. Al Cristo Redentor, sul Corcovado, si arriva con il trenino a cremagliera da Cosme Velho o con le van ufficiali da Paineiras. Al Pão de Açúcar si sale con la funivia da Praia Vermelha, in due tratte: prima il Morro da Urca, poi la cima.',
    percheFarla:
      'Da lassù si capisce la forma della città, stretta tra montagne di granito, foresta, laguna e oceano. Sono le prime due cose che citano tutte le guide di Rio, e conviene farle in due giorni diversi seguendo il meteo.',
    durata: '2-3 ore ciascuna',
    periodo:
      'tutto l\'anno. Il Corcovado alla prima corsa del mattino, prima delle nuvole e della folla; il Pão de Açúcar nel tardo pomeriggio, per il tramonto sulla baia. Se la cima è coperta, si inverte l\'ordine dei giorni',
    costo: 'Cristo Redentor con le van da Paineiras circa 87 R$, prezzo unico tutto l\'anno; funivia del Pão de Açúcar circa 205 R$ il biglietto intero',
    comePrenotare: 'Biglietti online con orario sui siti ufficiali del trenino, delle van e della funivia, oppure in biglietteria.',
    cosaPortare: 'Acqua e cappello per il Corcovado, dove l\'ombra è poca; scarpe chiuse se si sale a piedi al Morro da Urca.',
    perChiEAdatta: 'Chiunque; il sentiero per il Morro da Urca, 30-40 minuti, è per chi cammina volentieri e va fatto di giorno.',
    confronti: [
      {
        titolo: 'Corcovado o Pão de Açúcar?',
        introduzione: 'Chi ha tempo per una sola salita sceglie in base a cosa vuole vedere e a che ora.',
        opzioni: [
          {
            nome: 'Cristo Redentor (Corcovado)',
            sintesi: 'La statua e la vista più ampia su tutta la città, dall\'alto.',
            costo: 'circa 87 R$ con le van',
            durata: '2-3 ore',
            pro: ['Vista su spiagge, laguna e Pão de Açúcar insieme', 'Il simbolo di Rio da vicino'],
            contro: ['Spesso nelle nuvole dopo metà mattina', 'Terrazza molto affollata'],
            perChi: 'Chi vuole la panoramica completa e può salire presto.',
          },
          {
            nome: 'Pão de Açúcar',
            sintesi: 'Funivia in due tratte sull\'ingresso della baia di Guanabara.',
            costo: 'circa 205 R$',
            durata: '2-3 ore',
            pro: ['Il tramonto sulla baia e la città che si accende', 'Si può salire a piedi fino al Morro da Urca'],
            contro: ['Coda lunga alla seconda tratta prima del tramonto'],
            perChi: 'Chi preferisce il tardo pomeriggio e la vista sul mare.',
          },
        ],
        raccomandazione: 'Con due giorni a Rio si fanno entrambe: Corcovado la mattina presto, Pão de Açúcar al tramonto.',
      },
    ],
    giudizio: 'da-verificare',
    alternative: ['Tramonto gratuito dalla Pedra do Arpoador, tra Copacabana e Ipanema', 'Trilha do Morro Dois Irmãos, dal Vidigal, con una guida locale'],
    tripSlugs: ['brasile-itinerario'],
    imageAlt: 'Rio de Janeiro vista dal Corcovado con il Pão de Açúcar all\'ingresso della baia',
  },
  {
    slug: 'ilha-grande-lopes-mendes',
    paeseSlug: 'brasile',
    destinazioneSlug: 'costa-verde',
    nome: 'Ilha Grande: Lopes Mendes e la Lagoa Azul',
    localita: 'Ilha Grande, da Abraão',
    cosE:
      'Due modi di passare la giornata sull\'isola senza auto. Lopes Mendes, tre chilometri di sabbia bianca e mare aperto, si raggiunge in barca fino a Pouso e poi 20 minuti a piedi, oppure con un sentiero di circa tre ore nella foresta. Il giro in barca della Lagoa Azul e della Lagoa Verde è invece per lo snorkeling in acqua calma.',
    percheFarla:
      'Lopes Mendes è considerata una delle spiagge più belle del Brasile, e i giri in barca tra baie e lagune sono l\'attività più prenotata dell\'isola.',
    durata: 'giornata intera, o mezza giornata per il giro in barca breve',
    periodo: 'tutto l\'anno; le prime barche del mattino arrivano a Pouso con la spiaggia ancora vuota. Con mare grosso le barche per il lato oceanico possono non partire',
    comePrenotare: 'Barche e giri si prenotano ad Abraão, al molo o nelle agenzie del paese, anche il giorno prima. L\'orario dell\'ultima barca da Pouso va chiesto all\'andata.',
    cosaPortare: 'Acqua, cibo e protezione solare: a Lopes Mendes non c\'è nulla. Maschera per la Lagoa Azul.',
    perChiEAdatta: 'Chiunque; a Lopes Mendes il bagno va fatto con prudenza per onde e correnti.',
    giudizio: 'da-verificare',
    alternative: ['Sentiero per il Pico do Papagaio, impegnativo, con una guida', 'Giro della baia di Paraty in escuna, sulla stessa Costa Verde'],
    tripSlugs: ['brasile-itinerario'],
    imageAlt: 'La lunga spiaggia bianca di Lopes Mendes con la foresta alle spalle, a Ilha Grande',
  },
  {
    slug: 'cascate-iguazu',
    paeseSlug: 'brasile',
    destinazioneSlug: 'foz-do-iguacu',
    nome: 'Le cascate di Iguazú dai due lati',
    localita: 'Foz do Iguaçu (Brasile) e Puerto Iguazú (Argentina)',
    cosE:
      'Circa 275 salti lungo quasi tre chilometri, al confine tra Brasile e Argentina. Il lato brasiliano dà la vista d\'insieme lungo un sentiero sul canyon, fino alla passerella sotto la Garganta do Diabo. Il lato argentino ha tre circuiti di passerelle che arrivano sopra il salto più grande.',
    percheFarla:
      'Le guide concordano: servono tutti e due i lati, in due giorni. Il Brasile spiega la forma delle cascate, l\'Argentina fa camminare dentro la nebbia d\'acqua della Garganta del Diablo.',
    durata: '2-3 ore il lato brasiliano, una giornata intera quello argentino',
    periodo: 'tutto l\'anno; la portata cambia con le piogge. Conviene arrivare all\'apertura, prima dei gruppi',
    costo:
      'lato brasiliano 134 R$ per gli stranieri (tariffa in vigore dal 19 dicembre 2025, aggiornata ogni anno); lato argentino 60.000 pesos argentini per gli stranieri non residenti dal 1° giugno 2026, con riduzione il secondo giorno consecutivo; Macuco Safari indicativamente 450-550 R$',
    comePrenotare: 'Ingresso brasiliano online con giorno e orario. Per l\'Argentina si passa il confine in taxi, bus o transfer con il passaporto.',
    cosaPortare: 'Passaporto, mantella o costume, sacchetto stagno per telefono e documenti, pesos argentini o carta.',
    perChiEAdatta: 'Chiunque: le passerelle sono piane e i bus del parco portano all\'inizio dei sentieri.',
    confronti: [
      {
        titolo: 'Brasile, Argentina o il gommone?',
        introduzione: 'Le tre esperienze mostrano le cascate in modi diversi.',
        opzioni: [
          {
            nome: 'Lato brasiliano',
            sintesi: 'Sentiero di circa un chilometro e mezzo con la vista frontale sui salti.',
            costo: '134 R$',
            durata: '2-3 ore',
            pro: ['La panoramica completa', 'Il Parque das Aves di fronte all\'ingresso'],
            contro: ['Meno immersivo'],
            perChi: 'Chi ha poco tempo o vuole la foto d\'insieme.',
          },
          {
            nome: 'Lato argentino',
            sintesi: 'Passerelle sopra e sotto i salti, trenino nella foresta fino alla Garganta del Diablo.',
            costo: '60.000 pesos argentini',
            durata: 'giornata intera',
            pro: ['Si cammina sopra il salto più grande', 'Più sentieri e più foresta'],
            contro: ['Passaggio di frontiera', 'La passerella della Garganta si riempie a metà mattina'],
            perChi: 'Chi ha un giorno pieno e vuole stare dentro le cascate.',
          },
          {
            nome: 'Macuco Safari',
            sintesi: 'Giro in gommone fin sotto i salti, dal lato brasiliano.',
            costo: 'indicativamente 450-550 R$',
            pro: ['Le cascate dal basso, da vicino'],
            contro: ['Caro', 'Ci si bagna del tutto'],
            perChi: 'Chi vuole aggiungere un\'emozione forte alla visita a piedi.',
          },
        ],
        raccomandazione: 'Un giorno per lato; il gommone solo se avanza budget.',
      },
    ],
    giudizio: 'da-verificare',
    alternative: ['Parque das Aves, con tucani e are in grandi voliere'],
    tripSlugs: ['brasile-itinerario'],
    imageAlt: 'Le passerelle della Garganta del Diablo sopra il salto principale delle cascate di Iguazú',
  },
  {
    slug: 'chapada-cachoeira-da-fumaca',
    paeseSlug: 'brasile',
    destinazioneSlug: 'chapada-diamantina',
    nome: 'Chapada Diamantina: la Cachoeira da Fumaça e le grotte d\'acqua',
    titoloBreve: 'Cachoeira da Fumaça e grotte della Chapada',
    localita: 'Vale do Capão e dintorni di Lençóis, Bahia',
    cosE:
      'Due giornate tipiche della Chapada. La Cachoeira da Fumaça, uno dei salti più alti del Brasile, si raggiunge dal Vale do Capão con un sentiero di circa 6 km andata e ritorno; si guarda dall\'alto, sdraiati sulla roccia. Il giro delle grotte porta alla Gruta da Pratinha, dove si nuota con la maschera, al Poço Azul e al tramonto sul Morro do Pai Inácio.',
    percheFarla:
      'Sono le esperienze della Chapada che guide e operatori citano più spesso. Nella stagione secca l\'acqua della Fumaça diventa vapore prima di toccare terra.',
    durata: 'mezza giornata per la Fumaça, una giornata intera per il giro delle grotte',
    periodo:
      'tutto l\'anno; al Poço Encantado la luce entra nell\'acqua indicativamente da aprile a settembre, nelle ore centrali',
    costo: 'ingressi a pagamento in quasi tutte le grotte, di solito non compresi nel tour; il sentiero della Fumaça si fa con una guida locale',
    comePrenotare: 'Con una guida o un\'agenzia di Lençóis o del Vale do Capão, la sera prima. I sentieri sono poco segnalati e nelle grotte la guida è obbligatoria.',
    cosaPortare: 'Scarpe da trekking, acqua, costume, maschera, scarpe da acqua, frontale per la discesa dal Pai Inácio.',
    perChiEAdatta: 'Chi cammina volentieri: la prima salita della Fumaça è ripida. Il giro delle grotte va bene per tutti.',
    giudizio: 'da-verificare',
    alternative: ['Trekking del Vale do Pati, 3-5 giorni dormendo nelle case dei contadini', 'Fumaça dal basso, trek di più giorni da Lençóis'],
    tripSlugs: ['brasile-itinerario'],
    imageAlt: 'La Cachoeira da Fumaça che si dissolve nel vento lungo la parete del canyon, Chapada Diamantina',
  },
  {
    slug: 'lencois-maranhenses-lagune',
    paeseSlug: 'brasile',
    destinazioneSlug: 'lencois-maranhenses',
    nome: 'Le lagune dei Lençóis Maranhenses',
    localita: 'Parque Nacional dos Lençóis Maranhenses, da Barreirinhas',
    cosE:
      'Dune di sabbia bianca alte fino a 40 metri, con lagune di acqua piovana tra una e l\'altra. Da Barreirinhas si parte in jardineira, il fuoristrada con le panche sul cassone, per i due circuiti classici: Lagoa Azul e Lagoa Bonita, dove si sale su una duna con una corda.',
    percheFarla:
      'È uno dei paesaggi più fotografati del Brasile, e quando le lagune sono piene si fa il bagno in acqua tiepida in mezzo al deserto.',
    durata: 'mezza giornata per circuito, di solito pomeriggio fino al tramonto',
    periodo: 'le lagune sono piene da giugno a settembre, al massimo a luglio e agosto; da ottobre a dicembre molte si asciugano',
    costo: 'ingresso al parco gratuito; jardineira indicativamente 100-150 R$ a persona per circuito, guida inclusa',
    comePrenotare: 'Con le agenzie di Barreirinhas, anche il giorno prima; volo panoramico in piccolo aereo da prenotare a parte.',
    cosaPortare: 'Costume, asciugamano, acqua, cappello, una borsa per le scarpe (si cammina scalzi), frontale per il rientro.',
    perChiEAdatta: 'Chiunque; a mezzogiorno la sabbia scotta, quindi si va nelle prime ore o nel pomeriggio.',
    giudizio: 'da-verificare',
    alternative: ['Barca sul Rio Preguiças fino a Caburé e Atins', 'Traversata a piedi del parco, 2-3 giorni con guida e notti nelle oasi'],
    tripSlugs: ['brasile-itinerario'],
    imageAlt: 'Lagune turchesi tra le dune bianche dei Lençóis Maranhenses viste dall\'alto di una duna',
  },
]
