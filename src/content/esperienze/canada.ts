import type { Esperienza } from '@/lib/types'

// Schede dal viaggio canada-itinerario (src/content/viaggi/80-canada-itinerario.md).
// Ricordi di Rick solo per il Niagara (battello ed elicottero); Mille Isole e Churchill
// sono dichiarate nel testo come tappe non fatte da lui. Le altre schede: giudizio 'da-verificare'.

export const esperienzeCanada: Esperienza[] = [
  {
    slug: 'niagara-voyage-to-the-falls',
    paeseSlug: 'canada',
    destinazioneSlug: 'niagara',
    nome: 'Le cascate del Niagara dal battello',
    localita: 'Niagara Falls, Ontario',
    cosE:
      'Voyage to the Falls, il battello di Niagara City Cruises, risale il fiume dal lato canadese fino al centro del ferro di cavallo delle Horseshoe Falls, dentro la nebbia d\'acqua. Il poncho rosso lo danno a bordo, e ci si bagna comunque.',
    percheFarla:
      'Visto da sotto, il salto fa un altro effetto: rumore, vento, acqua addosso. Le guide lo mettono al primo posto tra le cose da fare a Niagara, e il volo in elicottero è il complemento più citato.',
    durata: 'circa 20 minuti di navigazione, più la coda all\'imbarco',
    periodo: 'da maggio all\'autunno inoltrato, secondo il ghiaccio sul lago Erie: nel 2026 il battello ha aperto il 1° maggio. D\'estate le cascate vengono illuminate la sera',
    costo: '47,95 CAD adulti e 32,95 CAD bambini 3-12 anni, più HST (2026)',
    comePrenotare: 'Biglietti con orario su niagaracitycruises.com, oppure alla biglietteria lungo il fiume. Conviene lasciare l\'auto in hotel e usare le navette WEGO.',
    cosaPortare: 'Sacchetto stagno per il telefono, scarpe che possano bagnarsi.',
    perChiEAdatta: 'Chiunque, bambini compresi.',
    miaEsperienza:
      'Il battello è il modo di vedere le cascate che a noi è piaciuto di più. Abbiamo fatto anche l\'elicottero, molto bello e scenografico, ma se puoi fare una cosa sola prendi il battello: le cascate viste da sotto rendono di più. Se non vuoi bagnarti, però, l\'elicottero è una buona idea.',
    confronti: [
      {
        titolo: 'Battello, elicottero o tunnel?',
        introduzione: 'Tre modi di vedere le stesse cascate, con costi molto diversi.',
        opzioni: [
          {
            nome: 'Voyage to the Falls (battello)',
            sintesi: 'Dal basso, dentro la nebbia del ferro di cavallo.',
            costo: '47,95 CAD più HST',
            durata: 'circa 20 minuti',
            pro: ['L\'effetto più forte', 'Prezzo contenuto'],
            contro: ['Ci si bagna', 'Coda nelle ore centrali d\'estate'],
            perChi: 'Chi può fare una cosa sola.',
          },
          {
            nome: 'Niagara Helicopters',
            sintesi: 'Volo sopra le gole del fiume e i due fronti delle cascate, senza prenotazione.',
            costo: 'dai rivenditori, circa 171 CAD più HST per il volo base (2026)',
            durata: 'circa 9 minuti di volo, 12 con l\'imbarco',
            pro: ['La forma intera delle cascate', 'Non ci si bagna'],
            contro: ['Caro per la durata', 'Vola solo con buona visibilità'],
            perChi: 'Chi ha già fatto il battello o non vuole bagnarsi.',
          },
          {
            nome: 'Journey Behind the Falls',
            sintesi: 'Tunnel nella roccia che portano dietro e accanto alla cascata.',
            costo: 'intorno ai 30 CAD più HST in alta stagione',
            pro: ['Aperto anche quando il battello non va'],
            contro: ['Vista più parziale'],
            perChi: 'Chi passa fuori stagione o aggiunge un\'ora al pomeriggio.',
          },
        ],
        raccomandazione: 'Prima il battello. L\'elicottero solo se resta budget, o per chi non vuole bagnarsi.',
      },
    ],
    giudizio: 'imperdibile',
    alternative: ['Niagara Parkway fino a Niagara-on-the-Lake e alle cantine dell\'icewine'],
    tripSlugs: ['canada-itinerario'],
    imageAlt: 'Il battello di Voyage to the Falls con i passeggeri in poncho rosso dentro la nebbia delle Horseshoe Falls',
  },
  {
    slug: 'crociera-mille-isole',
    paeseSlug: 'canada',
    destinazioneSlug: 'mille-isole',
    nome: 'Crociera tra le Mille Isole',
    localita: 'Gananoque e Rockport, Ontario',
    cosE:
      'Il San Lorenzo, uscendo dal lago Ontario, si spezza in quasi duemila isole e isolotti, molti con una sola casa sopra. Le crociere partono da Gananoque e da Rockport: quelle brevi girano tra le isole canadesi, quelle lunghe arrivano a Heart Island e al Boldt Castle, sul lato americano.',
    percheFarla:
      'È la sosta che quasi tutti gli itinerari tra Toronto e Montréal suggeriscono, e la crociera è il solo modo di vedere davvero l\'arcipelago.',
    durata: 'da 1 a 5 ore secondo la crociera',
    periodo: 'da primavera all\'autunno; d\'estate partenze frequenti, poche in bassa stagione. La luce migliore sul fiume è nel primo pomeriggio',
    comePrenotare:
      'Online sui siti degli operatori di Gananoque e Rockport, che pubblicano orari e prezzi della stagione a inizio anno. Per sbarcare a Boldt Castle servono passaporto e documenti per entrare negli Stati Uniti.',
    cosaPortare: 'Passaporto (alcuni operatori lo chiedono a bordo comunque), giacca a vento.',
    perChiEAdatta: 'Chiunque; è anche una pausa comoda dopo quattro ore di guida da Niagara.',
    giudizio: 'da-verificare',
    alternative: ['Thousand Islands Parkway in auto o in bici, circa 37 km lungo il fiume fino a Brockville'],
    tripSlugs: ['canada-itinerario'],
    imageAlt: 'Una barca da crociera passa davanti a un isolotto con una sola casa tra le Mille Isole del San Lorenzo',
  },
  {
    slug: 'chutes-montmorency-ile-dorleans',
    paeseSlug: 'canada',
    destinazioneSlug: 'quebec',
    nome: 'Le chutes Montmorency e l\'Île d\'Orléans',
    localita: 'A un quarto d\'ora da Québec',
    cosE:
      'Le cascate di Montmorency, alte circa 83 metri, una trentina più delle Horseshoe Falls, si vedono dal ponte sospeso sopra il salto, dalla scala lungo la parete e dalla cabinovia. Subito dopo, il ponte per l\'Île d\'Orléans: un anello di 67 km tra fattorie, chiese di campagna, banchi di frutta e cantine di sidro e cassis.',
    percheFarla: 'È la mezza giornata fuori Québec che compare in quasi tutti gli itinerari, e mette insieme una cascata grande e la campagna più antica del Québec.',
    durata: 'una giornata, oppure due mezze giornate',
    periodo: 'tutto l\'anno per le cascate; l\'Île d\'Orléans è più viva da giugno a ottobre, con la raccolta di fragole e mele. Alle cascate conviene arrivare al mattino',
    costo: 'Parc de la Chute-Montmorency (Sépaq) circa 13,90 CAD per adulto da maggio a ottobre, cabinovia circa 14,95 CAD andata e ritorno, più tasse; parcheggio a pagamento',
    comePrenotare: 'Ingresso e cabinovia sul sito della Sépaq o alla cassa; l\'isola si gira in auto sul Chemin Royal, senza prenotazioni.',
    cosaPortare: 'Una giacca impermeabile per la scala, che passa così vicino al salto che si esce bagnati.',
    perChiEAdatta: 'Chiunque; chi non vuole risalire i 487 gradini usa la cabinovia in un senso.',
    giudizio: 'da-verificare',
    alternative: ['Plaines d\'Abraham e Cittadella di Québec nel pomeriggio', 'Sainte-Anne-de-Beaupré, sulla strada per Charlevoix'],
    tripSlugs: ['canada-itinerario'],
    imageAlt: 'Le chutes Montmorency con il ponte sospeso sopra il salto, vicino a Québec',
  },
  {
    slug: 'balene-tadoussac',
    paeseSlug: 'canada',
    destinazioneSlug: 'charlevoix-tadoussac',
    nome: 'Le balene del San Lorenzo a Tadoussac',
    localita: 'Tadoussac, alla foce del fiordo del Saguenay',
    cosE:
      'Alla foce del Saguenay l\'acqua fredda e profonda richiama le balene dentro il San Lorenzo. Le crociere partono dal porto di Tadoussac: si vedono balenottere, megattere nelle settimane giuste e i beluga, che vivono qui tutto l\'anno.',
    percheFarla:
      'Le guide la indicano come la località di whale watching più nota del Canada. Si sceglie tra barche grandi, stabili e con ponti coperti, e zodiac a pelo d\'acqua che si avvicinano di più.',
    durata: 'circa 3 ore in barca grande, meno in zodiac',
    periodo:
      'da maggio a fine ottobre (per il 2027 Croisières AML indica dall\'8 maggio al 31 ottobre); le balene sono più numerose tra luglio e settembre. Le uscite del mattino trovano spesso il fiume più calmo',
    costo: 'Croisières AML, crociera di circa 3 ore: 139,99 CAD per adulto più tasse, con prezzi che cambiano secondo la data',
    comePrenotare:
      'Online, controllando la meteo: con mare grosso le uscite vengono annullate. Croisières AML offre una seconda crociera gratuita se non si avvistano mammiferi marini.',
    cosaPortare: 'Giacca, cappello e guanti anche ad agosto: l\'acqua è sotto i dieci gradi e il vento taglia.',
    perChiEAdatta: 'Chiunque in barca grande; lo zodiac è per chi non teme di tornare bagnato e infreddolito.',
    giudizio: 'da-verificare',
    alternative: [
      'Balene da terra al Centre d\'interprétation et d\'observation de Cap-de-Bon-Désir, solo d\'estate',
      'Sentiero della Pointe-de-l\'Islet, dove a volte i beluga si vedono da riva',
    ],
    tripSlugs: ['canada-itinerario'],
    imageAlt: 'Il soffio di una balenottera nel San Lorenzo davanti a Tadoussac, con una barca di whale watching',
  },
  {
    slug: 'orsi-polari-churchill',
    paeseSlug: 'canada',
    destinazioneSlug: 'churchill',
    nome: 'Gli orsi polari di Churchill in tundra buggy',
    titoloBreve: 'Orsi polari a Churchill',
    localita: 'Churchill, Manitoba, sulla baia di Hudson',
    cosE:
      'In autunno gli orsi polari si radunano sulla costa ad aspettare che la baia di Hudson ghiacci. Si vedono dai tundra buggy, grandi mezzi su ruote altissime che girano nella Churchill Wildlife Management Area: gli orsi si avvicinano, ma non si scende mai.',
    percheFarla: 'È uno dei pochi posti al mondo dove gli orsi polari si vedono da vicino senza una spedizione artica.',
    durata: 'uscite di circa 8 ore; servono almeno tre notti a Churchill',
    periodo: 'da metà ottobre a metà novembre per gli orsi; luglio e agosto per i beluga, da gennaio a marzo per l\'aurora boreale',
    costo:
      'volo Winnipeg-Churchill andata e ritorno indicativamente 700-1.400 CAD; i pacchetti di più giorni con voli, alloggio e uscite partono da oltre 10.000 USD a persona per l\'autunno 2026',
    comePrenotare:
      'Con molti mesi di anticipo: l\'operatore principale è Frontiers North, e gli alloggi in paese sono pochi. A Churchill non arriva nessuna strada: si vola da Winnipeg o si prende il treno VIA Rail, circa 45 ore.',
    cosaPortare: 'Abbigliamento da inverno vero: giacca, pantaloni imbottiti, scarponi, guanti.',
    perChiEAdatta: 'Chi ha budget e tempo per un\'estensione a parte; gli orsi entrano anche in paese, e non si cammina al buio o fuori dal centro abitato.',
    giudizio: 'da-verificare',
    alternative: ['Uscite estive a Churchill per i beluga nell\'estuario del fiume, molto meno care'],
    tripSlugs: ['canada-itinerario'],
    imageAlt: 'Un orso polare in piedi accanto a un tundra buggy sulla costa della baia di Hudson',
  },
]
