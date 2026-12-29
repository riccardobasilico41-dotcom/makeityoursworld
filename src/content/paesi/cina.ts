import type { Paese } from '@/lib/types'

// Paese visitato di persona, due volte: i due itinerari collegati (cina-
// classica e cina-paesaggi) rispecchiano quella divisione. Nessun nome di
// hotel, ristorante o operatore è stato inventato. La scheda pratica è la
// parte più delicata tra quelli raccontati qui: in Cina le regole su visto,
// pagamenti, SIM e biglietteria cambiano più in fretta che altrove, e ogni
// voce va riverificata prima di partire.

export const cina: Paese = {
  slug: 'cina',
  nome: 'Cina',
  continente: 'Asia',
  titolo: 'Cina: come organizzarla tra treni, pagamenti e firewall',
  descrizione:
    'È il paese più difficile da organizzare e uno dei più facili da viaggiare, una volta dentro. Le distanze non sono un problema, perché l\'alta velocità le annulla. Il problema è che qui non funziona quasi niente di ciò che si usa per viaggiare altrove: Google, WhatsApp, le carte di credito, i biglietti comprati sul posto. Chi risolve queste cose prima di partire trova un paese enorme, molto sicuro ed economico; chi le rimanda perde i primi tre giorni.',
  periodoMigliore:
    'aprile-maggio e settembre-ottobre. Una precisazione conta più di tutto il resto: la prima settimana di ottobre e quella di Capodanno cinese vanno evitate del tutto, perché si muove tutto il paese insieme.',
  durataConsigliata:
    '14-16 giorni per l\'asse classico Pechino-Xi\'an-Shanghai con Hong Kong e Macao; 16-18 giorni per la Cina dei paesaggi tra Hunan, Sichuan, Yunnan e Guangxi. Metterle insieme in un viaggio solo vuol dire passare metà del tempo in treno.',
  budgetIndicativo:
    'basso per quello che si vede: treni ad alta velocità 40-90 € a tratta, hotel di buon livello 40-70 € a notte fuori da Shanghai e Hong Kong, pasti 4-10 €. Il conto sale con i voli interni sulle tratte lunghe, con gli ingressi ai parchi naturali (Zhangjiajie e Yulong Xueshan costano più di quanto ci si aspetti) e a Hong Kong, che è un altro paese anche nei prezzi.',
  stileViaggio: ['treni ad alta velocità', 'grandi classici', 'paesaggi', 'megalopoli'],
  scheda: {
    documenti:
      'Passaporto con almeno 6 mesi di validità residua. Per i cittadini italiani l\'ingresso è senza visto fino a 30 giorni consecutivi per turismo, in regime di esenzione prorogato fino al 31 dicembre 2028 (chi parte dopo il 2028 deve ricontrollare): gli ingressi multipli sono ammessi e ognuno riapre un nuovo periodo di 30 giorni. Due cose da sapere. Hong Kong e Macao hanno frontiera e controllo passaporti propri, quindi andarci e tornare nella Cina continentale conta come una nuova entrata (anche lì gli italiani non hanno bisogno di visto, fino a 90 giorni sia a Hong Kong sia a Macao). E ogni straniero va registrato presso la polizia entro 24 ore dall\'arrivo: gli hotel lo fanno in automatico al check-in, ma chi dorme in appartamenti privati o da amici deve andarci di persona, e non è una formalità da trascurare. Le regole cambiano spesso: conviene ricontrollarle sul sito dell\'Ambasciata cinese prima di partire.',
    valuta: 'Renminbi o yuan (CNY), spesso indicato come ¥ o RMB. Il cambio in contanti si fa in Bank of China o in aeroporto; fuori dalle grandi città cambiare valuta estera è complicato.',
    pagamenti:
      'È il punto in cui si bloccano più viaggiatori. In Cina i contanti non li usa quasi nessuno: si paga con Alipay o WeChat Pay inquadrando un QR, dal taxi al banco della frutta. Entrambe le app ormai permettono di collegare una carta Visa o Mastercard estera senza conto cinese, ma la verifica dell\'identità va fatta prima di partire, con una connessione stabile e il passaporto a portata di mano: farla una volta atterrati, senza accesso a certi servizi, è molto più difficile. Le carte fisiche si usano solo negli hotel di fascia alta e nei grandi centri commerciali. Per legge i contanti non possono essere rifiutati, ma molti piccoli esercenti non hanno il resto e non sanno che farsene: teneteli come rete di sicurezza, non come metodo principale. Gli ATM che accettano carte estere ci sono (Bank of China e ICBC sono i più affidabili), ma non tutti. Un ultimo dettaglio manda in blocco le app: al momento del pagamento il VPN va spento, perché la differenza tra IP e posizione fa scattare l\'antifrode.',
    connettivita:
      'Il Great Firewall blocca Google in ogni sua forma (ricerca, Gmail, Maps, Drive), WhatsApp, Instagram, Facebook, YouTube, X e buona parte dei siti di informazione occidentali. Le strade sono due. La più semplice è una eSIM estera in roaming, che instrada il traffico fuori dalla Cina e aggira il problema senza fare nulla. L\'altra è una SIM locale (China Mobile, China Unicom): costa meno, si compra col passaporto e passa attraverso il firewall, quindi serve un VPN. Il VPN va installato e provato prima di partire, perché in Cina gli app store non lo offrono e i siti dei fornitori spesso non si raggiungono. Da scaricare comunque prima: mappe offline, un traduttore con fotocamera (inquadrare un menu e leggerlo tradotto è ciò che rende autonomi) e, se si vuole navigare come i locali, Amap o Baidu Maps.',
    salute:
      'Nessuna vaccinazione obbligatoria. L\'acqua del rubinetto non si beve: ovunque, anche negli hotel più semplici, c\'è un bollitore o un erogatore di acqua calda, ed è l\'abitudine locale. Nelle grandi città la sanità è di buon livello, ma gli ospedali pubblici sono caotici e parlano quasi solo cinese; le cliniche internazionali di Pechino e Shanghai sono ottime e costose, quindi l\'assicurazione sanitaria è indispensabile. L\'inquinamento dell\'aria resta un tema nelle città del nord in inverno: molto meno di dieci anni fa, ma non è risolto, e chi ha problemi respiratori farebbe bene a controllare l\'indice AQI giorno per giorno. Quanto all\'altitudine, Shangri-La supera i 3.200 metri e la funivia dello Yulong Xueshan arriva a 4.500: lassù le bombole di ossigeno in vendita all\'ingresso non sono un gadget.',
    sicurezza:
      'Per la criminalità comune è tra i paesi più sicuri al mondo: si cammina di notte ovunque senza pensarci e il borseggio è raro anche nella folla. Il rischio vero sono le truffe agli stranieri, sempre le stesse da vent\'anni e sempre efficaci. C\'è la cerimonia del tè: una coppia di giovani gentilissimi, in ottimo inglese, propone di accompagnarti in una sala da tè e il conto arriva a centinaia di euro. E c\'è la variante dello "studente d\'arte", che invita a visitare una mostra e ti porta in una galleria con prezzi assurdi. Succedono attorno a Tiananmen, sulla Nanjing Road a Shanghai e nelle vie turistiche di Xi\'an, e la regola è una sola: non seguire in un locale chi ti ha fermato per strada. Fotografare installazioni militari, posti di polizia e manifestazioni è un problema serio. Nello Xinjiang e in Tibet, poi, le regole d\'accesso e di controllo sono tutt\'altre rispetto al resto del paese.',
    trasportiInterni:
      'L\'alta velocità è la spina dorsale del viaggio e funziona meglio di qualsiasi rete europea: Pechino-Xi\'an in 4h30, Pechino-Shanghai in 4h30, con treni ogni mezz\'ora. Lo scoglio è la prenotazione. I biglietti si aprono 15 giorni prima della partenza, a un orario che cambia da stazione a stazione (lo indica l\'app 12306), e sulle tratte più richieste finiscono in poche ore. L\'app ufficiale 12306 ha ormai una versione inglese che accetta la registrazione col passaporto e il pagamento con carta estera, ma la verifica dell\'account richiede tempo e va fatta prima. In alternativa Trip.com accetta prenotazioni fino a due mesi prima e le converte in biglietto appena apre la vendita ufficiale, con una commissione: si spende qualcosa in più e si toglie l\'ansia. Il biglietto è elettronico e legato al passaporto, che diventa il titolo di viaggio: lo si appoggia al lettore del tornello e si passa. In stazione servono 30-40 minuti di margine, perché i controlli di sicurezza sono seri e le stazioni sono grandi come aeroporti; i gate chiudono qualche minuto prima della partenza, senza eccezioni. Per le tratte lunghissime, Shanghai-Lijiang per esempio, conviene ancora il volo interno: è economico e frequente.',
    costoVita:
      'Molto più basso di quanto dica la reputazione, tranne a Hong Kong, a Macao e nel centro di Shanghai. Un pasto in un ristorante di quartiere sta sotto i 10 €, la metropolitana costa pochi centesimi, un hotel nuovo e pulito in una città di provincia si trova a 40 €. Pesano gli ingressi ai parchi naturali (Zhangjiajie con le funivie supera facilmente i 60 € a testa) e i biglietti degli spettacoli.',
    lingua:
      'Cinese mandarino. Fuori dagli hotel di fascia alta e dagli uffici turistici l\'inglese quasi non esiste, molto più che in Giappone o in Thailandia: cartelli, menu, biglietterie e app sono in cinese. Si supera con gli strumenti giusti: un traduttore con fotocamera e traduzione vocale, l\'indirizzo dell\'hotel salvato in caratteri cinesi da mostrare al tassista e la disponibilità a farsi capire a gesti. Chi impara a leggere quattro caratteri (entrata, uscita, uomini, donne) si semplifica la giornata.',
    elettricita: '220V, 50Hz. Le prese sono di tipo A (piatte, americane) e di tipo I (australiane), spesso combinate nella stessa presa multipla. La spina italiana piccola a due poli tondi (tipo C) entra nella parte a due fori di molte prese, ma non dappertutto; la spina grande, la tripolare e la Schuko non entrano. Conviene portare un adattatore universale.',
    fusoOrario: 'UTC+8 per tutto il paese, dal confine con l\'Afghanistan a Shanghai: un unico fuso orario per 5.000 chilometri, ed è per questo che a ovest il sole sorge tardissimo. Sono 6 ore avanti rispetto all\'Italia in ora legale, 7 in inverno.',
    clima:
      'È un continente, quindi ci sono tutti i climi. Pechino ha inverni secchi e gelidi ed estati afose. Shanghai è umida tutto l\'anno, con un\'estate pesante e una stagione dei tifoni tra luglio e settembre. Il Sichuan e Chongqing vivono sotto una cappa grigia per gran parte dell\'anno, con estati torride. Lo Yunnan ha il clima migliore del paese, quasi sempre primaverile, ma in quota le notti sono fredde in ogni stagione. Zhangjiajie è spesso nella nebbia: è il suo problema ed è anche il motivo per cui le montagne sembrano quelle di Avatar. Le due finestre buone per quasi tutto il paese sono aprile-maggio e settembre-ottobre.',
    festivita:
      'Due periodi da evitare senza discussioni. Il primo è la Settimana d\'oro della Festa Nazionale, dal 1° al 7 ottobre, quando centinaia di milioni di persone si spostano insieme: treni esauriti con settimane di anticipo, siti presi d\'assalto, prezzi triplicati. Il secondo è il Capodanno cinese (tra fine gennaio e metà febbraio, data mobile), con il chunyun, la più grande migrazione umana annuale del pianeta: bellissimo da vedere, impossibile da attraversare da turista, con metà delle attività chiuse. Anche la Festa del lavoro, nei primi giorni di maggio (nel 2026 dall\'1 al 5), è festiva e affollata. In tutti questi periodi il turismo interno è impressionante e si rischiano ore di coda ovunque, dai treni ai siti più famosi. Fuori da queste date il paese si muove normalmente.',
    emergenze: 'Polizia 110, ambulanza 120, vigili del fuoco 119. L\'Ambasciata d\'Italia è a Pechino, con Consolati generali a Shanghai, Canton, Chongqing e Hong Kong.',
    primaDiPartire: {
      documento: 'Passaporto con almeno 6 mesi di validità residua. Va tenuto sempre con sé per i controlli d\'identità.',
      visto: 'Senza visto fino a 30 giorni per turismo, fino al 31 dicembre 2028; transito senza visto fino a 240 ore. Carta d\'ingresso online. UK: stesse regole.',
      vaccini: 'Febbre gialla obbligatoria da 9 mesi in su se si arriva da paesi a rischio, anche in transito. Consigliate: epatite A e B; encefalite giapponese e tifo secondo il viaggio.',
      prese: '220V. Prese miste per spine piatte a due poli, tonde e a tre poli obliqui: le spine italiane non entrano ovunque, meglio un adattatore universale.',
      sim: 'SIM ricaricabili negli aeroporti internazionali, col passaporto. Da una connessione cinese Google, Gmail, Instagram e YouTube non funzionano.',
      pagamenti: 'Si paga quasi tutto con Alipay e WeChat Pay, collegabili a Visa e Mastercard: conviene attivarli prima di partire. Fuori dalle grandi città carte e bancomat sono rari.',
      lingua: 'Cinese mandarino.',
      frasi: [
        { frase: 'Nǐ hǎo', pronuncia: 'ni hào', significato: 'Ciao, buongiorno' },
        { frase: 'Xièxie', pronuncia: 'scè-scie', significato: 'Grazie' },
        { frase: 'Qǐng', pronuncia: 'cìng', significato: 'Per favore' },
        { frase: 'Duìbuqǐ', pronuncia: 'duèi-bu-ci', significato: 'Mi scusi' },
        { frase: 'Duōshao qián?', pronuncia: 'duo-sciao ciàn', significato: 'Quanto costa?' },
      ],
      avvisi: 'https://www.viaggiaresicuri.it/find-country/country/CHN',
    },
    aggiornatoAl: 'settembre 2026',
  },
  heroImageAlt: 'La Grande Muraglia a Mutianyu che segue il crinale tra le colline boscose a nord di Pechino',
  heroImage: '/images/cina/cina-paese.jpg',
  tripPrincipaleSlug: 'cina-classica',
}
