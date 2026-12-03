import type { Guida } from './types'

/**
 * Guida PDF «Brasile in 22 giorni». Il racconto viene da
 * src/content/viaggi/68-brasile-itinerario.md e dalle schede
 * src/content/destinazioni/brasile.ts. Il viaggio sul sito è scritto in
 * forma di guida, senza ricordi personali: qui il testo è impersonale.
 *
 * Ingresso, sicurezza, salute, ambasciata, consolati, ospedali e cambio
 * verificati sul web il 2/12/2026 (Viaggiare Sicuri, Foreign Office, BCE).
 * Prezzi di Cristo, Pão de Açúcar e Iguazú dalla stampa e dalle guide
 * brasiliane del 2026 (i siti ufficiali non pubblicano tabelle leggibili).
 *
 * Strada: OSRM su dati OpenStreetMap, traffico libero. Voli: distanza in
 * linea d'aria, durata con scalo dal viaggio. Coordinate: OpenStreetMap,
 * riprese dalle schede del sito.
 */

export const guidaBrasileItinerario: Guida = {
  slug: 'brasile-itinerario',
  tripSlug: 'brasile-itinerario',
  paese: 'Brasile',
  titolo: 'Brasile',
  sottotitolo:
    'Ventidue giorni da Rio ai Lençóis Maranhenses, passando per Paraty, Ilha Grande, Iguazú, Salvador e la Chapada Diamantina. Voli, barche, ingressi e le regole per girare sicuri.',
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    "Il Brasile è grande quanto l'Europa e in tre settimane bisogna scegliere. Questo itinerario mette in fila sei paesaggi diversi con quattro voli interni: Rio tra granito e oceano, la Costa Verde di Paraty e Ilha Grande, le cascate di Iguazú da due Paesi, Salvador e la cultura afro-brasiliana, i canyon e le grotte della Chapada Diamantina, le lagune tra le dune dei Lençóis Maranhenses, piene solo da giugno a settembre. In fondo due estensioni: Pantanal e Amazzonia.",
    "Sul sito c'è l'itinerario giorno per giorno. Qui ci sono le tratte con chilometri e tempi, i biglietti 2026 di Cristo Redentor, Pão de Açúcar e Iguazú, le coordinate dei posti, le regole d'ingresso, la febbre gialla zona per zona, le regole di prudenza a Rio e Salvador, consolati e ospedali, e un frasario di portoghese con la pronuncia.",
    "Le informazioni pratiche sono state ricontrollate il 2 dicembre 2026 sulle fonti in fondo. Prezzi di parchi e barche in Brasile cambiano ogni anno: prima di pagare, guarda la fonte ufficiale.",
  ],
  cosaInPiu: [
    'Una scheda per ogni tappa con chilometri e tempi su strada, voli con scalo, barche, coordinate GPS e un QR verso la pagina del sito',
    'Ingresso 2026 per gli italiani: niente visto, 90 giorni in 180, passaporto con 6 mesi e biglietto di ritorno',
    'Febbre gialla: dove la raccomandano le autorità brasiliane lungo questo percorso (Foz do Iguaçu, Maranhão, Pantanal, Amazzonia)',
    'Sicurezza secondo Viaggiare Sicuri e Foreign Office: telefoni, falsi autisti di app, favelas, spiagge di sera',
    'Ambasciata e consolati competenti tappa per tappa, ospedali di Rio e Salvador, numeri 190-192-193',
    'Budget con il cambio BCE del 2/12/2026 (1 € = 6,07 R$), valigia, frasario portoghese',
  ],
  tappe: [
    { nome: 'Rio de Janeiro', gps: [-22.97, -43.185], giorno: 'G1-4', etichetta: 'destra' },
    { nome: 'Paraty', gps: [-23.21907, -44.71335], giorno: 'G5-6', etichetta: 'sinistra' },
    { nome: 'Ilha Grande', gps: [-23.14026, -44.16841], giorno: 'G7-8', etichetta: 'sotto' },
    { nome: 'Foz do Iguaçu', gps: [-25.5469, -54.5882], giorno: 'G9-11', etichetta: 'sinistra' },
    { nome: 'Salvador', gps: [-12.97139, -38.50793], giorno: 'G12-14 · G18', etichetta: 'destra' },
    { nome: 'Lençóis (Chapada)', gps: [-12.5615, -41.3895], giorno: 'G15-17', etichetta: 'sinistra' },
    { nome: 'São Luís', gps: [-2.5309, -44.3057], giorno: 'G18 · G22', etichetta: 'sinistra' },
    { nome: 'Barreirinhas', gps: [-2.7541, -42.826], giorno: 'G19-21', etichetta: 'sotto' },
    { nome: 'Atins', gps: [-2.5717, -42.7428], giorno: 'G21', etichetta: 'destra' },
    { nome: 'Porto Jofre (Pantanal)', gps: [-17.3644, -56.7735], giorno: 'Estensione A', etichetta: 'sinistra' },
    { nome: 'Manaus', gps: [-3.1303, -60.0234], giorno: 'Estensione B', etichetta: 'sopra' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'Rio: arrivo, Cristo Redentor e Santa Teresa',
      paginaSito: '/destinazioni/brasile/rio-de-janeiro',
      racconto:
        "Dal Galeão alla zona sud, base a Ipanema, Leblon o Copacabana vicino alla metro. Il primo pomeriggio spiaggia e lungomare, il primo cocco, le cose pratiche (SIM, app per le corse, reais prelevati in un centro commerciale) e il tramonto dalla Pedra do Arpoador. Il secondo giorno il Cristo Redentor con la prima corsa del mattino, prima delle nuvole e della folla, poi Santa Teresa con il bondinho e la discesa dalla Escadaria Selarón verso Lapa, di giorno. Se il Corcovado è coperto, si inverte con il Pão de Açúcar.",
      tratte: [
        { da: 'Aeroporto Galeão (GIG)', a: 'Ipanema', km: 25, minuti: 23, mezzo: 'taxi o app, 40-60 minuti con il traffico' },
        { da: 'Ipanema', a: 'Cristo Redentor (Paineiras)', km: 12, minuti: 25 },
      ],
      luoghi: [
        { nome: 'Aeroporto internazionale Galeão (GIG)', gps: [-22.81, -43.2506], nota: "Taxi solo dai banchi ufficiali degli arrivi o app dal punto di prelievo indicato. Viaggiare Sicuri e Foreign Office segnalano falsi autisti di app proprio negli aeroporti: controlla targa e nome prima di salire.", fonti: ['vs', 'fcdo-sicurezza', 'osm'] },
        { nome: 'Cristo Redentor', biglietto: 'Van ufficiale da Paineiras circa 87 R$; trenino del Corcovado da Cosme Velho 134 R$ (107 R$ per i bambini 7-11 anni)', web: 'tremdocorcovado.rio', gps: [-22.95194, -43.21056], nota: 'Biglietti online con orario. In cima poca ombra. Il Foreign Office segnala rapine a mano armata sul sentiero a piedi per il Corcovado: sali in van o in trenino.', fonti: ['trem-corcovado', 'viajenaviagem-cristo', 'fcdo-sicurezza', 'osm'] },
        { nome: 'Pedra do Arpoador', gps: [-22.99056, -43.19167], nota: 'Arriva mezz\'ora prima del tramonto per trovare posto sulla roccia.', fonti: ['osm'] },
        { nome: 'Santa Teresa ed Escadaria Selarón', gps: [-22.91541, -43.17941], nota: 'Di giorno; dopo il tramonto si rientra in app. Il Foreign Office indica Santa Teresa e Lapa tra le zone con più furti ai turisti.', fonti: ['fcdo-sicurezza', 'osm'] },
      ],
      mangiare: [],
      dormire: "Quattro notti a Ipanema, Leblon o Copacabana. Fascia indicativa dal viaggio: ostelli e camere 200-350 R$, hotel medi vicino al mare 450-800 R$, sul lungomare oltre 1.200 R$.",
      nota: 'Sulla sabbia e sul lungomare il telefono sta in tasca, mai appoggiato sul telo. Il Foreign Office sconsiglia le spiagge di città dopo il buio.',
      costiNoti: ['Taxi ufficiale Galeão-zona sud circa 122-126 R$ di giorno, 145-150 R$ sera e festivi (dal viaggio)', 'Cristo con la van circa 87 R$ (circa 14 €)'],
    },
    {
      numero: 3,
      fino: 4,
      titolo: 'Rio: Pão de Açúcar, spiagge, centro e Lapa',
      paginaSito: '/destinazioni/brasile/rio-de-janeiro',
      racconto:
        "La mattina Copacabana e Ipanema, con i «postos» dei bagnini che dividono la spiaggia. Nel tardo pomeriggio la funivia del Pão de Açúcar da Praia Vermelha, in due tratte, per il tramonto sulla baia. Il quarto giorno il centro, di giorno e in un giorno feriale: Confeitaria Colombo, Theatro Municipal, la cattedrale a cono, il Real Gabinete Português de Leitura, la piazza Mauá con il Museu do Amanhã e il Boulevard Olímpico. La sera samba a Lapa, andata e ritorno in app.",
      tratte: [
        { da: 'Ipanema', a: 'Pão de Açúcar (Praia Vermelha)', km: 9, minuti: 18 },
        { da: 'Ipanema', a: 'Centro (praça Mauá)', km: 15, minuti: 30, mezzo: 'metro, 20-30 minuti' },
      ],
      luoghi: [
        { nome: 'Bondinho Pão de Açúcar', indirizzo: 'Av. Pasteur 520, Praia Vermelha, Urca', biglietto: 'Intero 205 R$; 160 R$ solo per i brasiliani; 3-12 anni e over 60: 102 R$ (ottobre 2026)', web: 'bondinho.com.br', gps: [-22.9494, -43.1567], nota: 'Sali almeno un\'ora prima del tramonto: la coda della seconda tratta si allunga. Sentiero per il Morro da Urca 30-40 minuti, solo di giorno.', fonti: ['bondinho', 'osm'] },
        { nome: 'Museu do Amanhã e praça Mauá', web: 'museudoamanha.org.br', gps: [-22.89413, -43.1794], fonti: ['osm'] },
        { nome: 'Real Gabinete Português de Leitura', indirizzo: 'Rua Luís de Camões 30, Centro', web: 'realgabinete.com.br', gps: [-22.90544, -43.18219], fonti: ['osm'] },
        { nome: 'Lapa, gli Arcos', gps: [-22.91259, -43.17985], nota: 'Venerdì e sabato le strade sono piene. Scippi nella folla, soprattutto a fine serata: in tasca solo telefono e contanti per la sera.', fonti: ['fcdo-sicurezza', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Ipanema, Leblon o Copacabana.',
      nota: 'Molte attrazioni del centro chiudono la domenica e il quartiere si svuota. Viaggiare Sicuri sconsiglia qualsiasi visita alle favelas, anche quelle «pacificate» e con guida; i navigatori non le segnalano, quindi non affidarti solo al GPS.',
      costiNoti: ['Pão de Açúcar 205 R$ (circa 34 €)'],
    },
    {
      numero: 5,
      fino: 6,
      titolo: 'Paraty e la sua baia',
      paginaSito: '/destinazioni/brasile/costa-verde',
      racconto:
        "Bus del mattino dalla rodoviária Novo Rio lungo la Costa Verde, seduti a sinistra per vedere baie e isole. Paraty è la città coloniale del Settecento del porto dell'oro, patrimonio UNESCO con Ilha Grande dal 2019: centro chiuso alle auto, case bianche, ciottoli grossi che con l'alta marea a volte si allagano. Il giorno dopo la baia in escuna, 4-5 ore con soste per il bagno, e nel pomeriggio le cascate sulla strada di Cunha, come la Cachoeira do Tobogã, e gli alambiques di cachaça.",
      tratte: [
        { da: 'Rio (Ipanema)', a: 'Paraty', km: 263, minuti: 252, mezzo: 'bus dalla rodoviária Novo Rio, circa 4 ore e mezza' },
        { da: 'Paraty', a: 'Cascate di Cunha e alambiques', km: 8, minuti: 15 },
        { da: 'Paraty', a: 'Trindade (facoltativo)', km: 25, minuti: 30 },
      ],
      luoghi: [
        { nome: 'Centro storico di Paraty', gps: [-23.21907, -44.71335], nota: 'Servono scarpe con la suola spessa sui ciottoli.', fonti: ['osm'] },
        { nome: 'Molo delle escunas', gps: [-23.21986, -44.71203], biglietto: 'Escuna circa 100-150 R$ a persona, pranzo a parte', nota: 'Confronta qualche agenzia; le lanchas private si dividono bene in 4-6 persone.', fonti: ['osm'] },
        { nome: 'Cachoeira do Tobogã e alambiques', gps: [-23.21255, -44.79232], nota: 'La roccia è liscia e bagnata: guarda prima dove scendono quelli del posto.', fonti: ['osm'] },
        { nome: 'Trindade', gps: [-23.35073, -44.72569], nota: 'Spiagge selvagge e la piscina naturale del Cachadaço, per chi ha un giorno in più.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Due notti in una pousada dentro o vicino al centro storico, indicativamente 300-700 R$ (ostelli da 120 R$ a posto letto).',
      nota: 'Biglietti del bus da comprare qualche giorno prima nei fine settimana.',
    },
    {
      numero: 7,
      fino: 8,
      titolo: 'Ilha Grande: Abraão e Lopes Mendes',
      paginaSito: '/destinazioni/brasile/costa-verde',
      racconto:
        "Van e barca da Paraty, circa tre ore, prenotate in pousada o in agenzia. L'isola non ha auto: sentieri nella foresta e barche. Il primo pomeriggio l'acquedotto e la Cachoeira da Feiticeira. Il giorno dopo Lopes Mendes, tre chilometri di sabbia bianca: prima barca del mattino fino a Pouso e 20 minuti a piedi, oppure tre ore di sentiero. In alternativa il giro in barca di Lagoa Azul e Lagoa Verde per lo snorkeling.",
      tratte: [
        { da: 'Paraty', a: 'Conceição de Jacareí (imbarco)', km: 96, minuti: 100, mezzo: 'van' },
        { da: 'Conceição de Jacareí', a: 'Vila do Abraão', km: 18, minuti: 50, mezzo: 'barca' },
      ],
      luoghi: [
        { nome: 'Vila do Abraão', gps: [-23.14026, -44.16841], nota: 'Bancomat pochi e non sempre funzionanti: arriva con i contanti per qualche giorno.', fonti: ['osm'] },
        { nome: 'Cachoeira da Feiticeira', gps: [-23.12819, -44.18886], nota: 'Circa un\'ora a piedi da Abraão, sentiero facile.', fonti: ['osm'] },
        { nome: 'Lopes Mendes', gps: [-23.16866, -44.13235], nota: 'Nessun servizio: acqua e cibo da portare. Mare aperto con onde e correnti. Chiedi all\'andata l\'orario dell\'ultima barca da Pouso.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Due notti a Vila do Abraão, pousadas indicativamente 250-600 R$. I bagagli si portano a mano dal molo: viaggia leggero.',
      nota: 'Repellente la sera. Il transfer verso l\'aeroporto di Rio va prenotato ad Abraão il giorno prima.',
    },
    {
      numero: 9,
      fino: 11,
      titolo: 'Iguazú dai due lati',
      paginaSito: '/destinazioni/brasile/foz-do-iguacu',
      racconto:
        "Giornata di trasferimento: barca e van fino all'aeroporto di Rio, poi il volo per Foz do Iguaçu, quasi sempre con scalo a São Paulo. Il decimo giorno il lato brasiliano, la vista d'insieme: un chilometro e mezzo di sentiero lungo il canyon fino alla passerella sotto la Garganta do Diabo, dove ci si bagna. Di fronte all'ingresso il Parque das Aves. L'undicesimo giorno il lato argentino, tutto il giorno sulle passerelle dei circuiti Superior e Inferior e sopra la Garganta del Diablo, che si raggiunge con un trenino nella foresta.",
      tratte: [
        { da: 'Vila do Abraão', a: 'Aeroporto Galeão', km: 129, minuti: 210, mezzo: 'barca e van, 3-4 ore' },
        { da: 'Rio (GIG)', a: 'Foz do Iguaçu (IGU)', km: 1181, minuti: 300, mezzo: 'volo con scalo, linea d\'aria' },
        { da: 'Aeroporto IGU', a: 'Foz do Iguaçu centro', km: 14, minuti: 15 },
        { da: 'Foz do Iguaçu', a: 'Cascate, lato brasiliano', km: 25, minuti: 26 },
        { da: 'Foz do Iguaçu', a: 'Parque Nacional Iguazú (Argentina)', km: 24, minuti: 25, mezzo: 'più la frontiera' },
      ],
      luoghi: [
        { nome: 'Parque Nacional do Iguaçu (lato brasiliano)', biglietto: '134 R$ per gli stranieri, 121 R$ per brasiliani e Mercosur (dal 19/12/2025, adeguato ogni anno); solo online con giorno e orario', web: 'cataratasdoiguacu.com.br', gps: [-25.69005, -54.43823], nota: 'Arriva all\'apertura. Dentro si gira con i bus del parco. Mantella o costume per la Garganta.', fonti: ['iguacu-br', 'osm'] },
        { nome: 'Parque das Aves', biglietto: '120 R$, uguale per brasiliani e stranieri, tariffa valida fino al 30/6/2027', orari: 'Tutti i giorni 8:30-16:30', web: 'parquedasaves.com.br', gps: [-25.61509, -54.48413], fonti: ['parque-aves', 'osm'] },
        { nome: 'Parque Nacional Iguazú (lato argentino)', biglietto: '60.000 pesos argentini per gli stranieri non residenti dal 1° giugno 2026, ridotto il secondo giorno consecutivo', web: 'iguazuargentina.com', gps: [-25.68382, -54.44878], nota: 'Passaporto per la frontiera, timbri di uscita e di entrata. La passerella della Garganta si riempie entro metà mattina.', fonti: ['iguazu-ar', 'osm'] },
        { nome: 'Macuco Safari', biglietto: 'Indicativamente 450-550 R$', gps: [-25.65139, -54.43794], nota: 'Gommone sotto i salti, a parte rispetto all\'ingresso. Sacchetto stagno per il telefono.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Tre notti a Foz do Iguaçu, in centro o sulla strada dei parchi, fascia media 300-600 R$. L\'unico hotel dentro il parco brasiliano è la fascia alta.',
      nota: 'Con il mare grosso le barche da Ilha Grande partono in ritardo o saltano: prendi un volo dal primo pomeriggio in poi. Le autorità brasiliane raccomandano la febbre gialla per l\'ovest del Paraná, dove sta Foz do Iguaçu.',
      costiNoti: ['Parco brasiliano 134 R$ (circa 22 €)', 'Parco argentino 60.000 ARS (circa 40 dollari)'],
    },
    {
      numero: 12,
      fino: 14,
      titolo: 'Salvador de Bahia',
      paginaSito: '/destinazioni/brasile/salvador-de-bahia',
      racconto:
        "Un volo con scalo prende quasi tutta la giornata; il primo tramonto al Farol da Barra. Il tredicesimo giorno il Pelourinho la mattina, dal Terreiro de Jesus al Largo do Pelourinho, poi l'Elevador Lacerda fino al Mercado Modelo nella città bassa. Il martedì sera si fa festa nel Pelourinho, con i tamburi dell'Olodum. Il quattordicesimo la Igreja do Senhor do Bonfim con i nastri, il Solar do Unhão e il museo d'arte moderna sul mare, la sera Rio Vermelho e l'acarajé delle baianas.",
      tratte: [
        { da: 'Foz do Iguaçu (IGU)', a: 'Salvador (SSA)', km: 2203, minuti: 300, mezzo: 'volo con scalo, 4-6 ore in tutto, linea d\'aria' },
        { da: 'Aeroporto SSA', a: 'Barra', km: 31, minuti: 38, mezzo: '30-50 minuti con il traffico' },
        { da: 'Pelourinho', a: 'Senhor do Bonfim', km: 8, minuti: 11 },
      ],
      luoghi: [
        { nome: 'Farol da Barra', gps: [-13.01033, -38.53293], nota: 'Mezz\'ora prima del tramonto per trovare posto.', fonti: ['osm'] },
        { nome: 'Pelourinho e Terreiro de Jesus', gps: [-12.9729, -38.51033], nota: 'Di giorno è sorvegliato; la sera le vie laterali si svuotano presto: resta nelle vie principali e rientra in app.', fonti: ['osm'] },
        { nome: 'Igreja de São Francisco', gps: [-12.97139, -38.50793], nota: 'Chiusa per restauro dal febbraio 2025 dopo il crollo di parte del soffitto, riapertura prevista verso il 2029: controlla prima.', fonti: ['osm'] },
        { nome: 'Elevador Lacerda e Mercado Modelo', biglietto: 'Elevador circa 1 R$ a corsa', gps: [-12.97417, -38.51333], fonti: ['osm'] },
        { nome: 'Igreja do Senhor do Bonfim', gps: [-12.92375, -38.50812], nota: 'Meglio la mattina. Attenzione a chi regala le fitas e poi chiede soldi con insistenza.', fonti: ['osm'] },
        { nome: 'Solar do Unhão e MAM Bahia', gps: [-12.98263, -38.52027], nota: 'In genere chiuso il lunedì.', fonti: ['osm'] },
        { nome: 'Rio Vermelho', gps: [-13.01006, -38.48996], nota: 'Acarajé «quente» se lo vuoi piccante.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Tre notti al Pelourinho o a Santo Antônio Além do Carmo per l\'atmosfera (pousadas 250-600 R$), oppure a Barra o Rio Vermelho per il mare e la sera.',
      nota: 'Viaggiare Sicuri mette Salvador tra le città che richiedono cautela per furti e rapine, anche di giorno e vicino alle spiagge. La sera ci si sposta in app anche per tratti brevi.',
    },
    {
      numero: 15,
      fino: 17,
      titolo: 'Chapada Diamantina',
      paginaSito: '/destinazioni/brasile/chapada-diamantina',
      racconto:
        "Sei-sette ore di bus fino a Lençóis, il paese della corsa ai diamanti, base del parco nazionale. Il primo pomeriggio il Ribeirão do Meio, lo scivolo di roccia sul fiume. Il sedicesimo giorno il giro classico con guida e auto: snorkeling dentro la Gruta da Pratinha, la Lapa Doce, il Poço do Diabo e il tramonto sul Morro do Pai Inácio. Il diciassettesimo la Cachoeira da Fumaça dal Vale do Capão, circa 340 metri, oppure il Poço Azul e il Poço Encantado con la luce che entra nella grotta.",
      tratte: [
        { da: 'Salvador', a: 'Lençóis', km: 416, minuti: 390, mezzo: 'bus, 6-7 ore' },
        { da: 'Lençóis', a: 'Gruta da Pratinha', km: 46, minuti: 56 },
        { da: 'Lençóis', a: 'Morro do Pai Inácio', km: 29, minuti: 32 },
        { da: 'Lençóis', a: 'Vale do Capão (Fumaça)', km: 74, minuti: 83 },
      ],
      luoghi: [
        { nome: 'Lençóis', gps: [-12.5615, -41.3895], nota: 'Agenzie in centro: fissa guida e auto la sera prima.', fonti: ['osm'] },
        { nome: 'Ribeirão do Meio', gps: [-12.5875, -41.3893], nota: 'Circa 45 minuti a piedi. Pozze scure e profonde: entra solo dove entrano i locali.', fonti: ['osm'] },
        { nome: 'Lapa Doce e Pratinha', biglietto: 'Ingressi a pagamento, di solito fuori dal prezzo del tour', gps: [-12.3339, -41.6048], fonti: ['osm'] },
        { nome: 'Morro do Pai Inácio', gps: [-12.4594, -41.4715], nota: 'Salita di 20-30 minuti, ripida; in cima nessun parapetto. Frontale per scendere.', fonti: ['osm'] },
        { nome: 'Cachoeira da Fumaça', gps: [-12.6007, -41.4551], nota: 'Sentiero di circa 6 km andata e ritorno con salita iniziale ripida.', fonti: ['osm'] },
        { nome: 'Poço Azul e Poço Encantado', biglietto: 'Ingresso in entrambe le grotte', gps: [-12.7821, -41.1492], nota: 'Al Poço Encantado la luce entra indicativamente da aprile a settembre nelle ore centrali; lì non si fa il bagno.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Tre notti in una pousada a Lençóis, indicativamente 200-500 R$. Il Vale do Capão è l\'alternativa più tranquilla.',
      nota: 'Sentieri poco segnalati e grotte ad accesso guidato: conviene sempre una guida locale. Il volo Azul Salvador-Lençóis esiste con poche frequenze e solo in alcuni periodi.',
      costiNoti: ['Tour di giornata 150-300 R$ più guida e ingressi (dal viaggio)'],
    },
    {
      numero: 18,
      titolo: 'Da Lençóis a São Luís',
      paginaSito: '/destinazioni/brasile/lencois-maranhenses',
      racconto:
        "La giornata di trasferimento più lunga: bus di ritorno a Salvador e volo per São Luís, quasi sempre con uno scalo. São Luís è l'unica capitale brasiliana fondata dai francesi, nel 1612, con le case coperte di azulejos della Praia Grande. Chi arriva in tempo fa un giro serale nel centro storico.",
      tratte: [
        { da: 'Lençóis', a: 'Salvador', km: 416, minuti: 390, mezzo: 'bus, 6-7 ore' },
        { da: 'Salvador (SSA)', a: 'São Luís (SLZ)', km: 1319, minuti: 240, mezzo: 'volo con scalo, linea d\'aria' },
        { da: 'Aeroporto SLZ', a: 'Centro storico', km: 12, minuti: 17 },
      ],
      luoghi: [
        { nome: 'Centro storico di São Luís (Praia Grande)', gps: [-2.5309, -44.3057], nota: 'La sera resta nelle vie animate e rientra in app.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'São Luís, centro storico o quartieri sul mare. Prenota la van per Barreirinhas del mattino dopo.',
      nota: 'Prendi il bus da Lençóis la sera prima o all\'alba, così il volo del pomeriggio non mette ansia.',
    },
    {
      numero: 19,
      fino: 21,
      titolo: 'Lençóis Maranhenses',
      paginaSito: '/destinazioni/brasile/lencois-maranhenses',
      racconto:
        "Quattro ore di van fino a Barreirinhas sul Rio Preguiças. Nel pomeriggio il primo giro in jardineira, il fuoristrada con le panche che attraversa il fiume su una zattera: il circuito della Lagoa Azul, acqua piovana tiepida tra dune bianche fino a 40 metri. Il ventesimo giorno la Lagoa Bonita, con la duna ripida da salire con la corda, all'alba o al tramonto. Il ventunesimo in barca sul Preguiças: le scimmie cappuccine a Vassouras, il faro di Mandacaru, Caburé tra fiume e oceano, e Atins in fondo al parco.",
      tratte: [
        { da: 'São Luís', a: 'Barreirinhas', km: 255, minuti: 234, mezzo: 'van, circa 4 ore' },
        { da: 'Barreirinhas', a: 'Circuito Lagoa Azul', km: 15, minuti: 45, mezzo: 'jardineira 4x4 con autista' },
        { da: 'Barreirinhas', a: 'Atins', km: 26, minuti: 90, mezzo: 'barca sul Rio Preguiças con soste' },
      ],
      luoghi: [
        { nome: 'Circuito della Lagoa Azul', biglietto: 'Parco senza biglietto; jardineira indicativamente 100-150 R$ a persona per circuito, guida inclusa', gps: [-2.6631, -42.8621], nota: 'Nel parco non c\'è nulla: acqua e cappello da Barreirinhas. Si guida solo con autisti autorizzati.', fonti: ['osm'] },
        { nome: 'Lagoa Bonita', gps: [-2.6833, -42.938], nota: 'A mezzogiorno la sabbia scotta: prime ore o pomeriggio.', fonti: ['osm'] },
        { nome: 'Vassouras e Rio Preguiças', gps: [-2.6503, -42.689], fonti: ['osm'] },
        { nome: 'Faro di Mandacaru', gps: [-2.5926, -42.7074], nota: 'Molti gradini, scala interna.', fonti: ['osm'] },
        { nome: 'Atins', gps: [-2.5717, -42.7428], nota: 'Da agosto vento forte: stagione del kitesurf.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Barreirinhas (pousadas 250-600 R$); per l\'ultima notte Atins, ma se il volo di rientro è presto meglio Barreirinhas.',
      nota: 'Lagune piene da giugno a settembre, al massimo a luglio-agosto. Le autorità brasiliane raccomandano la febbre gialla per tutto il Maranhão. Contanti per barche, pranzi e pousadas.',
      costiNoti: ['Jardineira 100-150 R$ a circuito (dal viaggio, non riverificato)'],
    },
    {
      numero: 22,
      titolo: 'Rientro da São Luís',
      racconto:
        "Transfer all'alba da Barreirinhas (da Atins prima la barca o il 4x4) e volo di rientro con scalo a São Paulo, Brasília o Fortaleza, dove partono in genere la sera le coincidenze per l'Europa.",
      tratte: [
        { da: 'Barreirinhas', a: 'Aeroporto di São Luís (SLZ)', km: 255, minuti: 240, mezzo: 'van, circa 4 ore' },
      ],
      luoghi: [{ nome: 'Aeroporto di São Luís (SLZ)', gps: [-2.5854, -44.2341], nota: 'Due ore prima per i voli interni; tra volo interno e intercontinentale lascia qualche ora, soprattutto con biglietti separati.', fonti: ['osm'] }],
      mangiare: [],
      dormire: 'Nessuna notte: volo di rientro.',
      nota: 'Sui voli interni il bagaglio in stiva si paga spesso a parte.',
    },
  ],
  mappa: {
    percorso: ['Rio de Janeiro', 'Paraty', 'Ilha Grande', 'Rio de Janeiro', 'Foz', 'Salvador', 'Lençóis', 'Salvador', 'São Luís', 'Barreirinhas', 'Atins'],
    ritorno: ['Atins', 'Barreirinhas', 'São Luís'],
    legenda: 'Linea piena: il viaggio, voli interni compresi (Rio-Foz, Foz-Salvador, Salvador-São Luís). Tratteggio: rientro a São Luís. Pantanal e Manaus sono le due estensioni, senza linea.',
    notaTempi:
      'Strada: OSRM su OpenStreetMap, traffico libero; a Rio, Salvador e nelle uscite dalle città conta molto il traffico. Bus, barche e voli con scalo: tempi del viaggio, distanza in linea d\'aria per i voli.',
    notaTempiFonti: ['osrm'],
    scalaKm: 500,
  },
  primaDiPartire: [
    {
      titolo: 'Documenti e ingresso (2026)',
      righe: [
        { voce: 'Passaporto', valore: 'Almeno 6 mesi di validità dalla data di ingresso.', fonti: ['vs', 'fcdo-ingresso'] },
        { voce: 'Visto', valore: 'Non serve per turismo: la Polizia Federale timbra l\'ingresso e si resta fino a 90 giorni ogni 180. Le autorità chiedono il biglietto aereo di andata e ritorno.', fonti: ['vs'] },
        { voce: 'Timbro', valore: 'Controlla che il passaporto venga timbrato all\'ingresso: senza timbro si rischia una multa all\'uscita. Chi resta oltre i 90 giorni paga una multa al giorno.', fonti: ['fcdo-ingresso'] },
        { voce: 'Novità', valore: 'Il visto elettronico reintrodotto per cittadini di Stati Uniti, Canada e Australia non riguarda gli italiani. Il visto temporaneo digitale dal settembre 2026 non cambia le regole per i turisti esenti.', fonti: ['brasilturis-vitem'] },
        { voce: 'Argentina', valore: 'Per il lato argentino di Iguazú serve il passaporto, con timbri di uscita e di entrata alla frontiera.' },
        { voce: 'Contanti', valore: 'Oltre 10.000 dollari (o equivalente) vanno dichiarati all\'ingresso.', fonti: ['vs'] },
        { voce: 'Dove siamo nel mondo', valore: 'Registra il viaggio su dovesiamonelmondo.it o nell\'app Viaggiare Sicuri.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Salute',
      righe: [
        { voce: 'Febbre gialla', valore: 'Le autorità brasiliane raccomandano il vaccino oltre i 9 mesi per tutto il Maranhão (Lençóis Maranhenses), Mato Grosso (Pantanal), Amazonas (Manaus), l\'ovest del Paraná (Foz do Iguaçu) e l\'ovest e il sud di Bahia. La Chapada è nel centro di Bahia: chiedi al centro vaccinale. Almeno 10 giorni prima della partenza.', fonti: ['vs'] },
        { voce: 'Zanzare', valore: 'Dengue tutto l\'anno, con picchi ad aprile-maggio, chikungunya e Zika; malaria in Amazzonia e Maranhão. Repellente e maniche lunghe al tramonto. Con febbre e dolori vai in ospedale e non prendere aspirina.', fonti: ['vs'] },
        { voce: 'Assicurazione', valore: 'Gli ospedali pubblici curano le emergenze anche agli stranieri ma sono affollati; i privati non accettano chi non mostra un\'assicurazione o i fondi. Polizza con spese mediche illimitate e rimpatrio.', fonti: ['vs', 'fcdo-salute'] },
        { voce: 'Acqua e bevande', valore: 'Acqua in bottiglia. Il Foreign Office segnala morti per distillati contraffatti con metanolo e droghe nei drink: compra da te e non perdere di vista il bicchiere.', fonti: ['vs', 'fcdo-sicurezza'] },
        { voce: 'Mare', valore: 'Correnti forti su alcune spiagge: guarda le bandiere e chiedi ai bagnini.', fonti: ['fcdo-sicurezza'] },
      ],
    },
    {
      titolo: 'Sicurezza (dicembre 2026)',
      righe: [
        { voce: 'Città', valore: 'A Rio e Salvador furti e rapine colpiscono soprattutto i turisti, anche di giorno, in centro e vicino agli hotel sul lungomare. Niente gioielli né telefono in mano; una piccola somma da consegnare in caso di rapina, senza reagire.', fonti: ['vs', 'fcdo-sicurezza'] },
        { voce: 'Spiagge', valore: 'Arrastões: gruppi che attraversano la spiaggia arraffando tutto. Porta solo quello che sei disposto a perdere; niente spiagge di città dopo il buio.', fonti: ['vs', 'fcdo-sicurezza'] },
        { voce: 'Taxi e app', valore: 'Niente taxi fermati per strada. Con Uber e 99 aspetta nel punto di prelievo ufficiale, controlla targa e nome, condividi il percorso. Falsi autisti soprattutto negli aeroporti.', fonti: ['vs', 'fcdo-sicurezza'] },
        { voce: 'Favelas', valore: 'Viaggiare Sicuri e Foreign Office sconsigliano qualsiasi visita, anche ai tour organizzati e a locali o alloggi dentro le favelas. Il GPS non le segnala.', fonti: ['vs', 'fcdo-sicurezza'] },
        { voce: 'Carte', valore: 'Clonazione di carte agli sportelli e nei negozi, truffe sui POS dei venditori in spiaggia: controlla l\'importo prima di pagare. Preleva di giorno dentro banche e centri commerciali; banconote con macchie rosa vanno cambiate subito in banca.', fonti: ['vs', 'fcdo-sicurezza'] },
        { voce: 'Amazzonia', valore: 'Il Foreign Office sconsiglia i viaggi non essenziali lungo il Rio delle Amazzoni a ovest di Codajás e a est di Belém do Solimões, cioè buona parte della risalita in barca Manaus-Tabatinga dell\'estensione B.', fonti: ['fcdo-regioni'] },
        { voce: 'Clima', valore: 'Viaggiare Sicuri prevede un El Niño tra fine 2026 e inizio 2027: piogge e frane al sud, siccità, caldo e incendi a nord e nordest.', fonti: ['vs'] },
        { voce: 'Leggi', valore: 'Droga punita severamente. Non comprare pappagalli, scimmie o altri animali: si rischia l\'arresto per contrabbando.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Soldi',
      righe: [
        { voce: 'Valuta', valore: 'Real (BRL, R$). Il 2 dicembre 2026 1 € valeva 6,07 R$: 100 R$ sono circa 16,50 €.', fonti: ['cambio'] },
        { voce: 'Carte', valore: 'Carte e contactless quasi ovunque, anche in spiaggia. Il Pix richiede un conto brasiliano. Contanti per Ilha Grande, barche, mercati e paesi piccoli.' },
        { voce: 'Cambio', valore: 'Libero, agli sportelli di cambio, nelle banche e nei grandi alberghi.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Muoversi',
      righe: [
        { voce: 'Voli interni', valore: 'LATAM, GOL e Azul; con anticipo costano la metà e quasi tutti fanno scalo a São Paulo o Brasília. Bagaglio in stiva spesso a pagamento.' },
        { voce: 'Bus', valore: 'Comodi su Rio-Paraty e Salvador-Lençóis. Il Foreign Office segnala rapine sui bus urbani in molte città.', fonti: ['fcdo-sicurezza'] },
        { voce: 'Guida', valore: 'Patente italiana più patente internazionale modello Vienna 1968, fino a 180 giorni. Tolleranza zero sull\'alcol. Nei Lençóis Maranhenses non si guida da soli: solo 4x4 con autisti autorizzati.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Telefono, corrente, ora, clima',
      righe: [
        { voce: 'SIM ed eSIM', valore: 'Vivo, Claro e TIM; 4G nelle città, poco o niente nel parco dei Lençóis, a Lopes Mendes e nei sentieri della Chapada.' },
        { voce: 'Prefissi', valore: 'Dall\'Italia 0055 più il prefisso della città senza zero (21 Rio, 71 Salvador, 45 Foz, 98 São Luís).', fonti: ['vs'] },
        { voce: 'Fuso orario', valore: 'Rio, Salvador, Foz e São Luís UTC-3, senza ora legale dal 2019: 4 ore indietro rispetto all\'Italia d\'inverno, 5 con l\'ora legale italiana (luglio-agosto). Manaus e Cuiabá UTC-4, un\'ora in più.' },
        { voce: 'Corrente', valore: '127 V a Rio e Foz, 220 V in gran parte del Nordeste; prese tipo N. Adattatore utile, caricatori 100-240 V.' },
        { voce: 'Stagione', valore: 'Luglio-agosto: lagune piene nei Lençóis, Chapada secca, a Rio inverno mite (20-27 °C) e mare fresco. Dicembre-marzo caldo e piogge; ottobre-novembre lagune quasi vuote.' },
      ],
    },
    {
      titolo: 'Galateo e varianti',
      righe: [
        { voce: 'Mance', valore: 'Al ristorante il 10% di servizio è spesso già nel conto («serviço»).' },
        { voce: 'Capoeira', valore: 'Per vedere una roda in una scuola del Pelourinho chiedi prima e lascia un\'offerta.' },
        { voce: '15 giorni', valore: 'Rio (4), Ilha Grande (2), Iguazú (2), Lençóis Maranhenses (4), più i trasferimenti: saltano Paraty, Salvador e la Chapada.' },
        { voce: '3 settimane con Pantanal', valore: 'Togli la Chapada e aggiungi il Pantanal dopo Iguazú (Foz-Cuiabá in volo con scalo).' },
        { voce: '4 settimane', valore: 'Il percorso completo più una delle due estensioni.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Polizia', valore: '190', fonti: ['fcdo-aiuto'] },
      { voce: 'Ambulanza (SAMU)', valore: '192', fonti: ['fcdo-aiuto'] },
      { voce: 'Vigili del fuoco', valore: '193', fonti: ['fcdo-aiuto'] },
    ],
    ambasciata: [
      { nome: "Ambasciata d'Italia a Brasília", cosa: 'Centralino e cellulare di emergenza', indirizzo: 'SES Av. das Nações, Quadra 807, Lote 30, 70200-700 Brasília DF', telefono: '+55 61 3442 9900 · emergenze +55 61 9 8119 3426 · ambasciata.brasilia@esteri.it', web: 'ambbrasilia.esteri.it', stato: 'ufficiale', fonti: ['vs'] },
      { nome: "Consolato Generale d'Italia a Rio de Janeiro", cosa: 'Rio, Paraty e Ilha Grande', indirizzo: 'Av. Presidente Antônio Carlos 40, 7° piano, 20020-010 Rio de Janeiro', telefono: '+55 21 3534 1315 · emergenze +55 21 9 8119 5631 · segreteria.riodejaneiro@esteri.it', web: 'consriodejaneiro.esteri.it', stato: 'ufficiale', fonti: ['vs'] },
      { nome: "Consolato Generale d'Italia a Curitiba", cosa: 'Paraná, quindi Foz do Iguaçu', indirizzo: 'Rua Vicente Machado 2100, 80420-020 Curitiba', telefono: '+55 41 3883 1750 · emergenze +55 41 99997 5058 · segreteria.curitiba@esteri.it', web: 'conscuritiba.esteri.it', stato: 'ufficiale', fonti: ['vs'] },
      { nome: "Consolato d'Italia a Recife", cosa: 'Nordeste: Bahia (Salvador, Chapada) e Maranhão (São Luís, Lençóis Maranhenses)', indirizzo: 'Rua Padre Carapuceiro 706, 13° piano, Boa Viagem, 51010-020 Recife', telefono: '+55 81 3466 4200 · emergenze +55 81 9 9969 1661 · consolato.recife@esteri.it', web: 'consrecife.esteri.it', stato: 'ufficiale', avviso: 'A Salvador (Av. Sete de Setembro 1238) e a São Luís (Av. dos Holandeses 14) ci sono uffici onorari con funzioni limitate.', fonti: ['vs', 'esteri-ldc'] },
    ],
    ospedali: [
      { nome: "Hospital Copa D'Or", cosa: 'Rio, privato, Copacabana', indirizzo: 'Rua Figueiredo de Magalhães 875, Copacabana', telefono: '+55 21 2545 3600', stato: 'ufficiale', fonti: ['uk-medici'] },
      { nome: 'Clínica São Vicente', cosa: 'Rio, privata, Gávea; accettazione emergenze', indirizzo: 'Rua João Borges 204, Gávea', telefono: '+55 21 2529 4422 · emergenze +55 21 2529 4513', stato: 'ufficiale', fonti: ['uk-medici'] },
      { nome: 'Hospital Municipal Miguel Couto', cosa: 'Rio, pubblico, Leblon', indirizzo: 'Rua Mário Ribeiro 117, Leblon', telefono: '+55 21 3111 3844', stato: 'ufficiale', fonti: ['uk-medici'] },
      { nome: 'Hospital Português', cosa: 'Salvador, privato, Barra', indirizzo: 'Av. Princesa Isabel 914, Barra, Salvador', telefono: '+55 71 3203 5555', stato: 'ufficiale', fonti: ['uk-medici'] },
      { nome: 'Hospital Santa Izabel', cosa: 'Salvador, Nazaré', indirizzo: 'Praça Conselheiro Almeida Couto 500, Nazaré, Salvador', telefono: '+55 71 2203 8444', stato: 'ufficiale', fonti: ['uk-medici'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Attrazioni e parchi',
      voci: [
        { nome: 'Trem do Corcovado', cosa: 'Trenino da Cosme Velho al Cristo Redentor', web: 'tremdocorcovado.rio', stato: 'ufficiale', fonti: ['viajenaviagem-cristo'] },
        { nome: 'Parque Bondinho Pão de Açúcar', cosa: 'Funivia, biglietti online', web: 'bondinho.com.br', stato: 'ufficiale', fonti: ['bondinho'] },
        { nome: 'Urbia Cataratas', cosa: 'Biglietti del Parque Nacional do Iguaçu, lato brasiliano', web: 'cataratasdoiguacu.com.br', stato: 'ufficiale', fonti: ['iguacu-br'] },
        { nome: 'Parque Nacional Iguazú', cosa: 'Lato argentino', web: 'iguazuargentina.com', stato: 'ufficiale', fonti: ['iguazu-ar'] },
        { nome: 'Azul', cosa: 'Volo stagionale Salvador-Lençóis e voli interni', web: 'voeazul.com.br', stato: 'non-provato', fonti: [] },
      ],
    },
    {
      gruppo: 'Estensione A: Pantanal (dal viaggio, non verificata qui)',
      nota: 'Da luglio a ottobre, meglio agosto-settembre. Volo per Cuiabá, Transpantaneira fino a Porto Jofre (147 km di sterrato), barche all\'alba e nel pomeriggio per i giaguari. Viaggiare Sicuri chiede di visitare il Pantanal sempre con una guida esperta. Barca con piloteiro intorno a 1.400-1.600 R$ al giorno per 4-6 persone (dato di forum del 2023); pacchetti completi 9.000-13.000 R$ a persona per 3-4 notti.',
      notaFonti: ['vs'],
      voci: [],
    },
    {
      gruppo: 'Estensione B: Amazzonia da Manaus',
      nota: 'Lodge sul Rio Negro con pensione completa da circa 800-1.500 R$ a notte a persona. Il proseguimento in barca Manaus-Tabatinga-Iquitos o Leticia passa per il tratto del Solimões che il Foreign Office sconsiglia (pirati e narcotraffico): in alternativa si vola Manaus-Tabatinga. Ai confini i timbri si fanno prima di imbarcarsi, e il certificato della febbre gialla può essere chiesto.',
      notaFonti: ['fcdo-regioni', 'vs'],
      voci: [
        { nome: 'Teatro Amazonas', cosa: 'Manaus, visite guidate', web: 'cultura.am.gov.br', stato: 'ufficiale', fonti: [] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Voli Italia-Rio, rientro da São Luís', nota: 'con scalo' },
      { voce: 'Voli interni (Rio-Foz, Foz-Salvador, Salvador-São Luís)', costo: '400-1.200 R$ a tratta', nota: 'prenotati in anticipo' },
      { voce: 'Cristo Redentor con la van', costo: 'circa 87 R$' },
      { voce: 'Pão de Açúcar', costo: '205 R$' },
      { voce: 'Bus Rio-Paraty' },
      { voce: 'Escuna a Paraty', costo: '100-150 R$' },
      { voce: 'Van e barca Paraty-Ilha Grande e Ilha Grande-Rio' },
      { voce: 'Parco di Iguazú, lato brasiliano', costo: '134 R$' },
      { voce: 'Parco di Iguazú, lato argentino', costo: '60.000 ARS', nota: 'circa 40 dollari' },
      { voce: 'Parque das Aves', costo: '120 R$', nota: 'tariffa valida fino al 30/6/2027' },
      { voce: 'Macuco Safari (facoltativo)', costo: '450-550 R$' },
      { voce: 'Bus Salvador-Lençóis, andata e ritorno' },
      { voce: 'Chapada, tour di giornata', costo: '150-300 R$', nota: 'più guida e ingressi, per 2 giorni' },
      { voce: 'Van São Luís-Barreirinhas, andata e ritorno' },
      { voce: 'Jardineira nei Lençóis', costo: '100-150 R$', nota: 'a circuito' },
      { voce: 'Barca sul Rio Preguiças' },
      { voce: 'Alloggi, 21 notti' },
      { voce: 'Pasti, taxi e app, SIM' },
    ],
    nota: 'Dal viaggio, a persona in doppia, voli intercontinentali esclusi: economico 350-500 R$ al giorno, medio 700-1.100 R$, alto oltre 1.800 R$. Nomi e prezzi pagati di alloggi e agenzie non sono annotati.',
    cambio: 'Cambio del 2 dicembre 2026: 1 € = 6,07 R$ (BCE). 100 R$ sono circa 16,50 €; i 205 R$ del Pão de Açúcar circa 34 €; il budget medio di 700-1.100 R$ circa 115-180 € al giorno.',
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documenti e soldi', voci: ['Passaporto con 6 mesi di validità e una copia', 'Biglietto di andata e ritorno', 'Polizza con spese mediche illimitate', 'Libretto vaccinale (febbre gialla)', 'Carta di credito e una di riserva tenuta separata', 'Una piccola somma da consegnare in caso di rapina', 'Contanti per isole e barche', 'Questa guida stampata'] },
    { gruppo: 'Mare e lagune', voci: ['Costume e telo leggero', 'Scarpe da scoglio', 'Crema solare alta, cappello, occhiali', 'Borsa stagna per telefono e documenti', 'Mantella per la Garganta', 'Borraccia'] },
    { gruppo: 'Chapada e sentieri', voci: ['Scarpe da trekking', 'Frontale', 'Maschera da snorkeling', 'Felpa per le sere (luglio a Rio e in Chapada)'] },
    { gruppo: 'Salute e tecnica', voci: ['Repellente forte', 'Maniche lunghe leggere', 'Farmaci personali', 'Antidiarroico e sali reidratanti', 'Adattatore per prese N', 'Power bank e mappe offline'] },
  ],
  lingua: {
    nome: 'Portoghese del Brasile',
    pronuncia:
      'Sotto ogni frase c\'è la grafia portoghese; sopra, la pronuncia scritta all\'italiana. In Brasile la «o» finale si legge «u» e la «e» finale «i»; «de» e «te» diventano «gi» e «ci»; «lh» come «gl» di «aglio», «nh» come «gn»; la «r» iniziale e la «rr» sono un\'aspirata di gola; «ão» è una «aum» nasale.',
  },
  frasario: [
    {
      gruppo: 'Saluti e cortesia',
      frasi: [
        { it: 'Buongiorno', loc: 'bom gìa', scritto: 'bom dia' },
        { it: 'Buon pomeriggio · Buonasera', loc: 'bòa tàrgi · bòa nòici', scritto: 'boa tarde · boa noite' },
        { it: 'Ciao', loc: 'òi · tciàu', scritto: 'oi · tchau', nota: 'il primo per salutare, il secondo per andare via' },
        { it: 'Grazie', loc: 'obrigàdu · obrigàda', scritto: 'obrigado · obrigada', nota: 'al maschile se lo dice un uomo, al femminile una donna' },
        { it: 'Prego', loc: 'de nàda', scritto: 'de nada' },
        { it: 'Per favore', loc: 'por favòr', scritto: 'por favor' },
        { it: 'Mi scusi', loc: 'gisculpi', scritto: 'desculpe' },
        { it: 'Parla inglese?', loc: 'vossê fàla inglês?', scritto: 'você fala inglês?' },
      ],
    },
    {
      gruppo: 'Muoversi e comprare',
      frasi: [
        { it: 'Dov\'è…?', loc: 'ondi fìca…?', scritto: 'onde fica…?' },
        { it: 'Quanto costa?', loc: 'quàntu custa?', scritto: 'quanto custa?' },
        { it: 'Un biglietto per…', loc: 'ũa passàgem pàra…', scritto: 'uma passagem para…' },
        { it: 'A che ora parte la barca?', loc: 'a qui òras sài u bàrcu?', scritto: 'a que horas sai o barco?' },
        { it: 'Il conto, per favore', loc: 'a cònta, por favòr', scritto: 'a conta, por favor' },
        { it: 'Posso pagare con la carta?', loc: 'pòssu pagàr nu cartàum?', scritto: 'posso pagar no cartão?' },
        { it: 'Non capisco', loc: 'nàum entèndu', scritto: 'não entendo' },
      ],
    },
    {
      gruppo: 'A tavola',
      frasi: [
        { it: 'Acqua senza gas', loc: 'àgua seim gàs', scritto: 'água sem gás' },
        { it: 'Non piccante', loc: 'seim pimèinta', scritto: 'sem pimenta' },
        { it: 'Piccante (l\'acarajé)', loc: 'quèinci', scritto: 'quente' },
        { it: 'Cocco fresco', loc: 'cocu jelàdu', scritto: 'coco gelado' },
        { it: 'Buonissimo', loc: 'deliciòzu', scritto: 'delicioso' },
      ],
    },
    {
      gruppo: 'Emergenze',
      frasi: [
        { it: 'Aiuto!', loc: 'socòrru!', scritto: 'socorro!' },
        { it: 'Ho bisogno di un medico', loc: 'pressìzu gi um mèdicu', scritto: 'preciso de um médico' },
        { it: 'Ospedale', loc: 'ospitàu', scritto: 'hospital' },
        { it: 'Polizia', loc: 'policìa', scritto: 'polícia' },
        { it: 'Mi hanno rubato il telefono', loc: 'roubàram u meu celulàr', scritto: 'roubaram o meu celular' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'um', scritto: 'um' },
    { it: '2', loc: 'dôis', scritto: 'dois' },
    { it: '3', loc: 'trêis', scritto: 'três' },
    { it: '4', loc: 'quàtru', scritto: 'quatro' },
    { it: '5', loc: 'sìncu', scritto: 'cinco' },
    { it: '10', loc: 'gèis', scritto: 'dez' },
    { it: '20', loc: 'vìnci', scritto: 'vinte' },
    { it: '50', loc: 'sincuèinta', scritto: 'cinquenta' },
    { it: '100', loc: 'sèim', scritto: 'cem' },
    { it: '200', loc: 'duzèntus', scritto: 'duzentos' },
  ],
  pagineSito: [
    { titolo: 'Il viaggio: Brasile in 22 giorni', path: '/viaggi/brasile-itinerario' },
    { titolo: 'Brasile, la scheda del paese', path: '/destinazioni/brasile' },
    { titolo: 'Rio de Janeiro', path: '/destinazioni/brasile/rio-de-janeiro' },
    { titolo: 'Paraty e Ilha Grande', path: '/destinazioni/brasile/costa-verde' },
    { titolo: 'Foz do Iguaçu', path: '/destinazioni/brasile/foz-do-iguacu' },
    { titolo: 'Salvador de Bahia', path: '/destinazioni/brasile/salvador-de-bahia' },
    { titolo: 'Chapada Diamantina', path: '/destinazioni/brasile/chapada-diamantina' },
    { titolo: 'Lençóis Maranhenses', path: '/destinazioni/brasile/lencois-maranhenses' },
    { titolo: 'Pantanal', path: '/destinazioni/brasile/pantanal' },
    { titolo: 'Amazzonia da Manaus', path: '/destinazioni/brasile/amazzonia-manaus' },
  ],
  consultate: 'Consultate il 2 dicembre 2026. Prezzi di parchi, barche e voli cambiano ogni anno: prima di pagare, guarda sempre la fonte ufficiale.',
  nonVerificato: [
    'Tabella ufficiale 2026 del Parque Nacional do Iguaçu: 134 R$ per gli stranieri viene dalla stampa locale (dicembre 2025), una guida 2026 indica 131 R$',
    'Prezzi di escunas a Paraty, jardineiras nei Lençóis, Macuco Safari, tour della Chapada e barche sul Rio Preguiças: dal viaggio, non riverificati',
    'Ingresso gratuito al Parque Nacional dos Lençóis Maranhenses: dalla ricerca del viaggio di ottobre 2026, nessuna pagina ICMBio consultata qui',
    'Taxi a tariffa fissa dal Galeão (122-126 R$) e orari della barca Ilha Grande-terraferma',
    'Frequenze 2026 del volo Azul Salvador-Lençóis',
    'Ospedali a Paraty, Foz do Iguaçu, Lençóis, Barreirinhas e São Luís: l\'elenco britannico copre solo Rio e Salvador',
    'Indirizzo e telefono della polizia turistica di Rio (DEAT)',
    'Prezzi del Pantanal e delle barche sul Rio delle Amazzoni (forum e fonti discordanti)',
    'Nomi degli alloggi, dei ristoranti e delle agenzie: non annotati nel viaggio',
  ],
  fonti: [
    { id: 'vs', titolo: 'Viaggiare Sicuri (Farnesina), scheda Brasile (agg. 19/11/2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/BRA.json' },
    { id: 'fcdo-ingresso', titolo: 'UK Foreign Office, Brazil: entry requirements (agg. 17/11/2026)', url: 'https://www.gov.uk/foreign-travel-advice/brazil/entry-requirements' },
    { id: 'fcdo-sicurezza', titolo: 'UK Foreign Office, Brazil: safety and security', url: 'https://www.gov.uk/foreign-travel-advice/brazil/safety-and-security' },
    { id: 'fcdo-regioni', titolo: 'UK Foreign Office, Brazil: regional risks', url: 'https://www.gov.uk/foreign-travel-advice/brazil/regional-risks' },
    { id: 'fcdo-salute', titolo: 'UK Foreign Office, Brazil: health', url: 'https://www.gov.uk/foreign-travel-advice/brazil/health' },
    { id: 'fcdo-aiuto', titolo: 'UK Foreign Office, Brazil: getting help', url: 'https://www.gov.uk/foreign-travel-advice/brazil/getting-help' },
    { id: 'uk-medici', titolo: 'UK Government, strutture sanitarie in Brasile (agg. 19/03/2025)', url: 'https://www.gov.uk/government/publications/list-of-doctors--2/list-of-doctors-in-brazil' },
    { id: 'esteri-ldc', titolo: 'Ministero degli Esteri, lista degli uffici consolari onorari (luglio 2026)', url: 'https://www.esteri.it/wp-content/uploads/2026/07/LDC_200726.pdf' },
    { id: 'brasilturis-vitem', titolo: 'Brasilturis, visti temporanei digitali per stranieri esenti (08/09/2026)', url: 'https://brasilturis.com.br/2026/09/08/brasil-digitaliza-emissao-de-vistos-temporarios-para-estrangeiros-isentos/' },
    { id: 'cambio', titolo: 'Frankfurter (dati BCE), EUR/BRL 02/12/2026', url: 'https://api.frankfurter.dev/v1/2026-12-02?from=EUR&to=BRL' },
    { id: 'viajenaviagem-cristo', titolo: 'Viaje na Viagem, biglietti per il Cristo Redentor (2026)', url: 'https://www.viajenaviagem.com/ingressos-para-o-cristo-como-comprar/' },
    { id: 'trem-corcovado', titolo: 'Trem do Corcovado, sito ufficiale (2026)', url: 'https://www.tremdocorcovado.rio/' },
    { id: 'parque-aves', titolo: 'Parque das Aves, sito ufficiale (2026)', url: 'https://www.parquedasaves.com.br/' },
    { id: 'bondinho', titolo: 'Travel.com.br, i 114 anni del Bondinho e i prezzi (ottobre 2026)', url: 'https://travel.com.br/novidades/bondinho-pao-de-acucar-114-anos/' },
    { id: 'iguacu-br', titolo: 'Urbia Cataratas, Parque Nacional do Iguaçu', url: 'https://cataratasdoiguacu.com.br/' },
    { id: 'iguazu-ar', titolo: 'Gazeta SP, nuovo prezzo del parco argentino dal giugno 2026', url: 'https://www.gazetasp.com.br/estilo-de-vida/ingresso-cataratas-argentina-reajuste-junho-2026/' },
    { id: 'osm', titolo: 'OpenStreetMap / Nominatim (coordinate)', url: 'https://nominatim.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM su dati OpenStreetMap (distanze e tempi, traffico libero)', url: 'https://router.project-osrm.org' },
  ],
}
