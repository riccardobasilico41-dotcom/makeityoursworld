/**
 * Copertina fotografica per ogni viaggio, in sostituzione del riquadro
 * colorato per continente usato finché non c'erano foto reali disponibili.
 * Overlay additivo (come src/content/viaggi-dati): il markdown resta la
 * fonte del testo, questo file aggiunge solo l'immagine. Se un viaggio non
 * è presente qui, TripCard torna al riquadro a gradiente — nessuna foto
 * inventata o placeholder generico spacciato per reale.
 *
 * Dove possibile si riusano foto già presenti sul sito (stesso Paese, pagina
 * diversa); per i viaggi senza ancora una pagina Paese dedicata si è scelta
 * la cosa più iconica del Paese/della zona raccontata nel viaggio.
 *
 * Le copertine sourced da Wikimedia Commons (licenza libera, verificata per
 * ciascuna) hanno il credito fotografico in `viaggi-copertine-crediti.ts` —
 * obbligatorio per le licenze CC BY/CC BY-SA, tenuto lì per non appesantire
 * questo file con dati che qui non servono per il rendering.
 */

export type CopertinaViaggio = {
  immagine: string
  imageAlt: string
}

export const copertineViaggi: Record<string, CopertinaViaggio> = {
  'capitali-nordiche': {
    immagine: '/images/copertine/capitali-nordiche.jpg',
    imageAlt: 'Nyhavn a Copenaghen, le facciate colorate delle case dei mercanti del XVII secolo sotto un cielo blu intenso',
  },
  'capitali-baltiche': {
    immagine: '/images/copertine/capitali-baltiche.jpg',
    imageAlt: 'La Città Vecchia di Tallinn vista dalla piattaforma panoramica di Patkuli, con la guglia della Chiesa di Sant\'Olaf e le torri delle mura cittadine tra gli alberi autunnali',
  },
  'lofoten-estate-2025': {
    immagine: '/images/norvegia/henningsvaer-punta-riccardo.jpg',
    imageAlt: 'La punta di granito di Henningsvær con lo stadio, le rastrelliere del merluzzo e gli isolotti delle Lofoten nel mare blu',
  },
  'islanda-2023': {
    immagine: '/images/islanda/jokulsarlon-laguna-riccardo.jpg',
    imageAlt: "La laguna glaciale di Jökulsárlón dal drone: iceberg azzurri sull'acqua ferma e la lingua del ghiacciaio in fondo",
  },
  'messico-beach-life': {
    immagine: '/images/messico/chichen-itza-castillo-riccardo.jpg',
    imageAlt: 'El Castillo, la piramide di Kukulcán a Chichén Itzá, di tre quarti sotto le nuvole bianche dello Yucatán',
  },
  'lapponia-svedese-abisko': {
    immagine: '/images/copertine/lapponia-svedese-abisko.jpg',
    imageAlt: "Le vette innevate di Lapporten, la celebre \"porta della Lapponia\", viste oltre il lago ghiacciato di Torneträsk vicino ad Abisko",
  },
  tromso: {
    immagine: '/images/copertine/tromso.jpg',
    imageAlt: 'Vista panoramica di Tromsø dal Fjellheisen, con il ponte cittadino, la Cattedrale Artica e le montagne innevate sullo sfondo',
  },
  'giordania-itinerario': {
    immagine: '/images/giordania/petra-tesoro-cammello-riccardo.jpg',
    imageAlt: 'Primo piano di un cammello bardato davanti alle colonne del Tesoro di Petra, Giordania',
  },
  'sri-lanka-2023': {
    immagine: '/images/sri-lanka/sigiriya-crepuscolo-riccardo.jpg',
    imageAlt: 'La rocca di Sigiriya che emerge blu dalla giungla al crepuscolo, vista da Pidurangala, Sri Lanka',
  },
  'giappone-itinerario': {
    immagine: '/images/giappone/miyajima-torii-tramonto-riccardo.jpg',
    imageAlt: 'Il torii di Miyajima in controluce al tramonto, con le montagne e le nuvole dorate, Giappone',
  },
  thailandia: {
    immagine: '/images/copertine/thailandia-phi-phi-long-tail.jpg',
    imageAlt: 'Barca a coda lunga in una baia turchese tra i faraglioni calcarei del sud della Thailandia',
  },
  'marocco-itinerario': {
    immagine: '/images/marocco/merzouga-carovana-dune-riccardo.jpg',
    imageAlt: 'Una carovana di dromedari a riposo ai piedi di una grande duna nel deserto di Merzouga, Marocco',
  },
  'new-york-itinerario': {
    immagine: '/images/new-york/lower-manhattan-skyline-riccardo.jpg',
    imageAlt: 'Lo skyline di Lower Manhattan con il One World Trade Center visto dall\'acqua, New York',
  },
  'florida-road-trip': {
    immagine: '/images/copertine/florida-key-west-smathers-beach.jpg',
    imageAlt: 'Acqua turchese e palme lungo la costa della Florida',
  },
  'transilvania-express': {
    immagine: '/images/copertine/transilvania-castello-di-bran.jpg',
    imageAlt: 'Il Castello di Bran, il "Castello di Dracula", in Transilvania, Romania',
  },
  'bulgaria-bansko-rila': {
    immagine: '/images/copertine/bulgaria-monastero-di-rila.jpg',
    imageAlt: 'Le arcate a righe colorate del cortile del Monastero di Rila, Bulgaria',
  },
  'costa-rica-itinerario': {
    immagine: '/images/copertine/costa-rica-vulcano-arenal.jpg',
    imageAlt: 'Il vulcano Arenal circondato dalla foresta pluviale, Costa Rica',
  },
  'bolivia-itinerario': {
    immagine: '/images/copertine/bolivia-itinerario.jpg',
    imageAlt: 'L\'Isla Incahuasi, coperta di cactus giganti, in mezzo alla distesa bianca del Salar de Uyuni, Bolivia',
  },
  'cina-classica': {
    immagine: '/images/copertine/cina-classica.jpg',
    imageAlt: 'Le torri di guardia non restaurate della Grande Muraglia Cinese a Jinshanling, tra le montagne',
  },
  'cina-paesaggi': {
    immagine: '/images/copertine/cina-paesaggi.jpg',
    imageAlt: 'I pilastri di arenaria quarzosa del Parco Nazionale di Zhangjiajie avvolti nella foschia, Cina',
  },
  'corea-del-sud-itinerario': {
    immagine: '/images/copertine/corea-del-sud-itinerario.jpg',
    imageAlt: 'Il cartello sul binario della stazione di Dorasan con le distanze da Seoul e Pyongyang, Corea del Sud',
  },
  'malesia-singapore': {
    immagine: '/images/copertine/malesia-singapore.jpg',
    imageAlt: 'La scalinata colorata e la statua dorata di Murugan alle Grotte di Batu, vicino a Kuala Lumpur',
  },
  'borneo-itinerario': {
    immagine: '/images/copertine/borneo-itinerario.jpg',
    imageAlt: "St. John's Peak sul Monte Kinabalu emerge dal mare di nuvole poco prima dell'alba, Borneo",
  },
  'indonesia-itinerario': {
    immagine: '/images/copertine/indonesia-itinerario.jpg',
    imageAlt: 'Le colline vulcaniche e le baie turchesi di Padar Island al tramonto, con alcune barche ancorate nella baia, Parco Nazionale di Komodo, Indonesia',
  },
  'stopover-golfo': {
    immagine: '/images/copertine/stopover-golfo.jpg',
    imageAlt: 'Le imbarcazioni abra tradizionali attraversano il Dubai Creek al tramonto, Emirati Arabi Uniti',
  },
  'arabia-saudita-itinerario': {
    immagine: '/images/copertine/arabia-saudita-itinerario.jpg',
    imageAlt: 'I balconi in legno intagliato (rawashin) di una casa tradizionale ad Al-Balad, la città vecchia di Gedda',
  },
  'dolomiti-roadtrip': {
    immagine: '/images/italia/tre-cime-valle-rienza-riccardo.jpg',
    imageAlt: 'Le Tre Cime di Lavaredo accese dal primo sole in fondo alla valle della Rienza, ancora in ombra, Dolomiti',
  },
  'parigi-5-giorni': {
    immagine: '/images/copertine/parigi-5-giorni.jpg',
    imageAlt: 'La Torre Eiffel vista dal Champ de Mars a Parigi, Francia',
  },
  'normandia-bretagna': {
    immagine: '/images/copertine/normandia-bretagna.jpg',
    imageAlt: "Il Mont-Saint-Michel circondato dall'acqua durante l'alta marea, Normandia",
  },
  'castelli-loira': {
    immagine: '/images/copertine/castelli-loira.jpg',
    imageAlt: 'La scala a doppia elica del Castello di Chambord, Valle della Loira',
  },
  'bordeaux-e-vigneti': {
    immagine: '/images/copertine/bordeaux-e-vigneti.jpg',
    imageAlt: 'Il Miroir d\'eau che riflette la Place de la Bourse a Bordeaux, Francia',
  },
  'rotte-dei-vini-francia': {
    immagine: '/images/copertine/rotte-dei-vini-francia.jpg',
    imageAlt: 'Il villaggio di Riquewihr circondato dai vigneti sulla Route des Vins d\'Alsace, Francia',
  },
  'provenza-camargue': {
    immagine: '/images/copertine/provenza-camargue.jpg',
    imageAlt: "Il Pont du Gard, l'antico acquedotto romano sul fiume Gardon, Provenza",
  },
  'settimana-bianca-francia': {
    immagine: '/images/copertine/settimana-bianca-francia.jpg',
    imageAlt: "La stazione dell'Aiguille du Midi sulla vetta rocciosa sopra Chamonix, Alpi francesi",
  },
  'tour-du-mont-blanc': {
    immagine: '/images/copertine/tour-du-mont-blanc.jpg',
    imageAlt: 'Il massiccio del Monte Bianco innevato visto dal versante italiano sopra Courmayeur',
  },
  'settimana-bianca': {
    immagine: '/images/copertine/settimana-bianca.jpg',
    imageAlt: "Pista da sci appena battuta nel comprensorio dell'Alta Badia, Dolomiti, con le cime innevate sullo sfondo",
  },
  'grandi-citta-italia': {
    immagine: '/images/copertine/grandi-citta-italia.jpg',
    imageAlt: 'Vista esterna del Colosseo di Roma illuminato dalla luce calda del tramonto',
  },
  'sicilia-itinerario': {
    immagine: '/images/copertine/sicilia-itinerario.jpg',
    imageAlt: "Il Teatro Greco di Taormina con la costa ionica e l'Etna innevato sullo sfondo, Sicilia",
  },
  'rotte-dei-vini-itinerario': {
    immagine: '/images/copertine/rotte-dei-vini-itinerario.jpg',
    imageAlt: 'Le colline delle Langhe ricoperte di vigneti dai colori autunnali, Piemonte',
  },
  'roma-4-giorni': {
    immagine: '/images/copertine/roma-4-giorni.jpg',
    imageAlt: "Vista interna del Colosseo di Roma, con gli anelli di arcate e l'ipogeo sotterraneo visibili dall'arena",
  },
  'firenze-3-giorni': {
    immagine: '/images/copertine/firenze-3-giorni.jpg',
    imageAlt: 'La cupola del Brunelleschi del Duomo di Firenze vista dal Campanile di Giotto',
  },
  'milano-e-i-laghi': {
    immagine: '/images/copertine/milano-e-i-laghi.jpg',
    imageAlt: 'Le guglie gotiche in marmo del Duomo di Milano, sormontate da statue',
  },
  'venezia-3-giorni': {
    immagine: '/images/copertine/venezia-3-giorni.jpg',
    imageAlt: 'La facciata ornata della Basilica di San Marco a Venezia, con le cupole dorate e la piazza affollata',
  },
  'torino-2-giorni': {
    immagine: '/images/copertine/torino-2-giorni.jpg',
    imageAlt: 'La cupola e la guglia della Mole Antonelliana che svettano sui tetti di Torino, con le Alpi sullo sfondo',
  },
  'napoli-3-giorni': {
    immagine: '/images/copertine/napoli-3-giorni.jpg',
    imageAlt: "Veduta dall'alto di Castel Sant'Elmo sul rettilineo di Spaccanapoli che taglia il centro storico di Napoli",
  },
  'costiera-e-isole': {
    immagine: '/images/copertine/costiera-e-isole.jpg',
    imageAlt: 'Il Sentiero degli Dei affacciato sulla Costiera Amalfitana con Positano visibile in basso sul mare',
  },
  'eolie-in-vela': {
    immagine: '/images/copertine/eolie-in-vela.jpg',
    imageAlt: 'Colate di lava incandescente che scendono di notte lungo la Sciara del Fuoco sul vulcano di Stromboli, viste dal mare',
  },
  'sicilia-completa': {
    immagine: '/images/copertine/sicilia-completa.jpg',
    imageAlt: 'Il soffitto ligneo a muqarnas della Cappella Palatina di Palermo, decorato con stelle geometriche dipinte',
  },
  'sardegna-due-anime': {
    immagine: '/images/copertine/sardegna-due-anime.jpg',
    imageAlt: 'Il Fungo, celebre roccia di granito rosa modellata dal vento nella zona di Arzachena, Costa Smeralda',
  },
  'isole-siciliane': {
    immagine: '/images/copertine/isole-siciliane.jpg',
    imageAlt: 'La cala turchese di Cala Rossa a Favignana, incorniciata dalle scogliere bianche delle Isole Egadi',
  },
  'costa-azzurra': {
    immagine: '/images/copertine/costa-azzurra.jpg',
    imageAlt: 'Il Sentier du Littoral, il sentiero costiero che corre sulle rocce di Cap d\'Antibes sulla Costa Azzurra',
  },
  'centro-america-itinerario': {
    immagine: '/images/copertine/centro-america-itinerario.jpg',
    imageAlt: 'L\'arco di Santa Catalina ad Antigua Guatemala, con la torre dell\'orologio incorniciata tra le facciate coloniali del centro storico',
  },
  'peru-itinerario': {
    immagine: '/images/peru/machu-picchu-lama-terrazze-riccardo.jpg',
    imageAlt: 'Un lama solitario pascola sui terrazzamenti inca di Machu Picchu avvolti nella nebbia del mattino, Perù',
  },
  'svizzera-alpi-van': {
    immagine: '/images/copertine/svizzera-alpi-van.jpg',
    imageAlt: 'Veduta aerea di Zermatt con il Cervino sullo sfondo, Alpi Vallesane',
  },
  'cracovia-weekend': {
    immagine: '/images/copertine/cracovia-weekend.jpg',
    imageAlt: 'Il Castello di Wawel visto dal fiume Vistola, Cracovia',
  },
  'praga-weekend': {
    immagine: '/images/copertine/praga-weekend.jpg',
    imageAlt: 'Il Castello di Praga e la Cattedrale di San Vito visti dalla collina di Petřín, sopra i tetti rossi di Malá Strana',
  },
  'vienna-weekend': {
    immagine: '/images/copertine/vienna-weekend.jpg',
    imageAlt: 'Lo skyline di Vienna visto dai giardini del Belvedere, con la cupola della Karlskirche e la guglia di Santo Stefano',
  },
  'amsterdam-weekend': {
    immagine: '/images/copertine/amsterdam-weekend.jpg',
    imageAlt: 'Case a schiera con i tipici gable viste da una crociera sui canali di Amsterdam',
  },
  'lisbona-weekend': {
    immagine: '/images/copertine/lisbona-weekend.jpg',
    imageAlt: 'Il quartiere dell\'Alfama con la cupola del Panteão Nacional, visto dal Miradouro de Santa Luzia, Lisbona',
  },
  'budapest-weekend': {
    immagine: '/images/copertine/budapest-weekend.jpg',
    imageAlt: 'Il Parlamento ungherese illuminato di notte lungo il Danubio, con il Castello di Buda e il Ponte delle Catene sullo sfondo',
  },
  'berlino-weekend': {
    immagine: '/images/copertine/berlino-weekend.jpg',
    imageAlt: 'La Porta di Brandeburgo illuminata di notte vista dall\'alto, con la Quadriga sulla sommità e lo skyline di Berlino intorno',
  },
  'andalusia-itinerario': {
    immagine: '/images/copertine/andalusia-itinerario.jpg',
    imageAlt: 'Il Patio de los Arrayanes nei Palazzi Nazaríes dell\'Alhambra di Granada, con la Torre de Comares riflessa nella vasca d\'acqua',
  },
  'spagna-nord-itinerario': {
    immagine: '/images/copertine/spagna-nord-itinerario.jpg',
    imageAlt: 'Panorama della baia della Concha a San Sebastián, visto dal Monte Igueldo',
  },
  'baleari-itinerario': {
    immagine: '/images/copertine/baleari-itinerario.jpg',
    imageAlt: 'Es Vedrà ed Es Vedranell al tramonto, gli scogli al largo della costa sud-ovest di Ibiza',
  },
  'canarie-itinerario': {
    immagine: '/images/copertine/canarie-itinerario.jpg',
    imageAlt: 'I Roques de García e il vulcano Teide sullo sfondo, nel Parco Nazionale del Teide a Tenerife',
  },
  'india-rajasthan-10-giorni': {
    immagine: '/images/india/jaipur-hawa-mahal-facciata-riccardo.jpg',
    imageAlt: 'La facciata rosa dell\'Hawa Mahal di Jaipur, con le finestre a grata e le persiane verdi',
  },
  'india-rajasthan-varanasi': {
    immagine: '/images/india/varanasi-barca-rossa-gange-riccardo.jpg',
    imageAlt: 'Una barca a remi rossa scivola sul Gange davanti ai ghat e ai palazzi di Varanasi',
  },
  'india-sud-taj-mahal': {
    immagine: '/images/copertine/india-sud-taj-mahal.jpg',
    imageAlt: 'Una houseboat di legno e paglia intrecciata sulle backwaters del Kerala, tra le palme da cocco',
  },
  'maldive-guida': {
    immagine: '/images/copertine/maldive-guida.jpg',
    imageAlt: 'Una fila di isole coralline delle Maldive viste dall\'alto, circondate dalle lagune nel blu dell\'oceano',
  },
  'messico-dia-de-los-muertos': {
    immagine: '/images/copertine/messico-dia-de-los-muertos.jpg',
    imageAlt: 'Un altare del Día de Muertos con cempasúchil, papel picado, candele e fotografie dei defunti',
  },
  'messico-cdmx-baja-california': {
    immagine: '/images/copertine/messico-cdmx-baja-california.jpg',
    imageAlt: 'La baia di Balandra vicino a La Paz vista dalla collina, con le montagne del deserto e l\'acqua bassa del Mar di Cortés',
  },
  'brasile-itinerario': {
    immagine: '/images/copertine/brasile-itinerario.jpg',
    imageAlt: 'Le dune bianche e le lagune turchesi dei Lençóis Maranhenses',
  },
  'croazia-itinerario': {
    immagine: '/images/copertine/croazia-itinerario.jpg',
    imageAlt: 'La città vecchia di Dubrovnik vista dall\'alto, con le mura, il porto e i tetti rossi sul mare',
  },
  'egitto-mare-luxor-cairo': {
    immagine: '/images/copertine/egitto-mare-luxor-cairo.jpg',
    imageAlt: 'Una mongolfiera sopra la Valle dei Re all\'alba, sulla riva ovest di Luxor',
  },
  'egitto-completo': {
    immagine: '/images/copertine/egitto-completo.jpg',
    imageAlt: 'Le statue osiriache di Ramses II nella sala interna del tempio grande di Abu Simbel',
  },
  'turchia-itinerario': {
    immagine: '/images/copertine/turchia-itinerario.jpg',
    imageAlt: 'Le valli di tufo della Cappadocia viste dall\'alto da una mongolfiera',
  },
  'filippine-itinerario': {
    immagine: '/images/copertine/filippine-itinerario.jpg',
    imageAlt: 'Isole calcaree e acqua turchese nell\'arcipelago delle Calamian, attorno a Coron',
  },
  'california-road-trip': {
    immagine: '/images/copertine/california-road-trip.jpg',
    imageAlt: 'La Highway 1 che scende verso il ponte di Bixby Creek lungo la costa di Big Sur',
  },
  'montenegro-itinerario': {
    immagine: '/images/copertine/montenegro-itinerario.jpg',
    imageAlt: 'Il faro e la chiesa della Madonna dello Scarpello sull\'isolotto davanti a Perast, nelle Bocche di Cattaro',
  },
  'canada-itinerario': {
    immagine: '/images/copertine/canada-itinerario.jpg',
    imageAlt: 'Le Horseshoe Falls del Niagara viste dal lato canadese, con la nebbia d\'acqua che sale dal salto',
  },
  'giava-bali-gili': {
    immagine: '/images/viaggi/giava-bali-gili/bromo-semeru-alba-commons.jpg',
    imageAlt: 'Il cratere del Bromo che fuma nel Mare di Sabbia alla prima luce, con il Semeru sullo sfondo, visto dal drone',
  },
  'peru-due-settimane': {
    immagine: '/images/peru/machu-picchu-lama-terrazze-riccardo.jpg',
    imageAlt: 'Un lama solitario pascola sui terrazzamenti inca di Machu Picchu nella nebbia del mattino',
  },
  'sumatra-mentawai': {
    immagine: '/images/viaggi/sumatra-mentawai/copertina-siberut-costa.webp',
    imageAlt: 'La costa verde di Siberut vista dal drone: la spiaggia, un pontile di legno e l\'acqua chiara del mare delle Mentawai',
  },
  'londra-cotswolds': {
    immagine: '/images/copertine/londra-cotswolds.webp',
    imageAlt: "Arlington Row a Bibury: i cottage di pietra color miele lungo il sentiero, nelle Cotswolds",
  },
  'scozia-highlands-distillerie': {
    immagine: '/images/copertine/scozia-highlands-distillerie.webp',
    imageAlt: "Il treno a vapore Jacobite sul viadotto di Glenfinnan, tra le colline delle Highlands in autunno",
  },
  'manchester-liverpool-premier-league': {
    immagine: '/images/copertine/manchester-liverpool-premier-league.jpg',
    imageAlt: "Il waterfront di Liverpool dal Mersey: il Royal Liver Building, il Cunard Building e il Museum of Liverpool",
  },
  'brighton-seven-sisters': {
    immagine: '/images/copertine/brighton-seven-sisters.jpg',
    imageAlt: "Le casette dei guardacoste di Seaford Head davanti alle scogliere bianche delle Seven Sisters",
  },
  'irlanda-due-irlande': {
    immagine: '/images/copertine/irlanda-due-irlande.webp',
    imageAlt: "Il ponte di corda di Carrick-a-Rede e l'isolotto sulla costa di Antrim, Irlanda del Nord",
  },
  'bali-nusa-komodo': {
    immagine: '/images/viaggi/bali-nusa-komodo/copertina-padar.webp',
    imageAlt: "Le tre baie di Padar dal belvedere sud, con le colline brulle e il mare del Parco di Komodo",
  },
  'bali-sulawesi-raja-ampat': {
    immagine: '/images/viaggi/bali-sulawesi-raja-ampat/copertina-piaynemo.webp',
    imageAlt: "Gli isolotti carsici di Piaynemo dal belvedere, nel mare turchese di Raja Ampat",
  },
  'indonesia-isola-per-isola': {
    immagine: '/images/viaggi/indonesia-isola-per-isola/copertina-gili-tramonto-riccardo.webp',
    imageAlt: "Un isolotto di sabbia al largo di Lombok in controluce al tramonto, con le barche a bilanciere",
  },
  'marocco-citta-imperiali': {
    immagine: '/images/viaggi/marocco-citta-imperiali/copertina-chefchaouen-tramonto.webp',
    imageAlt: "Chefchaouen al tramonto vista dalla Moschea spagnola, con le case bianche e azzurre ai piedi del Rif",
  },
  'classic-japan': {
    immagine: '/images/viaggi/classic-japan/copertina-fushimi-inari-riccardo.webp',
    imageAlt: "Una volpe di pietra con il bavaglino rosso tra i piccoli torii votivi del Fushimi Inari, a Kyoto",
  },
  'okinawa-estate': {
    immagine: '/images/viaggi/okinawa-estate/copertina-ama-beach-zamami.webp',
    imageAlt: "La spiaggia di Ama a Zamami, con l'acqua trasparente delle isole Kerama",
  },
  'hokkaido-sci-giappone': {
    immagine: '/images/viaggi/hokkaido-sci-giappone/copertina-yotei-niseko.webp',
    imageAlt: "Una pista di Niseko Village con il cono innevato del monte Yōtei di fronte",
  },
  'thailandia-nord': {
    immagine: '/images/viaggi/thailandia-nord/copertina-pai-canyon.webp',
    imageAlt: "Le creste di arenaria del Pai Canyon al tramonto, nel nord della Thailandia",
  },
  'messico-yucatan-completo': {
    immagine: '/images/viaggi/messico-yucatan-completo/copertina-uxmal-indovino-riccardo.webp',
    imageAlt: "La scalinata ripidissima della Piramide dell'Indovino a Uxmal, contro il cielo",
  },
  'messico-island-hopping': {
    immagine: '/images/messico/holbox-riva-riccardo.jpg',
    imageAlt: "L'acqua trasparente sulla riva bianca di Holbox, con le palme e le palapas all'orizzonte",
  },
}
