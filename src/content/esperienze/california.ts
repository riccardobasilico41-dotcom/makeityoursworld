import type { Esperienza } from '@/lib/types'

// Schede dal viaggio california-road-trip (src/content/viaggi/75-california-road-trip.md).
// La guida dichiara di non contenere esperienze dirette: niente miaEsperienza, giudizio 'da-verificare'.
// Tariffe dei parchi e supplemento 2026 per i non residenti dal National Park Service, come nel testo del viaggio.

export const esperienzeCalifornia: Esperienza[] = [
  {
    slug: 'alcatraz',
    paeseSlug: 'california',
    destinazioneSlug: 'san-francisco',
    nome: 'Alcatraz con l\'audioguida',
    localita: 'Isola di Alcatraz, San Francisco',
    cosE:
      'Il traghetto dal Pier 33 porta sull\'isola del vecchio carcere federale. Si sale a piedi fino al blocco delle celle e lo si gira con l\'audioguida, raccontata da ex detenuti e guardie.',
    percheFarla:
      'È l\'attività di San Francisco che compare più spesso nelle liste e nelle recensioni, e l\'audioguida è citata quasi sempre come la parte migliore. Dall\'isola si vede anche la baia con lo skyline e il Golden Gate.',
    durata: '2 ore e mezza-3 ore tra traversata e visita',
    periodo: 'tutto l\'anno; il tour serale esce dal martedì al sabato. Sull\'isola tira quasi sempre vento freddo',
    costo: 'Day Tour circa 48 $ per adulto; il tour serale costa di più',
    comePrenotare:
      'Solo sul sito dell\'operatore ufficiale, Alcatraz City Cruises, con settimane di anticipo. I siti che rivendono Alcatraz a prezzi più alti non sono quello ufficiale.',
    cosaPortare: 'Giacca a vento anche d\'estate, scarpe comode: la salita al blocco delle celle è ripida.',
    perChiEAdatta: 'Chiunque; c\'è una navetta per chi non può fare la salita.',
    giudizio: 'da-verificare',
    alternative: ['Tour serale, con meno gente e la città illuminata al ritorno', 'Golden Gate Bridge in bici fino a Sausalito, rientro in traghetto'],
    tripSlugs: ['california-road-trip'],
    imageAlt: 'L\'isola di Alcatraz con il faro e il blocco delle celle vista dal traghetto nella baia di San Francisco',
  },
  {
    slug: 'mist-trail-yosemite',
    paeseSlug: 'california',
    destinazioneSlug: 'yosemite',
    nome: 'Il Mist Trail di Yosemite',
    localita: 'Yosemite Valley, partenza da Happy Isles',
    cosE:
      'Il sentiero più famoso del parco sale lungo il fiume Merced fino alla cascata Vernal e, per chi ha gambe, alla cascata Nevada. In primavera passa dentro la nebulizzazione dell\'acqua, su gradini di granito bagnati.',
    percheFarla:
      'Le guide e il National Park Service lo indicano come la camminata da fare nella valle. Anche solo fino al ponte sotto la Vernal si vede la cascata da vicino.',
    durata:
      'ponte della Vernal 2,6 km andata e ritorno (1-1,5 ore); cima della Vernal 3,9 km con 300 metri di dislivello (circa 3 ore); cima della Nevada 8,7 km con 610 metri (5-6 ore)',
    periodo:
      'tutto l\'anno, ma d\'inverno il tratto lungo la Vernal chiude per ghiaccio e caduta di sassi; da maggio a giugno le cascate sono al massimo. Il parco consiglia di entrare prima delle 9',
    costo:
      'ingresso al parco 35 $ per auto per 7 giorni, più 100 $ a persona per i visitatori stranieri dai 16 anni (supplemento in vigore dal 2026); il pass annuale per non residenti da 250 $ copre entrambi',
    comePrenotare: 'Nel 2026 Yosemite non richiede prenotazione d\'ingresso; per il 2027 va controllato su nps.gov/yose. Al sentiero si arriva con la navetta gratuita della valle (fermata 16).',
    cosaPortare: 'Giacca impermeabile, scarpe con buona presa sulla roccia bagnata, acqua, strati.',
    perChiEAdatta: 'Chi cammina abitualmente: i gradini verso la cima della Vernal sono ripidi e scivolosi.',
    giudizio: 'da-verificare',
    alternative: ['Glacier Point al tramonto, in auto, da fine maggio a novembre', 'Lower Yosemite Fall, anello breve e piano'],
    tripSlugs: ['california-road-trip'],
    imageAlt: 'Escursionisti sui gradini di granito del Mist Trail accanto alla cascata Vernal, a Yosemite',
  },
  {
    slug: 'general-sherman-moro-rock',
    paeseSlug: 'california',
    destinazioneSlug: 'sequoia',
    nome: 'Il General Sherman e Moro Rock',
    localita: 'Giant Forest, Sequoia National Park',
    cosE:
      'Una giornata nella Giant Forest: il General Sherman, l\'albero più voluminoso della Terra, il Congress Trail ad anello tra decine di sequoie giganti, poi i 350 gradini scavati nella roccia fino alla cima di Moro Rock, con la vista sulla Sierra.',
    percheFarla: 'Sono le due tappe che ogni guida del parco mette in fila. Si fanno in mezza giornata, con le navette estive che collegano i punti principali.',
    durata: 'Congress Trail circa 5 km ad anello; Moro Rock 30-45 minuti andata e ritorno',
    periodo: 'tutto l\'anno, ma d\'inverno può servire avere le catene in auto; al General Sherman conviene arrivare prima delle 9. Moro Rock va evitato con il temporale',
    costo: 'ingresso 35 $ per auto per 7 giorni, più 100 $ a persona per i visitatori stranieri dai 16 anni (2026); coperto dal pass annuale per non residenti',
    comePrenotare: 'Nessuna prenotazione; in estate le navette gratuite della Giant Forest permettono di lasciare l\'auto.',
    cosaPortare: 'Acqua, scarpe comode, uno strato caldo: la Giant Forest è sopra i 2.000 metri.',
    perChiEAdatta: 'Chiunque per il Congress Trail; la scala di Moro Rock è esposta, chi soffre di vertigini può fermarsi a metà.',
    giudizio: 'da-verificare',
    alternative: ['Tunnel Log e Crescent Meadow sulla stessa strada', 'Mariposa Grove, le sequoie giganti di Yosemite'],
    tripSlugs: ['california-road-trip'],
    imageAlt: 'Il tronco enorme del General Sherman nella Giant Forest, con i visitatori ai piedi per la scala',
  },
  {
    slug: 'death-valley-alba',
    paeseSlug: 'california',
    destinazioneSlug: 'death-valley',
    nome: 'Death Valley dall\'alba al tramonto',
    localita: 'Death Valley National Park',
    cosE:
      'La giornata classica nel parco: l\'alba a Zabriskie Point sulle colline d\'argilla, il Golden Canyon a piedi nelle ore fresche, Badwater Basin a 86 metri sotto il livello del mare, l\'Artists Drive nel pomeriggio e il tramonto da Dante\'s View, 1.700 metri più in alto.',
    percheFarla:
      'Le guide sono d\'accordo sull\'ordine: luce bassa per le colline, ore centrali in auto, camminate solo al fresco. Così il deserto più caldo del Nord America si vede senza rischi.',
    durata: 'giornata intera',
    periodo: 'da ottobre ad aprile; da maggio a settembre niente camminate dopo le 10 e soste brevi, il caldo è pericoloso',
    costo: 'ingresso 30 $ per auto per 7 giorni, senza supplemento per i non residenti',
    comePrenotare: 'Nessuna prenotazione; il pass si compra agli ingressi o al visitor center di Furnace Creek.',
    cosaPortare: 'Molta acqua in auto, cappello, crema solare, pieno di benzina a Furnace Creek o Stovepipe Wells.',
    perChiEAdatta: 'Chiunque, con le precauzioni per il caldo; in caso di guasto si resta in auto ad aspettare.',
    giudizio: 'da-verificare',
    alternative: ['Mesquite Flat Sand Dunes al tramonto, vicino a Stovepipe Wells', 'Il cielo stellato: Death Valley è uno dei parchi più bui degli Stati Uniti'],
    tripSlugs: ['california-road-trip'],
    imageAlt: 'Le colline d\'argilla gialla e bruna di Zabriskie Point accese dalla luce dell\'alba',
  },
  {
    slug: 'big-sur-highway-1',
    paeseSlug: 'california',
    destinazioneSlug: 'big-sur',
    nome: 'Big Sur sulla Highway 1',
    localita: 'Da Cambria a Carmel, sulla costa centrale',
    cosE:
      'Circa 150 km di strada a picco sull\'oceano, con le soste classiche: Ragged Point, la McWay Falls che cade sulla spiaggia, la Pfeiffer Beach con la sabbia viola, il ponte di Bixby Creek e la riserva di Point Lobos con foche, lontre e cipressi.',
    percheFarla:
      'È il tratto di costa più citato di tutta la Pacific Coast Highway, e le guide consigliano di farlo con calma, fermandosi solo nelle piazzole segnalate.',
    durata: 'una giornata, almeno 6-7 ore con le soste',
    periodo:
      'tutto l\'anno, ma la strada chiude a tratti per frane; il tratto del Regent\'s Slide ha riaperto il 14 gennaio 2026. D\'estate la mattina c\'è spesso nebbia',
    costo: 'strada gratuita; Point Lobos 10 $ per auto, parcheggi a pagamento a Julia Pfeiffer Burns e Pfeiffer Beach',
    comePrenotare: 'Niente da prenotare; prima di partire si controlla lo stato della strada su Caltrans QuickMap.',
    cosaPortare: 'Mappe scaricate (il telefono non prende quasi mai), pieno a Cambria, una giacca.',
    perChiEAdatta: 'Chi guida volentieri su strade strette e con curve.',
    giudizio: 'da-verificare',
    alternative: ['17-Mile Drive tra Carmel e Monterey', 'Gli elefanti marini del belvedere di Piedras Blancas, a nord di San Simeon'],
    tripSlugs: ['california-road-trip'],
    imageAlt: 'Il ponte di Bixby Creek sopra la scogliera di Big Sur, con la Highway 1 a picco sull\'oceano',
  },
]
