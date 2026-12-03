import type { ContattoGuida, FonteGuida, FraseGuida, Guida, RigaTabella, SezioneTesto } from './types'

/**
 * Guida PDF «India: Varanasi, Ranthambore e il Rajasthan in 19 giorni».
 * Il racconto viene da src/content/viaggi/77-india-rajasthan-varanasi.md e da
 * src/content/viaggi-dati/india-rajasthan-varanasi.ts (titoli dei giorni: quelli
 * attuali del markdown, non quelli vecchi dei crediti foto). Viaggio fatto da Rick
 * a fine febbraio 2026: da lui vengono rotta, treni notturni (2A e 3A presi su 12Go),
 * Taj Mahal due volte, il canter a Ranthambore, hotel e cene di Jaipur, il cibo di
 * strada e il giudizio sull'autista. I ricordi su Shiva e sulla scimmia di Varanasi
 * vengono dalla scheda src/content/destinazioni/india.ts (miaEsperienza e consigli).
 * Le giornate senza ricordi sono in voce di guida.
 *
 * Le parti di Paese (ingresso, e-Visa, soldi, salute, treni IRCTC, sicurezza,
 * galateo nei templi, ambasciata, frasario hindi) sono esportate qui sotto e
 * riusate dalla guida «India: il Rajasthan in 10 giorni».
 * Fonte principale: Viaggiare Sicuri, scheda India (agg. 25/6/2026, in vigore il
 * 2/12/2026); tariffe e-Visa dal listino ufficiale; ingressi dai siti ufficiali e
 * dalla stampa locale, verificati il 2/12/2026.
 * Distanze su strada: OSRM su dati OpenStreetMap; tempi realistici dal viaggio
 * (OSRM a traffico libero in India sottostima molto). Treni e voli: distanza in
 * linea d'aria. Coordinate: OpenStreetMap (Nominatim) e la scheda destinazioni.
 */

/* ------------------------------------------------------------------ */
/* Parti comuni alle guide sull'India                                  */
/* ------------------------------------------------------------------ */

export const fontiIndia: FonteGuida[] = [
  { id: 'vs', titolo: 'Viaggiare Sicuri, scheda India (agg. 25/6/2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/IND.json' },
  { id: 'dsnm', titolo: 'Farnesina, Dove Siamo nel Mondo', url: 'https://www.dovesiamonelmondo.it/' },
  { id: 'evisa', titolo: 'Governo indiano, portale ufficiale e-Visa', url: 'https://indianvisaonline.gov.in/evisa/tvoa.html' },
  { id: 'evisa-tariffe', titolo: 'Governo indiano, tariffe e-Tourist Visa per Paese (in USD)', url: 'https://indianvisaonline.gov.in/evisa/images/Etourist_fee_final.pdf' },
  { id: 'earrival', titolo: 'Governo indiano, e-Arrival Card', url: 'https://indianvisaonline.gov.in/earrival/' },
  { id: 'cambio', titolo: 'Frankfurter (dati BCE), EUR/INR al 2/12/2026', url: 'https://api.frankfurter.dev/v1/2026-12-02?from=EUR&to=INR,USD' },
  { id: 'cdc', titolo: 'CDC, salute in viaggio: India', url: 'https://wwwnc.cdc.gov/travel/destinations/traveler/none/india' },
  { id: 'irctc', titolo: 'IRCTC, prenotazione dei treni indiani', url: 'https://www.irctc.co.in/' },
  { id: 'ntes', titolo: 'Indian Railways, NTES (orari e ritardi in tempo reale)', url: 'https://enquiry.indianrail.gov.in/ntes/' },
  { id: 'seat61', titolo: 'The Man in Seat 61, treni in India (agg. 15/10/2026)', url: 'https://www.seat61.com/India.htm' },
  { id: 'taj', titolo: 'Taj Mahal, sito ufficiale (orari, tariffe, divieti, monumenti di Agra)', url: 'https://www.tajmahal.gov.in/' },
  { id: 'asi-delhi', titolo: 'Delhi Tourism, Tomba di Humayun (tariffe ASI)', url: 'https://www.delhitourism.gov.in/tourist_place/humayun_tomb.html' },
  { id: 'raj-2026', titolo: 'Pink City Post, nuove tariffe dei monumenti del Rajasthan dal 1/1/2026', url: 'https://www.pinkcitypost.com/visiting-jaipurs-heritage-sites-to-cost-more-from-jan-1-what-tourists-should-know/' },
  { id: 'mehrangarh', titolo: 'Mehrangarh, visita e orari', url: 'https://www.mehrangarh.org/visit/' },
  { id: 'mehrangarh-museo', titolo: 'Mehrangarh Museum, biglietti e audioguida', url: 'https://www.mehrangarh.org/visit/mehrangarh-museum/' },
  { id: 'cp-udaipur', titolo: 'City Palace Museum Udaipur, visita', url: 'https://www.citypalacemuseum.org/planyourvisit' },
  { id: 'turismo', titolo: 'Ministero del Turismo indiano, operatori approvati e helpline', url: 'https://tourism.gov.in/' },
  { id: 'osm', titolo: 'OpenStreetMap (coordinate, via Nominatim)', url: 'https://www.openstreetmap.org' },
  { id: 'osrm', titolo: 'OSRM su dati OpenStreetMap (distanze su strada)', url: 'https://router.project-osrm.org' },
]

/** Cambio usato nelle due guide. */
export const cambioIndia =
  'Cambio di riferimento: 1 € = 100,95 INR e 1 € = 1,0856 USD (BCE, 2/12/2026). Per 1.000 rupie conta circa 9,90 €; un e-Visa da 25 USD vale circa 23 €.'

export const ingressoIndia: RigaTabella[] = [
  { voce: 'Passaporto', valore: 'Almeno sei mesi di validità residua dalla data della domanda di e-Visa, con due pagine bianche.', fonti: ['vs'] },
  { voce: 'Visto', valore: 'Obbligatorio. Per turismo si chiede l\'e-Tourist Visa solo sul portale ufficiale indianvisaonline.gov.in, almeno quattro giorni prima dell\'arrivo (meglio due o tre settimane). Vale per entrare in aereo da aeroporti abilitati, fra cui Delhi, Jaipur e Varanasi; l\'uscita è libera da ogni frontiera autorizzata.', fonti: ['vs', 'evisa'] },
  { voce: 'Tariffe e-Visa per gli italiani', valore: '30 giorni: 25 USD (10 USD se si entra tra aprile e giugno). Un anno: 40 USD. Cinque anni: 200 USD. Si aggiunge la commissione bancaria del pagamento online. I siti che chiedono 70-150 USD sono intermediari privati.', fonti: ['evisa-tariffe'] },
  { voce: 'e-Arrival Card', valore: 'Obbligatoria per tutti gli stranieri, gratuita, da compilare online nelle 72 ore prima dell\'arrivo e da mostrare all\'immigrazione. Non sostituisce il visto.', fonti: ['vs', 'earrival'] },
  { voce: 'Al controllo', valore: 'Possono chiedere il biglietto di ritorno e la prova di avere mezzi sufficienti per il soggiorno. Tieni stampata o sul telefono la prenotazione del primo hotel.', fonti: ['vs'] },
  { voce: 'Vietati all\'ingresso', valore: 'Telefoni e dispositivi satellitari o GPS satellitari (confisca e arresto), droni senza permesso, sigarette elettroniche anche per uso personale (fino a un anno di detenzione).', fonti: ['vs'] },
  { voce: 'Contanti', valore: 'Le rupie non si possono portare dentro né fuori dal Paese: si prelevano all\'arrivo. Oltre 5.000 USD in contanti vanno dichiarati in dogana.', fonti: ['vs'] },
  { voce: 'Oggetti antichi', valore: 'Vietato esportare oggetti con più di cento anni e prodotti di animali protetti (avorio, pelli, scialli shahtoosh).', fonti: ['vs'] },
  { voce: 'Dove Siamo nel Mondo', valore: 'Registra il viaggio sul sito della Farnesina o con l\'app Viaggiare Sicuri prima di partire.', fonti: ['vs', 'dsnm'] },
  { voce: 'Assicurazione', valore: 'Polizza sanitaria con spese mediche e rimpatrio aereo: Viaggiare Sicuri la consiglia fortemente.', fonti: ['vs'] },
]

export const saluteIndia: RigaTabella[] = [
  { voce: 'Vaccini obbligatori', valore: 'Solo la febbre gialla, per chi arriva da un Paese a rischio (Africa, America Latina).', fonti: ['vs'] },
  { voce: 'Vaccini consigliati', valore: 'Previo parere medico: epatite A e B, tifo, richiamo dell\'antitetanica, difterite e polio. Antimalarica, encefalite giapponese e meningite solo per lunghi soggiorni rurali nel periodo dei monsoni. Prenota la visita in un centro di medicina dei viaggi qualche settimana prima.', fonti: ['vs', 'cdc'] },
  { voce: 'Rabbia', valore: 'Cani randagi e scimmie nei templi e sui terrazzi degli hotel: dopo un morso o un graffio si va subito in ospedale per la profilassi.', fonti: ['cdc'] },
  { voce: 'Zanzare', valore: 'Dengue, chikungunya e malaria sono endemiche, soprattutto con e dopo il monsone. Repellente all\'alba e al tramonto.', fonti: ['vs'] },
  { voce: 'Acqua e cibo', valore: 'Acqua solo in bottiglie sigillate, niente ghiaccio, niente verdura cruda e frutta che non sbucci da te; il consiglio vale anche nei grandi alberghi. Antidiarroico e sali reidratanti in valigia.', fonti: ['vs'] },
  { voce: 'Aria', valore: 'Delhi ha un inquinamento altissimo, soprattutto d\'inverno: mascherine anti-smog e meno ore all\'aperto. Chi ha asma porta i farmaci.', fonti: ['vs'] },
  { voce: 'Droghe e alcol', valore: 'Pene fino a dieci anni anche per piccole quantità, senza distinzione tra droghe leggere e pesanti. Le regole sull\'alcol cambiano da Stato a Stato, con «dry days» senza vendita; evita gli alcolici a poco prezzo di origine incerta.', fonti: ['vs'] },
]

export const soldiIndia: RigaTabella[] = [
  { voce: 'Valuta', valore: 'Rupia indiana (INR). Il 2 dicembre 2026 1 € valeva 100,95 INR.', fonti: ['vs', 'cambio'] },
  { voce: 'Prelievi', valore: 'Agli sportelli delle grandi banche (SBI, HDFC, ICICI, Axis), spesso con un tetto di 10.000 rupie a prelievo e una commissione locale. Il primo prelievo si fa in aeroporto.' },
  { voce: 'Carte', valore: 'Accettate negli hotel, nei ristoranti di livello, nei negozi a prezzo fisso e per i biglietti online dei monumenti.', fonti: ['vs'] },
  { voce: 'Contanti', valore: 'Per tuk-tuk, barche, mercati, offerte nei templi, scarpe al deposito, bagni e mance. Tieni banconote da 100 e 200: il resto per le 500 è spesso un problema.' },
  { voce: 'Mance', valore: 'Circa il 10% al ristorante se il servizio non è compreso; all\'autista a fine viaggio, se l\'ha meritata; qualcosa alle guide e ai barcaioli.' },
]

export const treniIndia: RigaTabella[] = [
  { voce: 'Dove si prenota', valore: 'Su irctc.co.in, il sito delle ferrovie, con un account per stranieri attivato con un codice via SMS sul numero italiano e pagato con carta internazionale (se il pagamento viene rifiutato, si riprova). In alternativa agenzie online come 12Go, che accettano carte estere senza registrazione e prenotano su IRCTC con un sovrapprezzo.', fonti: ['seat61', 'irctc'] },
  { voce: 'Quando', valore: 'Le prenotazioni normali aprono 60 giorni prima della partenza, giorno del viaggio escluso. I notturni più richiesti finiscono in poche ore: segnati la data e prenota quel giorno.', fonti: ['seat61'] },
  { voce: 'Tatkal', valore: 'La quota dell\'ultimo giorno dal luglio 2025 richiede un account verificato con Aadhaar, il documento indiano: per uno straniero è quasi sempre fuori portata.', fonti: ['seat61'] },
  { voce: 'Quota turisti stranieri', valore: 'Su alcuni treni c\'è un piccolo gruppo di posti per stranieri (Foreign Tourist Quota), spesso solo due o pochi di più, con il passaporto. Utile quando la quota generale è esaurita.', fonti: ['seat61'] },
  { voce: 'WL e RAC', valore: 'Un biglietto WL (lista d\'attesa) non dà il posto: se resta in attesa alla compilazione delle liste, poche ore prima, si annulla da solo con rimborso meno una trattenuta. Con un RAC si sale, ma si divide una cuccetta finché se ne libera una. Lo stato si controlla con il PNR.', fonti: ['seat61'] },
  { voce: 'Classi dei notturni', valore: '1A: scompartimenti chiusi da due o quattro cuccette, pochi posti, cara, non su tutti i treni. 2A: cuccette su due livelli, scompartimenti aperti con tende (su qualche treno non sono tornate). 3A: tre livelli, spesso senza tende, più affollata. Tutte con aria condizionata, lenzuola, coperta e cuscino. SL: senza aria condizionata e senza biancheria.', fonti: ['seat61'] },
  { voce: 'Classi dei diurni', valore: 'CC (chair car) ed EC (executive) sono posti a sedere con aria condizionata, sui treni veloci come Vande Bharat, Shatabdi e Gatimaan.', fonti: ['seat61'] },
  { voce: 'Orari e ritardi', valore: 'Il giorno prima e la mattina della partenza controlla il PNR e il binario su NTES o sull\'app di IRCTC. Tra dicembre e gennaio la nebbia ritarda i notturni anche di molte ore.', fonti: ['ntes'] },
  { voce: 'Bagaglio', valore: 'Una catena o un lucchetto per legare lo zaino sotto la cuccetta; documenti, soldi e telefono addosso anche mentre dormi. La cuccetta alta è più riservata.', fonti: ['seat61'] },
]

export const sicurezzaIndia: RigaTabella[] = [
  { voce: 'L\'hotel «chiuso»', valore: 'La truffa più segnalata: il tassista dice che il tuo hotel è pieno o che la città non è sicura e ti porta in un finto ufficio turistico governativo, che vende viaggi a prezzi esosi. Arriva con l\'hotel già prenotato, usa il taxi prepagato del banco ufficiale e chiama tu l\'hotel per verificare.', fonti: ['vs'] },
  { voce: 'Donne in viaggio', valore: 'Viaggiare Sicuri segnala un aumento delle violenze sessuali, anche verso straniere: massima vigilanza sui mezzi, nei luoghi isolati e dopo il tramonto; meglio non viaggiare da sole. Aiutano vestiti coprenti, la carrozza femminile della metro, i transfer prenotati per gli arrivi notturni.', fonti: ['vs'] },
  { voce: 'Strada', valore: 'Il rischio più concreto. Chiedi all\'autista massima prudenza, niente trasferimenti di notte su strade extraurbane, cintura sempre, anche dietro. Per le tratte lunghe treno o aereo.', fonti: ['vs'] },
  { voce: 'Terrorismo', valore: 'Allerta alta in particolare a Delhi e in Rajasthan, nei luoghi affollati: mercati, stazioni, templi, hotel di catena, aeroporti. Attenzione normale e niente assembramenti politici.', fonti: ['vs'] },
  { voce: 'Zone sconsigliate', valore: 'Confine con il Pakistan in Jammu e Kashmir (salvo il Ladakh) e Punjab, Valle del Kashmir, Manipur, aree della guerriglia naxalita. Nessuna tappa di questa guida è in quelle zone.', fonti: ['vs'] },
  { voce: 'Foto vietate', valore: 'Aeroporti, caserme, ponti e siti strategici. Niente effusioni in pubblico.', fonti: ['vs'] },
  { voce: 'Polizia e aiuto', valore: 'In caso di violenza chiama il 112 o il 100 e avvisa l\'ambasciata. Helpline turistica del Ministero del Turismo, gratuita e attiva giorno e notte: 1800 11 1363.', fonti: ['vs'] },
]

export const galateoIndia: RigaTabella[] = [
  { voce: 'Vestiti', valore: 'Spalle e ginocchia coperte in templi, moschee e palazzi; alle donne una sciarpa leggera serve ovunque, anche per coprire la testa nei gurdwara e in alcune moschee.' },
  { voce: 'Scarpe', valore: 'Si tolgono prima di entrare in templi e moschee, e spesso sui ghat. Calze per i pavimenti di marmo, bollenti a mezzogiorno e gelati all\'alba. Al deposito si lascia qualche rupia.' },
  { voce: 'Cuoio', valore: 'Nei templi giainisti (Ranakpur, Jaisalmer) niente cinture, borse o portafogli di pelle, e niente cibo.' },
  { voce: 'Telefoni', valore: 'Al Kashi Vishwanath di Varanasi telefoni, borse e penne non entrano: si lasciano negli armadietti gratuiti fuori. In molti templi le foto sono vietate all\'interno.' },
  { voce: 'Cremazioni', valore: 'A Manikarnika e Harishchandra si guarda in silenzio, da lontano, senza foto né video.' },
  { voce: 'Animali sacri', valore: 'Rispetto per le mucche e per i simulacri: Viaggiare Sicuri avverte che una mancanza può provocare reazioni anche violente.', fonti: ['vs'] },
  { voce: 'Mano destra', valore: 'Si mangia, si dà e si riceve con la destra.' },
  { voce: 'Persone', valore: 'Chiedi prima di fotografare qualcuno, soprattutto le donne e i bagnanti sui ghat. A un sadhu che posa si lascia una piccola offerta, concordata prima.' },
  { voce: 'Città sacre', valore: 'A Pushkar niente carne, uova e alcol; vicino al Kashi Vishwanath di Varanasi la carne non si trova.' },
]

export const praticoIndia: RigaTabella[] = [
  { voce: 'Fuso', valore: 'UTC+5:30 tutto l\'anno: 4 ore e mezza avanti rispetto all\'Italia in inverno, 3 ore e mezza con l\'ora legale italiana (nel 2027 dal 28 marzo al 31 ottobre).', fonti: ['vs'] },
  { voce: 'SIM ed eSIM', valore: 'I cellulari italiani funzionano bene solo nelle grandi città. SIM Airtel o Jio all\'aeroporto di Delhi con passaporto, visto e una foto (l\'attivazione può richiedere qualche ora), oppure un\'eSIM attivata prima di partire. Segnale debole tra le dune.', fonti: ['vs'] },
  { voce: 'Corrente', valore: '230 V, prese C, D e M. Le spine italiane sottili entrano quasi sempre, le Schuko no: porta un adattatore universale.' },
  { voce: 'Prefissi', valore: 'Dall\'Italia 0091; dall\'India per l\'Italia 0039.' },
  { voce: 'Lingue', valore: 'Hindi e inglese sono le lingue ufficiali; in hotel, stazioni e con gli autisti l\'inglese basta.', fonti: ['vs'] },
]

export const ambasciataIndia: ContattoGuida = {
  nome: 'Ambasciata d\'Italia a New Delhi',
  cosa: 'Competente per Delhi, Uttar Pradesh (Agra, Varanasi) e Rajasthan. Fuori orario, per emergenze, il cellulare di reperibilità.',
  indirizzo: '50-E Chandragupta Marg, Chanakyapuri, New Delhi 110021',
  telefono: '+91 11 2611 4355 · emergenze +91 98101 58737 · ambasciata.newdelhi@esteri.it',
  web: 'ambnewdelhi.esteri.it',
  gps: [28.59116, 77.18233],
  stato: 'ufficiale',
  fonti: ['vs', 'osm'],
}

export const corrispondenteVaranasi: ContattoGuida = {
  nome: 'Corrispondente consolare a Varanasi',
  cosa: 'Punto di riferimento della rete consolare italiana in città, per un primo aiuto.',
  indirizzo: 'B1/128-11 Dumrao Bagh Colony, Assi, Varanasi 221005',
  stato: 'ufficiale',
  avviso: 'I recapiti sono cellulari personali: li trovi sulla scheda India di Viaggiare Sicuri. Per le emergenze vere chiama l\'ambasciata.',
  fonti: ['vs'],
}

export const numeriEmergenzaIndia: RigaTabella[] = [
  { voce: 'Emergenze, numero unico', valore: '112', fonti: ['vs'] },
  { voce: 'Polizia', valore: '100', fonti: ['vs'] },
  { voce: 'Ambulanza', valore: '102 (in molti Stati anche 108)', fonti: ['vs'] },
  { voce: 'Vigili del fuoco', valore: '101', fonti: ['vs'] },
  { voce: 'Helpline turistica (Ministero del Turismo, 24 ore)', valore: '1800 11 1363', fonti: ['vs'] },
  { voce: 'Ambasciata d\'Italia, emergenze', valore: '+91 98101 58737', fonti: ['vs'] },
]

export const ospedaliDelhi: ContattoGuida[] = [
  { nome: 'Max Super Speciality Hospital, Saket', cosa: 'Delhi sud, ospedale privato indicato da Viaggiare Sicuri', indirizzo: '2, Press Enclave Road, Saket, New Delhi 110017', telefono: '+91 11 2651 5050 · emergenze +91 11 4055 4055', web: 'maxhealthcare.in', gps: [28.52763, 77.21164], stato: 'ufficiale', fonti: ['vs', 'osm'] },
  { nome: 'Indraprastha Apollo Hospital', cosa: 'Delhi sud-est, ospedale privato indicato da Viaggiare Sicuri', indirizzo: 'Sarita Vihar, Mathura Road, New Delhi 110076', telefono: '+91 11 7179 1090 · emergenze e ambulanza 1066', web: 'apollohospitals.com', gps: [28.54082, 77.28352], stato: 'ufficiale', fonti: ['vs', 'osm'] },
]

export const ospedaliRajasthan: ContattoGuida[] = [
  { nome: 'Fortis Escorts Hospital, Jaipur', cosa: 'Jaipur, ospedale privato aperto 24 ore', indirizzo: 'Jawahar Lal Nehru Marg, Malviya Nagar, Jaipur 302017', telefono: '+91 141 254 7000 · emergenze +91 141 254 7009', web: 'fortishealthcare.com', gps: [26.84662, 75.80353], stato: 'ufficiale', fonti: ['fortis-jaipur', 'osm'] },
  { nome: 'AIIMS Jodhpur', cosa: 'Jodhpur, ospedale pubblico universitario con pronto soccorso', indirizzo: 'Basni Industrial Area, Phase II, Jodhpur', web: 'aiimsjodhpur.edu.in', gps: [26.23994, 73.00679], stato: 'ufficiale', avviso: 'Telefono del pronto soccorso non verificato: in emergenza chiama il 112.', fonti: ['aiims-jodhpur', 'osm'] },
  { nome: 'GBH American Hospital, Udaipur', cosa: 'Udaipur, ospedale privato', indirizzo: '101 Kothi Bagh, Bhatt Ji Ki Bari, Meera Girls College Road, Udaipur 313001', telefono: '+91 294 353 5000', gps: [24.59155, 73.69639], stato: 'non-provato', avviso: 'Numero da elenchi sanitari, non dal sito dell\'ospedale: riconfermalo.', fonti: ['gbh', 'osm'] },
]

export const linguaIndia = {
  nome: 'Hindi, traslitterato',
  pronuncia: 'Trascrizione semplificata. Le vocali doppie (aa, ee, oo) sono lunghe; «ch» si legge come in «ciao», «j» come in «gelato», «sh» come in «scena»; la «h» dopo una consonante (bh, dh, kh, th) è un soffio leggero, «th» e «dh» non sono inglesi. Si rafforza la cortesia con «ji» dopo il nome o il titolo (bhaiya-ji). In hotel, stazioni e con gli autisti l\'inglese basta.',
}

export const frasiBaseIndia: { gruppo: string; frasi: FraseGuida[] }[] = [
  {
    gruppo: 'Saluti e cortesia',
    frasi: [
      { it: 'Buongiorno, salve', loc: 'namaste', scritto: 'नमस्ते', nota: 'a mani giunte, vale a ogni ora' },
      { it: 'Grazie', loc: 'dhanyavaad · shukriya', scritto: 'धन्यवाद · शुक्रिया', nota: 'la seconda è più colloquiale' },
      { it: 'Per favore', loc: 'kripya', scritto: 'कृपया' },
      { it: 'Mi scusi', loc: 'maaf kijiye', scritto: 'माफ़ कीजिए' },
      { it: 'Sì · No', loc: 'haan · nahin', scritto: 'हाँ · नहीं' },
      { it: 'Va bene, ok', loc: 'theek hai', scritto: 'ठीक है' },
      { it: 'Mi chiamo…', loc: 'mera naam … hai', scritto: 'मेरा नाम … है' },
      { it: 'Fratello · sorella', loc: 'bhaiya · didi', scritto: 'भैया · दीदी', nota: 'per rivolgersi con gentilezza a un venditore o a un autista' },
    ],
  },
  {
    gruppo: 'Muoversi e comprare',
    frasi: [
      { it: 'Dov\'è…?', loc: '… kahaan hai?', scritto: '… कहाँ है?' },
      { it: 'Quanto costa?', loc: 'kitne ka hai?', scritto: 'कितने का है?' },
      { it: 'È troppo caro', loc: 'bahut mahanga hai', scritto: 'बहुत महँगा है' },
      { it: 'No grazie, non mi serve', loc: 'nahin chahiye', scritto: 'नहीं चाहिए', nota: 'la frase più utile del viaggio' },
      { it: 'Biglietto · stazione · treno', loc: 'tikat · steshan · relgaadi', scritto: 'टिकट · स्टेशन · रेलगाड़ी' },
      { it: 'Si fermi qui', loc: 'yahaan rokiye', scritto: 'यहाँ रोकिए' },
      { it: 'Più piano, per favore', loc: 'dheere chaliye', scritto: 'धीरे चलिए', nota: 'all\'autista' },
      { it: 'Sinistra · destra · dritto', loc: 'baayen · daayen · seedha', scritto: 'बाएँ · दाएँ · सीधा' },
    ],
  },
  {
    gruppo: 'Nei templi',
    frasi: [
      { it: 'Posso fare una foto?', loc: 'kya main photo le sakta hoon?', scritto: 'क्या मैं फ़ोटो ले सकता हूँ?', nota: 'una donna dice «sakti hoon»' },
      { it: 'Dove lascio le scarpe?', loc: 'joote kahaan rakhoon?', scritto: 'जूते कहाँ रखूँ?' },
      { it: 'Tempio', loc: 'mandir', scritto: 'मंदिर' },
    ],
  },
  {
    gruppo: 'A tavola',
    frasi: [
      { it: 'Acqua in bottiglia', loc: 'botal ka paani', scritto: 'बोतल का पानी' },
      { it: 'Senza ghiaccio', loc: 'barf nahin', scritto: 'बर्फ़ नहीं' },
      { it: 'Poco piccante', loc: 'kam teekha', scritto: 'कम तीखा', nota: 'o in inglese «less spicy»' },
      { it: 'Vegetariano', loc: 'shaakaahaari', scritto: 'शाकाहारी' },
      { it: 'Tè · yogurt da bere', loc: 'chai · lassi', scritto: 'चाय · लस्सी' },
      { it: 'Il conto, per favore', loc: 'bill dijiye', scritto: 'बिल दीजिए' },
      { it: 'Buonissimo', loc: 'bahut swaadisht', scritto: 'बहुत स्वादिष्ट' },
    ],
  },
  {
    gruppo: 'Emergenze',
    frasi: [
      { it: 'Aiuto!', loc: 'bachaao!', scritto: 'बचाओ!' },
      { it: 'Sto male', loc: 'main beemaar hoon', scritto: 'मैं बीमार हूँ' },
      { it: 'Medico · ospedale', loc: 'daaktar · aspataal', scritto: 'डॉक्टर · अस्पताल' },
      { it: 'Polizia', loc: 'pulis', scritto: 'पुलिस' },
      { it: 'Non mi disturbi', loc: 'mujhe pareshaan mat kijiye', scritto: 'मुझे परेशान मत कीजिए' },
    ],
  },
]

export const numeriHindi: FraseGuida[] = [
  { it: '1', loc: 'ek', scritto: 'एक' },
  { it: '2', loc: 'do', scritto: 'दो' },
  { it: '3', loc: 'teen', scritto: 'तीन' },
  { it: '4', loc: 'chaar', scritto: 'चार' },
  { it: '5', loc: 'paanch', scritto: 'पाँच' },
  { it: '10', loc: 'das', scritto: 'दस' },
  { it: '20', loc: 'bees', scritto: 'बीस' },
  { it: '50', loc: 'pachaas', scritto: 'पचास' },
  { it: '100', loc: 'sau', scritto: 'सौ' },
  { it: '500', loc: 'paanch sau', scritto: 'पाँच सौ' },
  { it: '1000', loc: 'hazaar', scritto: 'हज़ार' },
  { it: '100.000', loc: 'ek laakh', scritto: 'एक लाख', nota: 'i prezzi alti si contano in lakh' },
]

/** Fonti in più usate dalle parti comuni (ospedali). */
export const fontiOspedaliIndia: FonteGuida[] = [
  { id: 'fortis-jaipur', titolo: 'Fortis Healthcare, Fortis Escorts Hospital Jaipur', url: 'https://www.fortishealthcare.com/node/26519' },
  { id: 'aiims-jodhpur', titolo: 'AIIMS Jodhpur, sito ufficiale', url: 'https://www.aiimsjodhpur.edu.in/' },
  { id: 'gbh', titolo: 'Bajaj Finserv Health, GBH American Hospital Udaipur (scheda contatti)', url: 'https://bajajfinservhealth.in/hospitals/udaipur/gbh-american-hospital-panchwati' },
]

/** Sezioni di «Prima di partire» uguali per le due guide. */
export const sezioniPaeseIndia: SezioneTesto[] = [
  { titolo: 'Documenti, visto e ingresso', righe: ingressoIndia },
  { titolo: 'Salute e vaccini', righe: saluteIndia },
  { titolo: 'Soldi, carte e cambio', righe: soldiIndia },
  { titolo: 'Treni: IRCTC, classi e liste d\'attesa', righe: treniIndia },
  { titolo: 'Sicurezza e truffe', righe: sicurezzaIndia },
  { titolo: 'Galateo nei templi', righe: galateoIndia },
  { titolo: 'Telefono, corrente, ora', righe: praticoIndia },
]

/* ------------------------------------------------------------------ */
/* Guida India: Varanasi, Ranthambore e il Rajasthan                   */
/* ------------------------------------------------------------------ */

export const guidaIndiaRajasthanVaranasi: Guida = {
  slug: 'india-rajasthan-varanasi',
  tripSlug: 'india-rajasthan-varanasi',
  paese: 'India',
  titolo: 'India: Varanasi, Ranthambore e il Rajasthan',
  sottotitolo: 'Diciannove giorni da Delhi a Udaipur: due notti in cuccetta, il Gange, il Taj Mahal due volte, le tigri, i forti e il deserto. Treni, ingressi, autista e numeri utili.',
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    'L\'India l\'abbiamo girata così, a fine febbraio 2026: atterrati a Delhi, treno notturno per Varanasi, un altro treno per Agra e da lì un autista fino in fondo al Rajasthan. Le cuccette le abbiamo prese su 12Go, seconda classe la prima notte e terza la seconda, perché la prima era già finita. Non sono così male come pensavamo. Bagni a parte.',
    'L\'autista invece era uno squinternato e non lo consiglio: per questo la guida ha una pagina su come sceglierne uno con criterio. Ci sono anche le tratte con chilometri e tempi, gli ingressi 2026 per stranieri, le regole di IRCTC per prenotare i treni, la chiusura del venerdì del Taj Mahal, ospedali, ambasciata e un frasario hindi.',
    'Ho ricontrollato le regole e i prezzi a dicembre 2026. Il Rajasthan ha raddoppiato o triplicato i biglietti dei suoi monumenti dal 1° gennaio 2026 e Ranthambore li alza del 10% ogni 1° aprile: prima di pagare guarda sempre la fonte.',
  ],
  cosaInPiu: [
    'Una scheda per ogni tappa con chilometri, tempi, coordinate GPS e QR verso il sito',
    'I due treni notturni: orari, classi, IRCTC, 12Go, liste d\'attesa e Tatkal',
    'Il venerdì del Taj Mahal (e del museo di Sarnath) e come incastrare treni e autista',
    'Ingressi 2026 per stranieri e il pass del Rajasthan: perché non conviene',
    'Safari a Ranthambore: gypsy o canter, tariffe 2026, zone assegnate a caso',
    'Come scegliere l\'autista e cosa scrivere nel contratto',
    'Ambasciata, ospedali, numeri di emergenza, frasario hindi in devanagari',
  ],
  tappe: [
    { nome: 'Delhi', gps: [28.6403, 77.2204], giorno: 'G1-2 · G19', etichetta: 'sopra' },
    { nome: 'Varanasi', gps: [25.3066, 83.0103], giorno: 'G3-5', etichetta: 'destra' },
    { nome: 'Agra', gps: [27.175, 78.0421], giorno: 'G6-7', etichetta: 'destra' },
    { nome: 'Fatehpur Sikri', gps: [27.0943, 77.6628], giorno: 'G7', etichetta: 'sotto' },
    { nome: 'Ranthambore', gps: [26.018, 76.3565], giorno: 'G7-9', etichetta: 'destra' },
    { nome: 'Jaipur', gps: [26.9239, 75.8267], giorno: 'G9-11', etichetta: 'sopra' },
    { nome: 'Pushkar', gps: [26.4872, 74.5542], giorno: 'G11-12', etichetta: 'destra' },
    { nome: 'Jodhpur', gps: [26.2972, 73.023], giorno: 'G12-13 · G16', etichetta: 'sopra' },
    { nome: 'Jaisalmer', gps: [26.9127, 70.9126], giorno: 'G15', etichetta: 'sopra' },
    { nome: 'Dune di Khuri', gps: [26.6132, 70.711], giorno: 'G14', etichetta: 'sotto' },
    { nome: 'Ranakpur', gps: [25.1162, 73.4729], giorno: 'G17', etichetta: 'sinistra' },
    { nome: 'Udaipur', gps: [24.5797, 73.684], giorno: 'G17-19', etichetta: 'sotto' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'Arrivo a Delhi, la Vecchia Delhi e il treno notturno per Varanasi',
      paginaSito: '/destinazioni/india/delhi',
      racconto:
        'Siamo arrivati a Delhi e da qui, la sera, abbiamo preso il treno notturno per Varanasi, in cuccetta di seconda classe (2A). Nell\'itinerario il primo giorno serve a riposare qualche ora e a fare un assaggio della Vecchia Delhi in metro: la Jama Masjid fuori dagli orari di preghiera, i vicoli di Chandni Chowk in cyclo-risciò, il mercato delle spezie di Khari Baoli e le parathe fritte di Paranthe Wali Gali, con il rientro prima del buio. Il secondo giorno, la mattina presto, la Tomba di Humayun e il Qutub Minar; chi ha tempo passa dal Gurudwara Bangla Sahib. La sera, con un\'ora di margine, alla stazione di New Delhi.',
      tratte: [
        { da: 'Aeroporto Indira Gandhi T3', a: 'New Delhi (centro)', km: 19, minuti: 25, mezzo: 'metro Airport Express (linea arancione)' },
        { da: 'Tomba di Humayun', a: 'Qutub Minar', km: 12, minuti: 40, mezzo: 'Uber, Ola o taxi' },
        { da: 'New Delhi', a: 'Banaras (Varanasi)', km: 680, minuti: 605, mezzo: 'treno notturno, Shiv Ganga Express (20:05 → 6:10)', nelMioViaggio: 'cuccetta in seconda classe (2A), presa su 12Go' },
      ],
      luoghi: [
        { nome: 'Aeroporto Indira Gandhi (DEL), Terminal 3', gps: [28.55795, 77.08349], nota: 'Al banco del taxi prepagato della polizia, dentro gli arrivi, o con Uber e Ola dalla zona di ritiro segnalata. Chi all\'uscita dice che il tuo hotel è chiuso o pieno cerca una commissione.', fonti: ['vs', 'osm'] },
        { nome: 'Jama Masjid', indirizzo: 'Vecchia Delhi, vicino alla metro Chandni Chowk e Jama Masjid', gps: [28.6507, 77.2334], biglietto: 'Ingresso libero; si paga per telefono e fotocamera e per salire sul minareto', orari: 'Di giorno fino al tramonto, chiusa ai turisti durante le preghiere', nota: 'Coperti e senza scarpe. Dal cortile si vede il Forte Rosso.', fonti: ['osm'] },
        { nome: 'Chandni Chowk, Khari Baoli e Paranthe Wali Gali', gps: [28.65608, 77.23048], orari: 'Negozi più o meno dalle 10 alla sera; la domenica molti chiudono', nota: 'Cyclo-risciò 300-500 rupie a giro, prezzo da fissare prima.', fonti: ['osm'] },
        { nome: 'Tomba di Humayun', indirizzo: 'Mathura Road, Nizamuddin, New Delhi', gps: [28.5933, 77.2507], orari: 'Tutti i giorni dall\'alba al tramonto', biglietto: 'Circa 600 rupie per gli stranieri, un po\' meno online sul portale ASI', fonti: ['asi-delhi'] },
        { nome: 'Qutub Minar', indirizzo: 'Mehrauli, New Delhi', gps: [28.5245, 77.1855], biglietto: 'Circa 600 rupie per gli stranieri, un po\' meno online', nota: 'Il minareto in arenaria del XII secolo e la colonna di ferro.', fonti: [] },
        { nome: 'Gurudwara Bangla Sahib', indirizzo: 'Baba Kharak Singh Marg, Connaught Place', gps: [28.62805, 77.20932], orari: 'Aperto giorno e notte', biglietto: 'Gratuito', nota: 'Testa coperta, scarpe al deposito; al langar, la mensa comunitaria, si mangia gratis.', fonti: ['osm'] },
        { nome: 'Stazione di New Delhi (NDLS)', gps: [28.64028, 77.22041], nota: 'Enorme e affollata: arriva un\'ora prima e cerca il binario sul tabellone. Se qualcuno prima delle scale dice che il treno è cancellato o che la biglietteria per stranieri è chiusa, non è vero: il biglietto elettronico basta.', fonti: ['seat61', 'osm'] },
      ],
      mangiare: [
        { nome: 'Cibo di strada', cosa: 'Di giorno abbiamo sempre mangiato per strada, per tutto il viaggio, con cautela sull\'igiene: siamo sempre stati bene di pancia. Parathe, chaat, kebab intorno alla Jama Masjid.', stato: 'usato', fonti: [] },
        { nome: 'Langar del Gurudwara Bangla Sahib', cosa: 'Pasto vegetariano gratuito, aperto a tutti', gps: [28.62805, 77.20932], stato: 'ufficiale', fonti: ['osm'] },
      ],
      dormire: 'Una notte vicino a una stazione della metro, per arrivare comodi a New Delhi la sera dopo: Karol Bagh o Connaught Place in fascia media, South Delhi per la tranquillità. La seconda notte in treno.',
      nota: 'Il bagaglio grande resta in hotel fino alla sera o in deposito in stazione. Cena prima di salire o un pasto ordinato con l\'e-catering di IRCTC. Il giorno prima controlla il PNR e l\'orario su NTES. In alternativa allo Shiv Ganga c\'è lo Swatantrata Senani Express (circa 21:15 → 8:05, arrivo a Varanasi Junction).',
      costiNoti: ['Humayun e Qutub Minar circa 600 rupie ciascuno', 'Cuccetta con aria condizionata indicativamente 1.000-3.000 rupie secondo classe e data, un po\' di più su 12Go'],
    },
    {
      numero: 3,
      fino: 4,
      titolo: 'Varanasi: i ghat, l\'aarti, la barca all\'alba, Manikarnika e il Kashi Vishwanath',
      paginaSito: '/destinazioni/india/varanasi',
      racconto:
        'Varanasi è stata la prima vera tappa del giro, e ci siamo rimasti tre giorni sul Gange. Si scende dal treno con la luce del mattino; l\'auto si ferma ai margini della città vecchia e gli ultimi metri si fanno a piedi tra i vicoli. Il primo pomeriggio è per la camminata lungo i ghat e la sera per il Ganga Aarti a Dashashwamedh, dai gradini con un\'ora di anticipo o da una barca. Il giorno dopo si parte prima del sole in barca a remi da Assi Ghat, si guarda Manikarnika da lontano e senza foto, e ci si perde nei vicoli fino al Kashi Vishwanath. Il mio ricordo: l\'alba sul Gange in barca è stata una delle cose più forti del viaggio. Varanasi l\'abbiamo girata con Shiva, una guida del posto: raramente ho trovato una persona così gentile e disponibile, è come fare una passeggiata per le vie del tuo paese con un amico.',
      tratte: [
        { da: 'Stazione di Banaras', a: 'Dashashwamedh Ghat', km: 5, minuti: 35, mezzo: 'e-risciò o taxi, ultimo tratto a piedi' },
      ],
      luoghi: [
        { nome: 'Dashashwamedh Ghat, Ganga Aarti', gps: [25.30657, 83.01027], orari: 'Ogni sera al tramonto: verso le 18 in inverno, verso le 19 d\'estate', biglietto: 'Gratuito dai gradini', nota: 'Arriva almeno un\'ora prima. Nella calca lavorano i borseggiatori: borsa davanti.', fonti: ['osm'] },
        { nome: 'Assi Ghat e la barca all\'alba', gps: [25.28904, 83.00697], biglietto: 'Barca a remi privata, un\'ora all\'alba, indicativamente 800-1.500 rupie per la barca', nota: 'Prezzo e durata si fissano prima di salire, per la barca e non a persona. All\'alba ad Assi c\'è anche il Subah-e-Banaras, con canti, yoga e un piccolo aarti.', fonti: ['osm'] },
        { nome: 'Manikarnika Ghat', gps: [25.3109, 83.0141], nota: 'Le pire bruciano giorno e notte. Niente foto né video. La «guida» che ti porta su una terrazza e poi chiede soldi per la legna dei poveri è la truffa più conosciuta della città.', fonti: [] },
        { nome: 'Kashi Vishwanath', gps: [25.3109, 83.0107], biglietto: 'Ingresso libero; ingresso rapido a pagamento (Sugam Darshan) sul sito ufficiale', web: 'shrikashivishwanath.org', nota: 'Telefoni, borse e penne negli armadietti gratuiti fuori. Code lunghe, soprattutto il lunedì. Vestiti coprenti.', fonti: ['kashi'] },
        { nome: 'Città vecchia', gps: [25.309, 83.01], nota: 'Vicoli larghi un metro e mezzo, tempietti, botteghe di seta e banchi di lassi. Le sete «fatte a mano» non sempre lo sono: compra in botteghe consigliate. Dopo il tramonto meglio non girarli da sole.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Botteghe della città vecchia', cosa: 'Lassi denso in vasetto di terracotta, kachori sabzi e jalebi al mattino, tamatar chaat a Godowlia, malaiyo d\'inverno, paan di Banaras dolce dopo cena. Molti locali sui ghat sono vegetariani.', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Noi al Wander Station Varanasi, un hotel sul fiume a Rana Mahal Ghat, a pochi minuti da Dashashwamedh: ok, niente di eccezionale. In generale, sui ghat o nei vicoli appena dietro, tra Assi e Dashashwamedh: guesthouse da circa 1.500 rupie, hotel heritage nelle haveli sul fiume in fascia media e alta. Chiedi il check-in anticipato e qualcuno che venga a prenderti dove si ferma l\'auto. La città nuova (Cantonment) è lontana dal fiume.',
      nota: 'A Varanasi la mia fidanzata è stata morsa da una scimmia sul terrazzo dell\'hotel che dava sul Gange: Shiva ci ha accompagnati in ospedale per la visita e le vaccinazioni. Se succede, vai subito per la profilassi antirabbica, e non tenere cibo in vista sui terrazzi. Niente bagno nel Gange né acqua del fiume, nemmeno «benedetta».',
      costiNoti: ['Barca all\'alba 800-1.500 rupie per la barca', 'Ganga Aarti gratuito'],
    },
    {
      numero: 5,
      titolo: 'Sarnath e il treno notturno per Agra',
      paginaSito: '/destinazioni/india/varanasi',
      racconto:
        'Sarnath, a mezz\'ora da Varanasi, è il luogo del primo sermone del Buddha: lo stupa di Dhamek, le rovine del monastero, i templi di Sri Lanka, Tibet, Thailandia e Giappone e il museo con il capitello dei leoni di Ashoka. Una mattinata tranquilla dopo i ghat. Nel tardo pomeriggio siamo ripartiti in treno, questa volta in terza classe (3A), fino ad Agra: tra seconda e terza non c\'è tantissima differenza. Il bagaglio si lega alla cuccetta con un lucchetto.',
      tratte: [
        { da: 'Dashashwamedh', a: 'Sarnath', km: 10, minuti: 40, mezzo: 'tuk-tuk o auto' },
        { da: 'Sarnath', a: 'Stazione di Varanasi City', km: 8, minuti: 30, mezzo: 'tuk-tuk o auto' },
        { da: 'Varanasi City', a: 'Agra Fort', km: 539, minuti: 840, mezzo: 'treno notturno, Marudhar Express (circa 16:35 → 6:35)', nelMioViaggio: 'cuccetta in terza classe (3A), presa su 12Go' },
      ],
      luoghi: [
        { nome: 'Sarnath, sito archeologico', gps: [25.3808, 83.0245], orari: 'Dall\'alba al tramonto', biglietto: 'Circa 300 rupie per gli stranieri, museo a parte', nota: 'Sito UNESCO dal luglio 2026.', fonti: [] },
        { nome: 'Museo archeologico di Sarnath', indirizzo: 'Dharmapala Road, Sarnath', gps: [25.37948, 83.02354], orari: '10-17, chiuso il venerdì', nota: 'Senza il museo manca il pezzo più bello: se il giorno cade di venerdì, invertilo con il precedente.', fonti: ['osm'] },
        { nome: 'Stazione di Varanasi City', gps: [25.33434, 83.01428], nota: 'Il Marudhar parte da Varanasi City, non dalla Junction. I tre Marudhar (14853, 14863, 14865) circolano in giorni diversi: verifica su NTES con la data.', fonti: ['seat61', 'ntes', 'osm'] },
      ],
      mangiare: [],
      dormire: 'In treno, in cuccetta.',
      costiNoti: ['Sarnath circa 300 rupie, museo a parte'],
    },
    {
      numero: 6,
      titolo: 'Agra: il Forte, il «piccolo Taj» e il Taj Mahal al tramonto',
      paginaSito: '/destinazioni/india/agra',
      racconto:
        'Si arriva ad Agra al mattino: doccia e colazione in hotel, poi il Forte di Agra e l\'Itimad-ud-Daulah, il mausoleo intarsiato quasi sempre tranquillo. Il Taj Mahal l\'abbiamo visto due volte: al tramonto il primo giorno e all\'alba il giorno dopo. Il complesso chiude mezz\'ora prima del tramonto, quindi si entra con un paio d\'ore di margine. Ai controlli ci sono file: portate il minimo indispensabile e, se potete, niente zainetti. La sera è il momento giusto per incontrare l\'autista e ripassare insieme programma, tappe e cosa è incluso nel prezzo.',
      tratte: [
        { da: 'Stazione di Agra Fort', a: 'Taj Ganj', km: 4, minuti: 15, mezzo: 'tuk-tuk o taxi' },
      ],
      luoghi: [
        { nome: 'Taj Mahal', indirizzo: 'Taj East Gate Road, Taj Ganj, Agra', gps: [27.17501, 78.0421], orari: 'Da mezz\'ora prima dell\'alba a mezz\'ora prima del tramonto; chiuso il venerdì', biglietto: '1.100 rupie per gli stranieri più 200 per l\'interno del mausoleo; 50 rupie in meno online. Gratis sotto i 15 anni. Un biglietto per ogni ingresso.', web: 'tajmahal.gov.in', nota: 'Vietati cibo, droni e treppiedi senza permesso ASI. Le visite notturne ci sono solo nelle cinque notti intorno alla luna piena.', fonti: ['taj', 'osm'] },
        { nome: 'Forte di Agra', gps: [27.1795, 78.0211], orari: 'Dall\'alba al tramonto', biglietto: '650 rupie per gli stranieri (600 il venerdì o dopo aver visitato il Taj nello stesso giorno)', fonti: ['taj'] },
        { nome: 'Itimad-ud-Daulah', gps: [27.19278, 78.03144], orari: 'Dall\'alba al tramonto', biglietto: '310 rupie per gli stranieri (300 il venerdì o dopo il Taj)', fonti: ['taj', 'osm'] },
        { nome: 'Mehtab Bagh', gps: [27.17905, 78.04208], orari: 'Dall\'alba al tramonto', biglietto: '300 rupie per gli stranieri', nota: 'Il giardino moghul sulla riva opposta della Yamuna, fuori dal complesso: il Taj si vede di fronte fino al tramonto vero. La soluzione se il giorno di Agra cade di venerdì.', fonti: ['taj', 'osm'] },
      ],
      mangiare: [
        { nome: 'Cucina di Agra', cosa: 'Mughlai (biryani, korma, kebab) e il petha, il dolce di zucca candita. Meglio i locali pieni di famiglie indiane di quelli turistici vicino al Taj.', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Taj Ganj o Fatehabad Road, a piedi dall\'ingresso est del Taj.',
      nota: 'Il venerdì il Taj è chiuso per la preghiera di mezzogiorno nella moschea del complesso. Se il Giorno 6 cade di venerdì, il tramonto si guarda da Mehtab Bagh e si entra solo all\'alba del Giorno 7; se è il Giorno 7, resta la visita al tramonto del Giorno 6. Prima di fissare treni e autista guarda il calendario.',
      costiNoti: ['Taj Mahal 1.100 + 200 rupie a ingresso', 'Forte di Agra 650 rupie'],
    },
    {
      numero: 7,
      titolo: 'Il Taj Mahal all\'alba e la strada per Ranthambore',
      paginaSito: '/destinazioni/india/agra',
      racconto:
        'Ai cancelli del Taj Mahal si arriva mezz\'ora prima dell\'alba, con il biglietto sul telefono. La prima ora è quella giusta: il marmo passa dal grigio al rosa al bianco e si sale sulla piattaforma senza calca. Dopo colazione si parte con l\'autista verso sud-ovest, con una sosta a Fatehpur Sikri, la capitale abbandonata di Akbar: palazzi in arenaria rossa e la grande moschea con il Buland Darwaza. Bastano un paio d\'ore. Nel tardo pomeriggio si arriva a Sawai Madhopur, alle porte di Ranthambore, in tempo per confermare l\'orario di ritiro del safari.',
      tratte: [
        { da: 'Taj Mahal', a: 'Fatehpur Sikri', km: 41, minuti: 60 },
        { da: 'Fatehpur Sikri', a: 'Sawai Madhopur', km: 246, minuti: 270, nelMioViaggio: 'con l\'autista; da Agra 5-6 ore con la sosta' },
      ],
      luoghi: [
        { nome: 'Fatehpur Sikri e Buland Darwaza', gps: [27.09431, 77.66279], orari: 'Dall\'alba al tramonto', biglietto: '610 rupie per gli stranieri (600 il venerdì o dopo il Taj)', nota: 'Intorno alla moschea venditori e «guide» insistenti: basta un no fermo. Una guida, se serve, si prende all\'ingresso ufficiale.', fonti: ['taj', 'osm'] },
      ],
      mangiare: [
        { nome: 'Lungo la strada', cosa: 'L\'autista si ferma spesso nei ristoranti «per turisti», dove mangia gratis. Si può chiedere un dhaba normale.', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Lodge e hotel lungo la strada del parco a Sawai Madhopur, molti con il ritiro per i safari compreso.',
      costiNoti: ['Secondo biglietto del Taj 1.100 + 200 rupie', 'Fatehpur Sikri 610 rupie'],
    },
    {
      numero: 8,
      fino: 9,
      titolo: 'Ranthambore: i safari tra le tigri e la strada per Jaipur',
      paginaSito: '/destinazioni/india/ranthambore',
      racconto:
        'A Ranthambore si entra solo con i safari ufficiali, in due turni al giorno, sulla gypsy (jeep da 6 posti) o sul canter (camion scoperto da una ventina di posti). Ci siamo mossi tardi con la prenotazione e ci è toccato il canter, ma siamo stati fortunati lo stesso: in un solo safari del mattino abbiamo visto tre tigri, e anche due orsetti che correvano. Conviene fare almeno due safari, perché le zone sono assegnate a caso il giorno stesso. Il secondo giorno, dopo l\'ultimo safari o la salita al forte con il tempio di Ganesh, si parte entro fine mattinata per Jaipur.',
      tratte: [
        { da: 'Sawai Madhopur', a: 'Jaipur', km: 159, minuti: 225, nelMioViaggio: 'con l\'autista, 3 ore e mezza-4' },
      ],
      luoghi: [
        { nome: 'Parco nazionale di Ranthambore, safari', biglietto: 'Stranieri, dal 1° aprile 2026: 3.025 rupie a persona in gypsy, 2.400 in canter (indiani 1.612 e 987). Le tariffe salgono del 10% ogni 1° aprile.', web: 'fmdss.forest.rajasthan.gov.in', orari: 'Due turni, all\'alba e nel pomeriggio, con orari che cambiano di mese in mese. Zone 1-5 chiuse dal 1° luglio al 30 settembre.', nota: 'Si prenota con il documento d\'identità, da portare al safari. Colori neutri e una giacca per il freddo del mattino.', fonti: ['ranth-tariffe', 'ranth-portale'] },
        { nome: 'Forte di Ranthambore e tempio di Trinetra Ganesh', gps: [26.0203, 76.455], biglietto: 'Tempio a ingresso libero', nota: 'Patrimonio UNESCO tra i forti di collina del Rajasthan. Salita tutta a gradini, da fare presto. Le scimmie strappano il cibo di mano.', fonti: [] },
        { nome: 'Stazione di Sawai Madhopur', gps: [26.018, 76.35647], nota: 'Le pareti della stazione sono dipinte con gli animali del parco.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Prima notte a Sawai Madhopur. Seconda notte a Jaipur: a Jaipur abbiamo dormito al Jaipur Heritage Palace, clamoroso: costa poco, ha un servizio super attento e la colazione, nella struttura gemella, è esagerata. In generale, haveli e hotel heritage nella città vecchia o a Bani Park.',
      costiNoti: ['Safari: gypsy 3.025 rupie, canter 2.400 rupie a persona (stranieri, 2026-27)'],
    },
    {
      numero: 10,
      titolo: 'Jaipur, la città rosa e il Forte di Amber',
      paginaSito: '/destinazioni/india/jaipur',
      racconto:
        'Al Forte di Amber si arriva all\'apertura, salendo a piedi lungo la rampa, per la Sala degli specchi e le terrazze sul lago. Poi il Jal Mahal dalla riva e il pozzo di Panna Meena. Nel pomeriggio la città vecchia: Hawa Mahal, City Palace e Jantar Mantar; il tramonto dal Forte di Nahargarh. Come cene abbiamo fatto cene da maharaja: al Jamavar del The Leela Palace, costoso e con deposito alla prenotazione ma merita tutto, e al 1135 AD dentro il Forte di Amber, molto buono e in una location super suggestiva. Lì alla fine ci hanno invitati a vedere la sala privata dei maharaja, all\'ultimo piano.',
      tratte: [
        { da: 'Jaipur, città vecchia', a: 'Forte di Amber', km: 9, minuti: 30, mezzo: 'auto o tuk-tuk' },
      ],
      luoghi: [
        { nome: 'Forte di Amber', gps: [26.9855, 75.8513], orari: 'Tutti i giorni dalle 8 alle 17:30 circa', biglietto: '1.000 rupie per gli stranieri dal 1° gennaio 2026', pass: 'incluso', nota: 'La salita a dorso d\'elefante è sconsigliata dalle associazioni per il benessere animale: meglio a piedi.', fonti: ['raj-2026'] },
        { nome: 'Hawa Mahal', gps: [26.9239, 75.8267], biglietto: '600 rupie per gli stranieri', pass: 'incluso', nota: 'La foto migliore della facciata è dai caffè sui tetti di fronte.', fonti: ['raj-2026'] },
        { nome: 'Jantar Mantar', gps: [26.9248, 75.8246], biglietto: '600 rupie per gli stranieri', pass: 'incluso', fonti: ['raj-2026'] },
        { nome: 'City Palace di Jaipur', gps: [26.9258, 75.8237], orari: '9:30-18:30', biglietto: 'Circa 700 rupie per gli stranieri (museo); privato, fuori dai biglietti statali', web: 'citypalace.org', pass: 'non incluso', fonti: ['cp-jaipur'] },
        { nome: 'Forte di Nahargarh', gps: [26.9373, 75.8155], biglietto: '600 rupie per gli stranieri', pass: 'incluso', nota: 'Per il tramonto sopra la città.', fonti: ['raj-2026'] },
      ],
      mangiare: [
        { nome: 'Jamavar, The Leela Palace Jaipur', cosa: 'Ristorante indiano dell\'hotel; costoso, prenotazione con deposito', web: 'theleela.com/the-leela-palace-jaipur/restaurants/jamavar', stato: 'usato', fonti: ['jamavar'] },
        { nome: '1135 AD, Forte di Amber', cosa: 'Ristorante dentro il forte (Jaleb Chowk); cena con vista e, nel nostro caso, la visita alla sala privata dei maharaja', gps: [26.9855, 75.8513], stato: 'usato', avviso: 'Nessun sito ufficiale trovato: prenota tramite l\'hotel.', fonti: [] },
      ],
      dormire: 'Jaipur Heritage Palace, come la notte prima.',
      nota: 'Nessuno vende gemme da rivendere in Italia con guadagno: è una truffa nota da decenni.',
      costiNoti: ['Amber 1.000, Hawa Mahal, Jantar Mantar e Nahargarh 600 ciascuno, City Palace circa 700 rupie'],
    },
    {
      numero: 11,
      titolo: 'Jaipur: i bazar e la strada per Pushkar',
      paginaSito: '/destinazioni/india/pushkar',
      racconto:
        'La mattina è per i bazar sotto i portici rosa, quando la città è ancora fresca: Johari Bazar per gioielli e tessuti, Bapu Bazar per le scarpe ricamate, una bottega di stampa a blocchi. Si contratta sempre. Dopo pranzo si parte per Pushkar, in tempo per il tramonto sui ghat del lago sacro. È una cittadina vegetariana, raccolta intorno al lago: l\'auto resta ai margini, sui ghat si sale scalzi.',
      tratte: [
        { da: 'Jaipur', a: 'Pushkar', km: 148, minuti: 180, nelMioViaggio: 'con l\'autista, circa 3 ore' },
      ],
      luoghi: [
        { nome: 'Johari Bazar e Bapu Bazar', gps: [26.9196, 75.8267], orari: 'Più o meno dalle 10-11 alle 20; alcuni negozi chiudono la domenica', nota: 'Chi ti accompagna in «una cooperativa» o in fabbrica di solito prende una commissione.', fonti: [] },
        { nome: 'Lago sacro e ghat di Pushkar', gps: [26.48722, 74.55417], biglietto: 'Gratuito', nota: 'Il fiore «in regalo» per la puja è seguito dalla richiesta di una donazione: si rifiuta con gentilezza. Chiedi prima di fotografare i bagnanti.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Pushkar', cosa: 'Thali vegetariano e malpua, i dolci fritti del posto. Niente carne, uova e alcol in città.', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Guesthouse con terrazza sul lago. Durante la fiera dei cammelli, intorno alla luna piena di Kartik, prezzi moltiplicati e prenotazione con mesi di anticipo.',
    },
    {
      numero: 12,
      titolo: 'Pushkar all\'alba e la strada per Jodhpur',
      paginaSito: '/destinazioni/india/jodhpur',
      racconto:
        'Al tempio di Savitri, sulla collina, si sale a piedi (circa tre quarti d\'ora di gradini, con la torcia del telefono) o in funivia per l\'alba sul lago e sul deserto. Poi il tempio di Brahma, uno dei pochissimi dedicati al dio creatore, e un\'ultima passeggiata nel bazar. Nel primo pomeriggio si parte per Jodhpur e si arriva per il tramonto: l\'auto si ferma ai margini della città vecchia e si finisce a piedi o in tuk-tuk. La prima sera basta la terrazza della haveli, quando la parete del Mehrangarh si accende di arancione.',
      tratte: [
        { da: 'Pushkar', a: 'Jodhpur', km: 215, minuti: 270, nelMioViaggio: 'con l\'autista, 4-5 ore' },
      ],
      luoghi: [
        { nome: 'Tempio di Savitri', gps: [26.48596, 74.54606], biglietto: 'Funivia a pagamento', nota: 'Scendi prima che il sole scaldi.', fonti: [] },
        { nome: 'Tempio di Brahma', gps: [26.48732, 74.54893], orari: 'Dalla mattina presto alla sera, con una pausa a metà giornata', biglietto: 'Ingresso libero', nota: 'Scarpe, borse e telefoni si lasciano all\'ingresso.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Haveli sotto il forte, nella zona del Ghanta Ghar o di Navchokiya.',
    },
    {
      numero: 13,
      titolo: 'Jodhpur: Mehrangarh e la città blu',
      paginaSito: '/destinazioni/india/jodhpur',
      racconto:
        'Il Forte di Mehrangarh si visita all\'apertura, con l\'audioguida inclusa nel biglietto per gli stranieri: palazzi in arenaria traforata, il museo di armi, palanchini e miniature, sette porte con le impronte delle mani delle regine. Servono almeno tre ore. Si scende a piedi fino al cenotafio di Jaswant Thada. Il pomeriggio è per i vicoli blu di Navchokiya e Brahmpuri, fino al pozzo a gradini di Toorji ka Jhalra; la sera il Ghanta Ghar con il mercato di Sardar e un makhaniya lassi.',
      tratte: [],
      senzaStrada: 'Giornata a piedi tra il forte e la città vecchia; tuk-tuk per salire al forte.',
      luoghi: [
        { nome: 'Forte di Mehrangarh', gps: [26.29806, 73.01889], orari: 'Museo tutti i giorni 9-17', biglietto: '800 rupie per gli stranieri, audioguida compresa', web: 'mehrangarh.org', pass: 'non incluso', nota: 'Gestito da un trust privato. La zipline sulle mura si paga a parte.', fonti: ['mehrangarh', 'mehrangarh-museo'] },
        { nome: 'Jaswant Thada', gps: [26.30389, 73.02528], orari: '9-17', biglietto: 'Biglietto a parte', web: 'mehrangarh.org', fonti: ['mehrangarh'] },
        { nome: 'Toorji ka Jhalra e Ghanta Ghar', gps: [26.29715, 73.02301], biglietto: 'Gratuito', nota: 'I vicoli blu sono case abitate: si fotografa con discrezione. Scalinate ovunque, niente trolley.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Jodhpur', cosa: 'Mirchi bada, pyaaz kachori e makhaniya lassi, il lassi denso e speziato della città', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Haveli sotto il forte, Ghanta Ghar o Navchokiya.',
    },
    {
      numero: 14,
      titolo: 'Verso Jaisalmer e la notte nel deserto del Thar',
      paginaSito: '/destinazioni/india/jaisalmer',
      racconto:
        'Ci siamo arrivati da Jodhpur con l\'autista: una notte in campo tendato tra le dune del Thar e il giorno dopo la città d\'oro. Il trasferimento è il più lungo del viaggio. Il bagaglio grande si lascia in hotel a Jaisalmer e nel pomeriggio si va alle dune: noi abbiamo dormito a Khuri, più piccola e tranquilla di Sam. Cammello al tramonto, cena intorno al fuoco con la musica dei Manganiyar e un cielo con pochissima luce artificiale.',
      tratte: [
        { da: 'Jodhpur', a: 'Jaisalmer', km: 280, minuti: 300, nelMioViaggio: 'con l\'autista, circa 5 ore' },
        { da: 'Jaisalmer', a: 'Dune di Khuri', km: 49, minuti: 60, mezzo: 'jeep del campo o autista' },
      ],
      luoghi: [
        { nome: 'Dune di Khuri', gps: [26.6132, 70.711], biglietto: 'Campo con cena, colazione e cammello indicativamente 3.000-8.000 rupie a persona', nota: 'Dove abbiamo dormito noi: più piccola e tranquilla di Sam (circa 46 km da Jaisalmer), che ha le dune più spettacolari ma anche decine di campi e jeep.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Campi tendati', cosa: 'Cena a buffet con la cucina del Thar: legumi secchi, ker sangri, bajra roti', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Campo tendato a Khuri, come noi, o a Sam: scegli tu, con recensioni recenti e un trattamento degli animali dichiarato, invece di lasciarlo scegliere all\'autista.',
      nota: 'Di notte nel deserto, tra dicembre e gennaio, si va sotto i 5 °C: servono vestiti caldi. La sabbia entra ovunque: una busta per l\'elettronica.',
      costiNoti: ['Campo tendato 3.000-8.000 rupie a persona'],
    },
    {
      numero: 15,
      titolo: 'Jaisalmer, la città d\'oro',
      paginaSito: '/destinazioni/india/jaisalmer',
      racconto:
        'Si rientra presto dalle dune e si sale subito al Forte di Jaisalmer, in arenaria gialla e ancora abitato, perché i templi giainisti accolgono i non giainisti solo la mattina. Poi il palazzo reale e i bastioni. Nel primo pomeriggio, dopo una pausa, le haveli di Patwon e di Nathmal, palazzi di mercanti scolpiti come merletti. Al tramonto i bastioni o il lago di Gadisar, la sera una terrazza con il forte illuminato.',
      tratte: [
        { da: 'Dune di Khuri', a: 'Jaisalmer', km: 49, minuti: 60, mezzo: 'jeep del campo o autista' },
      ],
      luoghi: [
        { nome: 'Forte di Jaisalmer', gps: [26.9127, 70.9126], biglietto: 'Ingresso libero alle mura e ai vicoli; palazzo reale e templi giainisti a pagamento', orari: 'Templi giainisti aperti ai non giainisti solo la mattina', nota: 'Niente pelle nei templi giainisti. Dormire dentro il forte pesa sui consumi d\'acqua e sul suo degrado: meglio sotto le mura.', fonti: [] },
        { nome: 'Patwon ki Haveli', gps: [26.91578, 70.9126], biglietto: '100-200 rupie per gli stranieri secondo la casa visitata', fonti: [] },
        { nome: 'Lago di Gadisar', gps: [26.90784, 70.92195], biglietto: 'Accesso gratuito, barche a pagamento', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Hotel nelle haveli sotto il forte.',
    },
    {
      numero: 16,
      titolo: 'Da Jaisalmer a Jodhpur',
      paginaSito: '/destinazioni/india/jodhpur',
      racconto:
        'Jodhpur l\'abbiamo fatta in due passaggi: all\'andata per il forte e la città blu, poi di nuovo una notte al ritorno da Jaisalmer. Si parte dopo colazione per arrivare verso pranzo; la strada attraversa il deserto con pochi paesi, quindi acqua e qualcosa da mangiare in auto. Il pomeriggio è una giornata cuscinetto: il mercato delle spezie di Sardar, il lago di Ranisar ai piedi del forte, il lavaggio dei vestiti prima dell\'ultima parte del viaggio, e quello che si è saltato il Giorno 13.',
      tratte: [
        { da: 'Jaisalmer', a: 'Jodhpur', km: 280, minuti: 300, nelMioViaggio: 'con l\'autista, circa 5 ore' },
      ],
      luoghi: [],
      mangiare: [],
      dormire: 'Sotto il forte, zona Ghanta Ghar o Navchokiya: il bagaglio fa pochi metri.',
      nota: 'Chi ha meno giorni può volare da Jaisalmer verso Delhi nei mesi in cui l\'aeroporto è aperto (indicativamente da fine ottobre a fine marzo): orari e giorni vanno controllati sul sito della compagnia.',
    },
    {
      numero: 17,
      titolo: 'Ranakpur e l\'arrivo a Udaipur',
      paginaSito: '/destinazioni/india/udaipur',
      racconto:
        'Udaipur è stata l\'ultima tappa del giro; ci siamo arrivati passando dal tempio di Ranakpur. Il tempio giainista del Quattrocento ha 1.444 colonne di marmo scolpite tutte diverse, e i non giainisti entrano solo da mezzogiorno al pomeriggio: si parte da Jodhpur in mattinata per arrivare all\'apertura. Un\'ora dentro basta, scalzi e coperti. Poi si prosegue tra le colline dell\'Aravalli fino a Udaipur, prima del buio, per una cena su una terrazza sul lago Pichola.',
      tratte: [
        { da: 'Jodhpur', a: 'Ranakpur', km: 168, minuti: 180, nelMioViaggio: 'con l\'autista, circa 3 ore' },
        { da: 'Ranakpur', a: 'Udaipur', km: 90, minuti: 120, nelMioViaggio: 'con l\'autista, circa 2 ore' },
      ],
      luoghi: [
        { nome: 'Tempio giainista di Ranakpur', gps: [25.1162, 73.4729], orari: 'Per i non giainisti circa dalle 12 alle 17', nota: 'Niente oggetti in pelle e niente cibo all\'interno, spalle e gambe coperte.', fonti: [] },
        { nome: 'Forte di Kumbhalgarh (deviazione)', gps: [25.15268, 73.58629], nota: 'La seconda muraglia più lunga del mondo. Da Ranakpur 33 km; la giornata si allunga di circa due ore.', fonti: ['osm', 'osrm'] },
      ],
      mangiare: [],
      dormire: 'Udaipur, due notti: Lal Ghat e Gangaur Ghat in fascia economica e media, Ambrai e Hanuman Ghat per la vista, palazzi-hotel sul lago in fascia lusso.',
      nota: 'Le strade dell\'Aravalli sono strette e piene di curve: meglio arrivare prima del buio.',
    },
    {
      numero: 18,
      titolo: 'Udaipur, la città dei laghi',
      paginaSito: '/destinazioni/india/udaipur',
      racconto:
        'Il City Palace si visita all\'apertura, quando le sale sono tranquille: un paio d\'ore tra i cortili dei pavoni e i balconi sul lago. Poi il tempio di Jagdish e i ghat di Gangaur e Ambrai al mattino. Nel pomeriggio la barca sul Pichola con sosta allo Jag Mandir, e il tramonto da Sajjangarh o da una terrazza; la sera, per chi vuole, le danze alla Bagore ki Haveli. Fin qui ci ha portati l\'autista che avevamo da Agra, ed era uno squinternato: è il giorno in cui si saldano conto e mancia.',
      tratte: [],
      senzaStrada: 'A piedi tra il City Palace e i ghat; tuk-tuk o auto per Sajjangarh.',
      luoghi: [
        { nome: 'City Palace di Udaipur', gps: [24.5764, 73.6835], orari: 'Tutti i giorni 9-21', biglietto: 'Dalle 400 rupie (solo museo) a circa 600-700 per gli stranieri secondo le fonti', web: 'citypalacemuseum.org', pass: 'non incluso', fonti: ['cp-udaipur'] },
        { nome: 'Barca sul lago Pichola', gps: [24.576, 73.682], biglietto: 'Più cara al tramonto che di giorno', nota: 'Dal molo del City Palace o da Lal Ghat, con sosta allo Jag Mandir.', fonti: [] },
        { nome: 'Bagore ki Haveli', indirizzo: 'Gangaur Ghat, Udaipur', gps: [24.5806, 73.6816], orari: 'Spettacolo di danze ogni sera alle 19, un\'ora', biglietto: 'A pagamento', fonti: [] },
        { nome: 'Sajjangarh, Palazzo dei monsoni', gps: [24.5951, 73.642], nota: 'Su una collina fuori città: si sale in auto o tuk-tuk con un\'ora di margine sul tramonto.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Udaipur', cosa: 'Terrazze sul lago per la vista, thali house della città vecchia per la cucina', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Udaipur, seconda notte.',
      nota: 'Prima di pagare l\'autista ricontrolla per scritto chilometri, pedaggi e anticipi già versati.',
    },
    {
      numero: 19,
      titolo: 'Da Udaipur a Delhi e partenza',
      paginaSito: '/viaggi/india-rajasthan-varanasi',
      racconto:
        'Un\'ultima mattina tranquilla sul lago, poi il rientro a Delhi per la coincidenza internazionale. Noi siamo tornati in treno: i diretti, come il Chetak Express e il Mewar Express, impiegano circa 12 ore e viaggiano di notte, quindi il volo intercontinentale va messo dopo l\'arrivo, con margine. Chi ha meno tempo prende il volo interno, circa un\'ora e mezza. A Delhi il volo interno può arrivare in un terminal diverso da quello intercontinentale: controllalo sul biglietto e conta il tempo per spostarti e rifare i controlli. Chi parte nelle prime ore del giorno dopo prende una camera ad Aerocity, vicino all\'aeroporto.',
      tratte: [
        { da: 'Udaipur', a: 'Delhi', km: 541, minuti: 730, mezzo: 'treno, come nel nostro viaggio (distanza in linea d\'aria; Chetak e Mewar Express circa 12 ore)' },
        { da: 'Udaipur', a: 'Aeroporto di Udaipur (UDR)', km: 25, minuti: 35, mezzo: 'auto, se si sceglie il volo' },
        { da: 'Udaipur', a: 'Delhi', km: 541, minuti: 90, mezzo: 'volo interno, l\'alternativa più rapida' },
      ],
      luoghi: [
        { nome: 'Aeroporto Maharana Pratap (UDR)', gps: [24.61741, 73.89417], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Treno di rientro, poi volo; o una camera di transito ad Aerocity.',
      nota: 'Il treno va prenotato con anticipo, come i notturni dell\'andata. Col volo interno lascia almeno 4-5 ore tra l\'arrivo e il volo intercontinentale: in inverno i ritardi per nebbia sono frequenti. Spendi le rupie avanzate: non si possono portare fuori.',
      costiNoti: ['In alternativa al treno, volo Udaipur-Delhi indicativamente 4.000-8.000 rupie se prenotato presto'],
    },
  ],
  mappa: {
    percorso: ['Delhi', 'Varanasi', 'Agra', 'Fatehpur', 'Ranthambore', 'Jaipur', 'Pushkar', 'Jodhpur', 'Jaisalmer', 'Dune', 'Jaisalmer', 'Jodhpur', 'Ranakpur', 'Udaipur'],
    ritorno: ['Udaipur', 'Delhi'],
    legenda: 'Linea piena: treni notturni fino ad Agra, poi auto con autista. Tratteggio: treno di rientro Udaipur-Delhi.',
    notaTempi: 'Chilometri su strada calcolati con OSRM su dati OpenStreetMap; i tempi sono quelli realistici del viaggio, perché OSRM a traffico libero in India sottostima molto (camion, villaggi, animali). Treni e volo: distanza in linea d\'aria e orari dalle tabelle delle ferrovie.',
    notaTempiFonti: ['osrm', 'seat61'],
    scalaKm: 200,
  },
  pass: {
    nome: 'Biglietto composito del Rajasthan',
    titolo: 'Il pass del Rajasthan: conviene?',
    occhiello: 'Prima di pagare a Jaipur',
    regola:
      'Dal 1° gennaio 2026 il Rajasthan ha alzato le tariffe dei monumenti statali per gli stranieri (Amber 1.000 rupie; Hawa Mahal, Jantar Mantar, Nahargarh e Albert Hall 600 ciascuno). Il biglietto composito è diventato un pass da 5.500 rupie, valido 10 giorni per tutti i monumenti, musei e gallerie dello Stato. Non copre i siti privati o di trust, che su questo itinerario sono molti: City Palace di Jaipur, Mehrangarh e Jaswant Thada, City Palace di Udaipur. I siti di Agra e Delhi sono dell\'ASI e si pagano a parte.',
    scenari: [
      { situazione: 'Jaipur in un giorno e mezzo, come in questo viaggio', scelta: 'Biglietti singoli: i quattro monumenti statali costano 2.800 rupie' },
      { situazione: 'Aggiungi Albert Hall e qualche museo minore', scelta: 'Ancora biglietti singoli: si arriva a circa 3.400 rupie' },
      { situazione: 'Viaggio lungo con molti forti e musei statali minori', scelta: 'Fai il conto: il pass conviene solo sopra le 5.500 rupie di ingressi statali' },
    ],
    calcolo: [
      { voce: 'Forte di Amber', senzaPass: 1000, conPass: 0 },
      { voce: 'Hawa Mahal', senzaPass: 600, conPass: 0 },
      { voce: 'Jantar Mantar', senzaPass: 600, conPass: 0 },
      { voce: 'Forte di Nahargarh', senzaPass: 600, conPass: 0 },
      { voce: 'Pass composito, 10 giorni', senzaPass: 0, conPass: 5500 },
    ],
    calcoloTitolo: 'Il conto su questo itinerario (rupie, stranieri)',
    esito: 'Senza pass si spendono 2.800 rupie, con il pass 5.500: su questo giro si comprano i biglietti singoli.',
    fonti: ['raj-2026'],
  },
  primaDiPartire: [
    sezioniPaeseIndia[0],
    {
      titolo: 'Arrivo a Delhi',
      righe: [
        { voce: 'Metro', valore: 'La linea arancione Airport Express parte dal Terminal 3 e arriva a New Delhi in circa 20 minuti, con gettone o QR alla biglietteria, dalle 5 alle 23:30 circa. Dal Terminal 1 passa la linea Magenta.', fonti: ['metro'] },
        { voce: 'Taxi', valore: 'Taxi prepagato dal banco ufficiale della polizia dentro gli arrivi, indicativamente 500-900 rupie con supplemento di notte; Uber e Ola dalla zona di ritiro segnalata.', fonti: ['vs'] },
        { voce: 'Prima notte', valore: 'Arriva con l\'hotel prenotato e il suo indirizzo sul telefono. Se qualcuno dice che è chiuso o pieno, chiama l\'hotel.', fonti: ['vs'] },
      ],
    },
    sezioniPaeseIndia[1],
    sezioniPaeseIndia[2],
    {
      titolo: 'Treni: come li abbiamo presi noi',
      righe: [
        { voce: 'Quando', valore: 'Li abbiamo prenotati a novembre per fine febbraio e abbiamo fatto comunque fatica a trovare tutto. Pensaci con mesi di anticipo e prenota per primi i due notturni: il resto si incastra intorno.' },
        { voce: 'Dove', valore: 'Su 12Go, perché la prima classe era finita: 2A da Delhi a Varanasi, 3A da Varanasi ad Agra. Su IRCTC costa meno ma serve l\'account per stranieri.', fonti: ['12go', 'seat61'] },
        { voce: 'Com\'erano', valore: 'Tra seconda e terza non c\'è tantissima differenza. Non sono così male come pensavamo, anche se non sono il top. Bagni a parte.' },
        ...treniIndia,
      ],
    },
    {
      titolo: 'Come scegliere l\'autista',
      righe: [
        { voce: 'Il nostro', valore: 'Era uno squinternato e non lo consiglio. Il nome non lo faccio.' },
        { voce: 'Agenzia registrata', valore: 'Il Ministero del Turismo pubblica gli elenchi di operatori e trasportatori turistici approvati, Stato per Stato. Un\'agenzia registrata ha un indirizzo, risponde se qualcosa va storto e può cambiare l\'autista. Anche l\'hotel di Agra può consigliare un servizio con cui lavora da anni.', fonti: ['turismo'] },
        { voce: 'Recensioni', valore: 'Dell\'ultimo anno, e che citino il nome dell\'autista, non solo dell\'agenzia. Chiedi due o tre preventivi sullo stesso itinerario.' },
        { voce: 'Per scritto', valore: 'Prezzo a giornata o a chilometro, chilometri inclusi e costo di quelli in più, ore di guida al giorno, indennità per le notti dell\'autista («bata»), carburante, pedaggi, parcheggi e tasse tra uno Stato e l\'altro, aria condizionata, stesso autista per tutto il viaggio. Anticipo modesto, non tutto subito.' },
        { voce: 'Niente negozi', valore: 'Scrivilo nel contratto: nessuna sosta obbligata in negozi di tappeti, gemme, tessuti o marmo. Se si ferma lo stesso, resti in auto.' },
        { voce: 'Sicurezza', valore: 'Annota nome, telefono e targa e mandali a qualcuno prima delle tratte lunghe. Guida pericolosa, telefono al volante, alcol: chiedi di fermarsi e chiama l\'agenzia. Niente trasferimenti di notte.', fonti: ['vs'] },
        { voce: 'Prezzo', valore: 'Indicativamente 2.800-4.000 rupie al giorno per tutto il Rajasthan, mancia a fine viaggio se l\'ha meritata.' },
        { voce: 'Hotel', valore: 'Prenotali da te e chiedi se hanno una sistemazione per gli autisti. Se l\'autista «conosce un posto migliore», spesso conosce una commissione migliore.' },
      ],
    },
    sezioniPaeseIndia[4],
    sezioniPaeseIndia[5],
    sezioniPaeseIndia[6],
    {
      titolo: 'Clima e periodo',
      righe: [
        { voce: 'Quando', valore: 'Da ottobre a marzo. Novembre e febbraio sono i mesi più equilibrati per tutto l\'itinerario; noi ci siamo andati a fine febbraio 2026.' },
        { voce: 'Dicembre-gennaio', valore: 'Mattine fredde (5-8 °C a Varanasi), nebbia fitta sul Gange e tra Delhi e Agra, che ferma le barche e ritarda i notturni anche di ore. Notti vicine allo zero nel deserto.' },
        { voce: 'Aprile-giugno', valore: 'Caldo estremo, 40-45 °C e oltre nel Thar. Sconsigliato.' },
        { voce: 'Monsone', valore: 'Da luglio a settembre il Gange sommerge i ghat bassi e le barche possono fermarsi; a Ranthambore le zone 1-5 chiudono dal 1° luglio al 30 settembre. Viaggiare Sicuri segnala piogge violente, frane e strade interrotte.', fonti: ['vs', 'ranth-portale'] },
        { voce: 'Feste', valore: 'Dev Deepawali a Varanasi il 24 novembre 2026; fiera dei cammelli di Pushkar intorno alla luna piena di Kartik; Holi il 22 marzo 2027, da vivere con prudenza, soprattutto per le donne.' },
      ],
    },
    {
      titolo: 'Varianti',
      righe: [
        { voce: '12-13 giorni', valore: 'Togli Jaisalmer e il deserto (giorni 14-16) e vai da Jodhpur a Udaipur.' },
        { voce: 'Senza Ranthambore', valore: 'Da Agra dritti a Jaipur con Fatehpur Sikri e il pozzo di Chand Baori ad Abhaneri lungo la strada.' },
        { voce: 'Con Khajuraho', valore: 'Tra Varanasi e Agra, una notte in più per i templi patrimonio UNESCO.' },
        { voce: 'Senza treni notturni', valore: 'Voli Delhi-Varanasi e Varanasi-Delhi, poi treno veloce per Agra: due notti d\'albergo in più.' },
        { voce: 'Solo Rajasthan', valore: 'La versione da dieci giorni è nella guida «India: il Rajasthan in 10 giorni».' },
      ],
    },
  ],
  emergenze: {
    numeri: numeriEmergenzaIndia,
    ambasciata: [ambasciataIndia, corrispondenteVaranasi],
    ospedali: [
      ...ospedaliDelhi,
      { nome: 'Sir Sunderlal Hospital (BHU)', cosa: 'Varanasi, ospedale pubblico universitario della Banaras Hindu University', indirizzo: 'Campus BHU, vicino a Lanka, Varanasi 221005', telefono: '+91 542 236 8547', gps: [25.27688, 82.99991], stato: 'ufficiale', avviso: 'Numero dal sito del distretto di Varanasi: riconfermalo, in emergenza chiama il 112.', fonti: ['varanasi-nic', 'osm'] },
      ...ospedaliRajasthan,
    ],
  },
  contatti: [
    {
      gruppo: 'Visto e ingresso',
      voci: [
        { nome: 'e-Visa India', cosa: 'Unico portale ufficiale per l\'e-Tourist Visa', web: 'indianvisaonline.gov.in', stato: 'ufficiale', fonti: ['evisa'] },
        { nome: 'e-Arrival Card', cosa: 'Modulo d\'arrivo online, gratuito, nelle 72 ore prima', web: 'indianvisaonline.gov.in/earrival', stato: 'ufficiale', fonti: ['earrival'] },
      ],
    },
    {
      gruppo: 'Treni',
      voci: [
        { nome: '12Go', cosa: 'Agenzia online: treni indiani con carte estere, solo biglietti confermati, con sovrapprezzo', web: '12go.asia', stato: 'usato', fonti: ['12go'] },
        { nome: 'IRCTC', cosa: 'Prenotazione ufficiale dei treni, account per stranieri', web: 'irctc.co.in', stato: 'ufficiale', fonti: ['irctc'] },
        { nome: 'NTES', cosa: 'Orari, binari e ritardi in tempo reale', web: 'enquiry.indianrail.gov.in/ntes', stato: 'ufficiale', fonti: ['ntes'] },
      ],
    },
    {
      gruppo: 'Ingressi e prenotazioni',
      voci: [
        { nome: 'Taj Mahal e monumenti di Agra', cosa: 'Orari, tariffe e divieti; biglietti online ASI con sconto', web: 'tajmahal.gov.in', stato: 'ufficiale', fonti: ['taj'] },
        { nome: 'Forest Department del Rajasthan (FMDSS)', cosa: 'Prenotazione dei safari di Ranthambore', web: 'fmdss.forest.rajasthan.gov.in', stato: 'ufficiale', avviso: 'Il portale a volte non risponde dall\'estero: in alternativa un\'agenzia o l\'hotel.', fonti: ['ranth-portale'] },
        { nome: 'Shri Kashi Vishwanath', cosa: 'Tempio di Varanasi, ingresso rapido Sugam Darshan', web: 'shrikashivishwanath.org', stato: 'ufficiale', fonti: ['kashi'] },
        { nome: 'Mehrangarh', cosa: 'Forte e museo di Jodhpur', web: 'mehrangarh.org', stato: 'ufficiale', fonti: ['mehrangarh'] },
        { nome: 'City Palace Museum, Udaipur', cosa: 'Biglietti e orari', web: 'citypalacemuseum.org', stato: 'ufficiale', fonti: ['cp-udaipur'] },
      ],
    },
    {
      gruppo: 'Autisti e assistenza',
      voci: [
        { nome: 'Ministero del Turismo indiano', cosa: 'Elenchi di operatori e trasportatori turistici approvati; helpline 24 ore 1800 11 1363', web: 'tourism.gov.in', stato: 'ufficiale', fonti: ['turismo', 'vs'] },
        { nome: 'Autista da Agra a Udaipur', cosa: 'Quello del nostro viaggio', stato: 'usato', avviso: 'Non lo consigliamo e non pubblichiamo il nome.', fonti: [] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Volo Italia-Delhi', costo: '450-900 €', nota: 'andata e ritorno, indicativo' },
      { voce: 'e-Tourist Visa 30 giorni', costo: '25 USD', nota: 'circa 23 €, più la commissione bancaria' },
      { voce: 'Treno notturno Delhi-Varanasi, 2A', costo: '1.000-3.000 rupie', nota: 'indicativo; un po\' di più su 12Go' },
      { voce: 'Treno notturno Varanasi-Agra, 3A', costo: '1.000-3.000 rupie', nota: 'indicativo' },
      { voce: 'Autista Agra-Udaipur, 12 giorni', costo: '2.800-4.000 rupie al giorno', nota: 'circa 28-40 € al giorno; pedaggi e mancia da chiarire' },
      { voce: 'Barca all\'alba a Varanasi', costo: '800-1.500 rupie', nota: 'per la barca' },
      { voce: 'Taj Mahal, due ingressi', costo: '2.600 rupie', nota: '1.100 + 200 a ingresso' },
      { voce: 'Safari a Ranthambore, due turni', costo: '4.800-6.050 rupie', nota: 'canter o gypsy, stranieri 2026-27' },
      { voce: 'Ingressi ai monumenti, totale', costo: '10.000-12.000 rupie', nota: 'circa 100-120 €, safari esclusi' },
      { voce: 'Notte nel deserto', costo: '3.000-8.000 rupie', nota: 'a persona, con cena, colazione e cammello' },
      { voce: 'Rientro Udaipur-Delhi', nota: 'noi in treno; il volo costa 4.000-8.000 rupie se prenotato presto' },
      { voce: 'Cene da maharaja a Jaipur', nota: 'Jamavar con deposito alla prenotazione; prezzi non annotati' },
      { voce: 'Hotel, 16 notti', nota: 'da 1.500 rupie in guesthouse; fascia media 90-140 € al giorno a persona tutto compreso' },
    ],
    nota: 'Fasce indicative a persona in doppia, voli intercontinentali esclusi: economica 40-60 € al giorno, media 90-140 €, alta da 250 €. I due treni notturni fanno risparmiare due notti d\'albergo.',
    cambio: cambioIndia,
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documenti', voci: ['Passaporto con sei mesi di validità e due pagine libere', 'e-Visa stampato e ricevuta della e-Arrival Card', 'PNR dei treni e biglietti dei safari sul telefono e stampati', 'Polizza sanitaria con rimpatrio', 'Due carte di pagamento', 'Questa guida'] },
    { gruppo: 'Vestiti', voci: ['Pantaloni lunghi e maglie che coprono le spalle', 'Una sciarpa leggera', 'Scarpe che si tolgono in fretta e calze', 'Pile e giacca per le albe, i safari e la notte nel deserto', 'Colori neutri per Ranthambore', 'Zaino morbido, niente trolley per i vicoli'] },
    { gruppo: 'Treni', voci: ['Catena o lucchetto per il bagaglio', 'Tappi per le orecchie e mascherina per gli occhi', 'Gel per le mani, salviette, carta igienica', 'Torcia frontale'] },
    { gruppo: 'Salute', voci: ['Antidiarroico e sali reidratanti', 'Repellente', 'Mascherine FFP2 per lo smog di Delhi', 'Busta per l\'elettronica contro la sabbia', 'Adattatore universale'] },
  ],
  lingua: linguaIndia,
  frasario: frasiBaseIndia,
  numeri: numeriHindi,
  pagineSito: [
    { titolo: 'Il viaggio: Varanasi, Ranthambore e il Rajasthan', path: '/viaggi/india-rajasthan-varanasi' },
    { titolo: 'India, la scheda', path: '/destinazioni/india' },
    { titolo: 'Varanasi e Sarnath', path: '/destinazioni/india/varanasi' },
    { titolo: 'Agra e il Taj Mahal', path: '/destinazioni/india/agra' },
    { titolo: 'Ranthambore', path: '/destinazioni/india/ranthambore' },
    { titolo: 'Jaipur', path: '/destinazioni/india/jaipur' },
    { titolo: 'Jaisalmer e il deserto del Thar', path: '/destinazioni/india/jaisalmer' },
    { titolo: 'La versione corta: il Rajasthan in 10 giorni', path: '/viaggi/india-rajasthan-10-giorni' },
  ],
  consultate: 'Consultate il 2 dicembre 2026. Tariffe dei monumenti del Rajasthan, safari di Ranthambore e treni cambiano spesso: prima di pagare guarda la fonte ufficiale.',
  nonVerificato: [
    'Prezzi esatti dei biglietti dei treni notturni: le cifre (1.000-3.000 rupie) sono indicative',
    'Orari dei treni: Shiv Ganga, Swatantrata Senani e Marudhar vanno ricontrollati su NTES con la data del viaggio',
    'Tariffe dell\'ASI per Humayun, Qutub Minar e Sarnath: le fonti oscillano tra 550 e 600 rupie (Delhi) e il listino ufficiale 2026 non è pubblicato',
    'Biglietto composito del Rajasthan: le fonti di gennaio 2026 danno il pass statale da 5.500 rupie per 10 giorni, altre citano ancora un composito di Jaipur da due giorni',
    'Prezzo del City Palace di Udaipur (400-700 rupie): manca un listino ufficiale',
    'Tariffa e orari della metro Airport Express e dei taxi prepagati di Delhi',
    'Orari esatti dei turni di safari a Ranthambore: cambiano ogni mese',
    'Voli stagionali da Jaisalmer: compagnie, giorni e date di apertura dell\'aeroporto',
    '«Jaipur Heritage Palace»: nessun sito ufficiale trovato con questo nome; il più vicino alla descrizione (colazione nella struttura gemella) è il Pearl Palace Heritage',
    'Indirizzo e contatti del 1135 AD e del Jamavar oltre al sito di The Leela',
    'Telefono del pronto soccorso dell\'AIIMS di Jodhpur; nessun ospedale verificato a Jaisalmer, Pushkar, Agra e Sawai Madhopur',
    'Commissione bancaria sul pagamento dell\'e-Visa (le fonti dicono 2,5-3%)',
  ],
  fonti: [
    ...fontiIndia,
    ...fontiOspedaliIndia,
    { id: 'metro', titolo: 'Delhi Metro Rail Corporation, Airport Express', url: 'https://www.delhimetrorail.com/' },
    { id: '12go', titolo: '12Go, treni in India', url: 'https://12go.asia/en/travel/india' },
    { id: 'kashi', titolo: 'Shri Kashi Vishwanath Temple Trust', url: 'https://shrikashivishwanath.org/' },
    { id: 'ranth-tariffe', titolo: 'Patrika, safari di Ranthambore più cari del 10% dal 1/4/2026 (14/7/2026)', url: 'https://www.patrika.com/en/sawai-madhopur-news/ranthambore-tiger-safari-gets-costlier-with-10-fee-hike-20465999' },
    { id: 'ranth-portale', titolo: 'Forest Department del Rajasthan, prenotazione safari (FMDSS)', url: 'https://fmdss.forest.rajasthan.gov.in/' },
    { id: 'cp-jaipur', titolo: 'City Palace Jaipur, visita', url: 'https://citypalace.org/visit' },
    { id: 'jamavar', titolo: 'The Leela Palace Jaipur, ristorante Jamavar', url: 'https://www.theleela.com/the-leela-palace-jaipur/restaurants/jamavar' },
    { id: 'varanasi-nic', titolo: 'Distretto di Varanasi, servizi pubblici (ospedali)', url: 'https://varanasi.nic.in/public-utilities/' },
  ],
}
