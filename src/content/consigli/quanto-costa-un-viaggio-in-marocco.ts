import type { Consiglio } from './tipi'

/*
 * Note di redazione (non visibili). Verifica: 29 dicembre 2026.
 *
 * Parole chiave: it «quanto costa un viaggio in Marocco», «budget Marocco», «quanto costa una
 * settimana in Marocco», «tour del deserto prezzo»; en «how much does a trip to Morocco cost»,
 * «Morocco trip cost», «Morocco budget per day»; es «cuánto cuesta viajar a Marruecos»,
 * «presupuesto viaje Marruecos».
 *
 * Dati del sito: spesa al giorno a persona in tre fasce da src/content/paesi-mesi/marocco.ts
 * (45 / 100 / 245 €); i budget per 7, 10 e 14 giorni sono quelle cifre moltiplicate per i giorni,
 * voli esclusi (nessun viaggio del sito ha un totale: nessun totale inventato).
 * Prima persona di Rick solo dal viaggio marocco-itinerario (3-11 maggio 2024, van privato con la
 * guida Mustafa, prezzo del pacchetto non dato): quad a Merzouga 350 MAD, surf a Taghazout 250 MAD
 * per due ore (docce 10 MAD), hammam a Essaouira 250 MAD per un'ora, Kasbah di Tamnougalt 20 MAD
 * più 200 MAD di mancia alla guida, Medersa Ben Youssef 50 MAD, Bahia e Tombe Saadiane 70 MAD
 * ciascuno (prima dell'aumento di giugno 2024), Jardin Majorelle 150 MAD, taxi 50 MAD a corsa,
 * mance alle guide dei tour cittadini 150-200 MAD in tutto. Prezzi dell'aeroporto di Marrakech
 * (bus L19 circa 30 MAD, taxi 100-150 MAD, transfer 150-200 MAD) dalla scheda del viaggio.
 * Moschea Hassan II 140 MAD dal viaggio marocco-citta-imperiali (2026).
 *
 * Fonti dei fatti non personali:
 * - Cambio Bank Al-Maghrib 28/12/2026: 1 € = 10,9832 MAD
 *   https://www.bkam.ma/Marches/Principaux-indicateurs/Marche-des-changes/Cours-de-change/Cours-de-reference
 * - Voli Italia-Marrakech: KAYAK aggiornato 26/12/2026, media dall'Italia 189 €, da Milano 162 €,
 *   Bergamo-Marrakech tipico 118-300 €; Ryanair, easyJet, Wizz Air e Royal Air Maroc
 *   https://www.kayak.it/voli/Italia-IT0/Marrakesh-Menara-RAK
 * - Palazzo della Bahia e Tombe Saadiane 100 MAD per gli stranieri dal 13/6/2024 (Medias24
 *   14/6/2024); Volubilis 100 MAD e Aït Benhaddou a ingresso libero (Lonely Planet, controllato a
 *   novembre 2026 https://www.lonelyplanet.com/articles/morocco-on-a-budget ).
 * - Jardin Majorelle: biglietti solo online, prezzi per nazionalità non visibili senza avviare
 *   l'acquisto (jardinmajorelle.com): per questo si dà solo il prezzo pagato da Rick nel 2024.
 * - Tour condiviso di 3 giorni Marrakech-Merzouga 90-150 € a persona, 2 giorni a Zagora 59-69 €:
 *   Hostelworld, prezzi controllati a novembre 2026
 *   https://www.hostelworld.com/blog/sahara-desert-tours-from-marrakech/
 * - Guide ufficiali di Fès: 250 MAD mezza giornata, 400 MAD giornata (associazione regionale
 *   delle guide https://festourism.org/visite-guidees ).
 * - Numbeo Marrakech: pasto economico 37,5 MAD, cena per due in ristorante medio 300 MAD
 *   https://www.numbeo.com/cost-of-living/in/Marrakech
 * - Visto: nessuno fino a 90 giorni per i cittadini UE e britannici (gov.uk; Viaggiare Sicuri nel
 *   viaggio marocco-citta-imperiali); dirham non esportabili.
 * - Non dati perché non verificati su fonte ufficiale: tariffe ONCF e CTM 2026, prezzi del
 *   Jardin Majorelle 2026, tasse di soggiorno 2026, tariffe dei taxi di Marrakech.
 */
export const consiglioCostoMarocco: Consiglio = {
  slug: 'quanto-costa-un-viaggio-in-marocco',
  aggiornato: '2026-12-29',
  immagine: '/images/marocco/merzouga-guida-dromedario-riccardo.jpg',
  imageAlt: {
    it: 'Una guida con il turbante blu e la tunica verde cammina sulla sabbia di Merzouga, vista dalla groppa di un dromedario',
    en: 'A guide in a blue turban and green robe walking on the sand at Merzouga, seen from the back of a camel',
    es: 'Un guía con turbante azul y túnica verde camina por la arena de Merzouga, visto desde lo alto de un dromedario',
  },
  viaggi: ['marocco-itinerario', 'marocco-citta-imperiali'],
  testi: {
    it: {
      titolo: 'Quanto costa un viaggio in Marocco: budget, deserto, riad, ingressi',
      titoloSeo: 'Quanto costa un viaggio in Marocco: budget 2027',
      descrizione:
        'Quanto costa un viaggio in Marocco: volo da 120 €, da 45 a oltre 240 € al giorno a persona, budget per 7, 10 e 14 giorni, deserto, riad e ingressi.',
      lead:
        "Sul posto il Marocco costa circa 45 € al giorno a persona in versione economica, 100 € in fascia media e da 245 € in fascia alta, voli esclusi. Il volo dall'Italia a Marrakech costa in media meno di 200 € andata e ritorno.",
      corpo: `Un viaggio in Marocco di una settimana, per una persona in camera doppia, costa indicativamente **45 € al giorno** in fascia economica, **100 € al giorno** in fascia media e **da 245 € al giorno** in fascia alta, più il volo, che dall'Italia costa poco. È uno dei viaggi fuori Europa più economici: a far salire il conto sono l'autista o il tour per il deserto, i riad di charme e le escursioni. Le cifre vengono dai dati del sito e dai prezzi controllati a dicembre 2026; dove scrivo in prima persona è il mio viaggio da Marrakech al Sahara, a maggio 2024.

Il cambio, per orientarsi: a fine dicembre 2026 **un euro vale circa 11 dirham** (10,98 secondo la Bank Al-Maghrib il 28 dicembre). Quindi 100 dirham sono circa 9 €.

## Quanto costa il Marocco al giorno?

Spesa media al giorno a persona, in camera doppia, voli esclusi:

| Voce | Economico | Medio | Comfort |
|---|---|---|---|
| Dormire | 15 € | 40 € | 110 € |
| Mangiare | 10 € | 20 € | 45 € |
| Trasporti | 10 € | 20 € | 50 € |
| Attività e ingressi | 10 € | 20 € | 40 € |
| **Totale al giorno** | **45 €** | **100 €** | **245 €** |

La voce trasporti cambia molto: con bus e treni si sta nella fascia economica, con un'auto con autista o un tour organizzato per il deserto si sale a quella alta.

## Quanto costa una settimana, 10 giorni o due settimane in Marocco?

Moltiplicando le spese al giorno, a persona e senza il volo:

| Durata | Economico | Medio | Comfort |
|---|---|---|---|
| 7 giorni | circa 315 € | circa 700 € | circa 1.715 € |
| 10 giorni | circa 450 € | circa 1.000 € | circa 2.450 € |
| 14 giorni | circa 630 € | circa 1.400 € | circa 3.430 € |

Una settimana in fascia media, volo compreso, sta quindi intorno ai **900 € a persona**.

## Quanto costa il volo per il Marocco?

Poco. Secondo KAYAK, a dicembre 2026 il volo andata e ritorno dall'Italia a **Marrakech** costava in media **189 €**, da Milano 162 €. Da Bergamo il prezzo tipico va da **118 a 300 €**, e con le offerte delle low cost si trovano tariffe molto più basse. Volano diretto Ryanair, easyJet, Wizz Air e Royal Air Maroc. **Novembre** è il mese più economico, **agosto** e **dicembre** i più cari. Per il nord conviene arrivare a Tangeri o a Fès e ripartire da Casablanca, come nel viaggio [le città imperiali e la città blu](/viaggi/marocco-citta-imperiali).

Per i cittadini italiani, spagnoli e britannici non serve il visto per soggiorni turistici fino a 90 giorni: basta il passaporto.

## Dall'aeroporto e in città

All'aeroporto di **Marrakech Menara** il bus L19 porta a Jemaa el-Fna in circa mezz'ora per circa **30 dirham**, in contanti a bordo. Il taxi costa circa **100-150 dirham** di giorno, di più dopo le 20, con il prezzo da fissare prima di salire; il transfer dell'alloggio circa 150-200 dirham. In città io ho pagato i taxi circa 50 dirham a corsa, sempre concordando il prezzo prima.

## Auto con autista, bus o tour del deserto?

È la scelta che pesa di più sul budget.

- **Tour condiviso del deserto:** da Marrakech a Merzouga in tre giorni, con trasporto, notte in campo tendato e dromedari, costa **90-150 € a persona**; due giorni fino a Zagora 59-69 €. Si viaggia in gruppo, con le soste fissate dall'agenzia.
- **Van o auto con autista e guida:** è come ho viaggiato io, con Mustafa, una guida che ha organizzato tutto in modo impeccabile, da Marrakech al Sahara fino alla costa. Si divide il costo tra chi viaggia: in quattro o sei conviene, in due è la fascia alta.
- **Bus e treni:** tra le città ci sono i bus CTM e i treni ONCF, Al Boraq compreso tra Tangeri e Casablanca. Le tariffe cambiano con la data e si controllano su ctm.ma e oncf-voyages.ma. Per il deserto il bus è scomodo: meglio il tour.

## Dormire: riad, kasbah e campi nel deserto

I riad, le case tradizionali con il cortile interno, sono la scelta tipica nelle medine, dalla fascia economica a quella di lusso. Nel giro del sud si dorme anche in kasbah e hotel con piscina, come il Ksar El Janoub dove ho dormito ad Aït Benhaddou, e una notte in un **campo tendato** tra le dune di Erg Chebbi, di solito già compresa nei tour. Le zone e gli indirizzi sono nella guida su [dove dormire a Marrakech](/consigli/dove-dormire-a-marrakech). A Natale, Capodanno e nei ponti europei i riad migliori si riempiono presto.

## Mangiare: dal tajine di strada alle terrazze

Mangiare costa poco fuori dai locali per turisti. A Marrakech, secondo Numbeo, un pasto in un locale semplice costa circa **37 dirham**, una cena per due in un ristorante medio circa **300 dirham**. Le terrazze su Jemaa el-Fna e i ristoranti dei riad costano di più. I miei indirizzi sono nella guida su [dove mangiare a Marrakech](/consigli/dove-mangiare-a-marrakech).

## Ingressi ed escursioni: i prezzi veri

Gli ingressi ai monumenti costano poco. Prezzi per stranieri:

- **Palazzo della Bahia** e **Tombe Saadiane** a Marrakech: **100 dirham** ciascuno dal giugno 2024. Io, a maggio 2024, li ho pagati 70.
- **Medersa Ben Youssef:** 50 dirham.
- **Jardin Majorelle:** io nel 2024 ho pagato 150 dirham. I biglietti si comprano solo online, con ingressi a orario.
- **Moschea Hassan II** a Casablanca: 140 dirham, con la visita guidata.
- **Volubilis:** 100 dirham. **Aït Benhaddou:** si entra liberamente; qualche casa chiede pochi dirham per salire sulle terrazze.
- **Kasbah di Tamnougalt:** io ho pagato 20 dirham più 200 di mancia alla guida locale.

Le esperienze che ho fatto io: **quad nel deserto** a Merzouga 350 dirham a persona, **surf** a Taghazout 250 dirham per due ore, **hammam** a Essaouira 250 dirham per un'ora. A **Fès** una guida ufficiale costa 250 dirham per mezza giornata e 400 per una giornata intera, secondo le tariffe dell'associazione regionale delle guide. I souk e come trattare sono nella guida ai [souk di Marrakech](/consigli/souk-di-marrakech).

## Contanti, mance e trattative

- **Il dirham si compra solo in Marocco:** si preleva al bancomat o si cambia in aeroporto. Non si può portare fuori dal Paese, e a fine viaggio si riconvertono solo quelli cambiati prima, con le ricevute.
- **Contanti:** nelle medine, nelle kasbah, negli hammam e nei piccoli ristoranti le carte spesso non si accettano.
- **Mance:** alle guide si lascia qualcosa a fine visita; noi per i tour cittadini guidati abbiamo dato 150-200 dirham in tutto.
- **Foto:** a chi posa con animali o in costume, se si scatta si paga.
- **Prezzi:** taxi, souk ed escursioni si trattano e si fissano prima.

## Come spendere meno in Marocco

- Partire a **novembre**, a **marzo** o a inizio **aprile**, con voli più economici e clima buono: il calendario è nella guida su [quando andare in Marocco](/consigli/quando-andare-in-marocco).
- Prenotare il volo low cost con largo anticipo.
- Per il deserto scegliere un tour condiviso, o un'auto con autista se si è in quattro o più.
- Mangiare dove mangiano i marocchini, lontano dalle terrazze sulle piazze.
- Usare treni e bus tra le città del nord.

## Domande frequenti

**Quanto costa una settimana in Marocco?**
Sul posto circa 315 € a persona in fascia economica e circa 700 € in fascia media, in camera doppia, più il volo, in media sotto i 200 € dall'Italia.

**Quanto si spende al giorno in Marocco?**
Circa 45 € a persona in versione economica, 100 € in fascia media, da 245 € in fascia alta. L'autista e i tour del deserto sono la voce che fa salire di più il conto.

**Quanto costa il tour del deserto da Marrakech?**
Un tour condiviso di tre giorni fino a Merzouga, con notte nel campo tendato, costa 90-150 € a persona; due giorni fino a Zagora 59-69 €. Un tour privato con autista costa di più, da dividere tra chi viaggia.

**Quanto costa il volo per Marrakech dall'Italia?**
In media 189 € andata e ritorno, da Milano 162 €. Novembre è il mese più economico, agosto e dicembre i più cari.

**Quanti contanti portare in Marocco?**
I dirham non si comprano fuori dal Marocco: si prelevano al bancomat all'arrivo. Servono contanti per medine, kasbah, hammam, taxi e mance, quindi conviene prelevare spesso piccole somme.

**Il Marocco è caro?**
No, per gli standard europei: si mangia e si dorme bene con poco. Diventano care le terrazze turistiche, i riad di lusso e i tour privati.

Per confrontare la spesa con la Giordania c'è la guida [Marocco o Giordania](/consigli/marocco-o-giordania); tutte le tappe sono nella pagina del [Marocco](/destinazioni/marocco).`,
    },
    en: {
      titolo: 'How much does a trip to Morocco cost? Budget, desert, riads',
      titoloSeo: 'How much does a trip to Morocco cost? 2027 budget',
      descrizione:
        'How much a trip to Morocco costs: flights from €120, €45 to over €240 a day per person, budgets for 7, 10 and 14 days, desert tours, riads and entry fees.',
      lead:
        'On the ground Morocco costs about €45 a day per person on a budget, €100 mid-range and from €245 at the top end, flights excluded. A return flight from Italy to Marrakech averages under €200.',
      corpo: `A one-week trip to Morocco, for one person sharing a double room, costs roughly **€45 a day** on a budget, **€100 a day** mid-range and **from €245 a day** at the top end, plus the flight, which is cheap from Italy. It is one of the cheapest trips outside Europe: what pushes the bill up is a driver or desert tour, boutique riads and excursions. The figures come from this site's data and prices checked in December 2026; where I write in the first person, it is my trip from Marrakech to the Sahara in May 2024.

For reference: at the end of December 2026 **one euro buys about 11 dirhams** (10.98 at the Bank Al-Maghrib rate of 28 December). So 100 dirhams is about €9.

## How much does Morocco cost per day?

Average daily spend per person, sharing a double room, flights excluded:

| Item | Budget | Mid-range | Comfort |
|---|---|---|---|
| Accommodation | €15 | €40 | €110 |
| Food | €10 | €20 | €45 |
| Transport | €10 | €20 | €50 |
| Activities and tickets | €10 | €20 | €40 |
| **Total per day** | **€45** | **€100** | **€245** |

Transport varies the most: with buses and trains you stay in the budget tier, with a car and driver or an organised desert tour you move to the top one.

## How much does a week, 10 days or two weeks in Morocco cost?

Multiplying the daily figures, per person and without the flight:

| Length | Budget | Mid-range | Comfort |
|---|---|---|---|
| 7 days | about €315 | about €700 | about €1,715 |
| 10 days | about €450 | about €1,000 | about €2,450 |
| 14 days | about €630 | about €1,400 | about €3,430 |

A mid-range week, flight included, comes to around **€900 per person**.

## How much is a flight to Morocco?

Not much. According to KAYAK, in December 2026 a return flight from Italy to **Marrakech** averaged **€189**, from Milan €162. From Bergamo the typical fare runs from **€118 to €300**, and low-cost deals go much lower. Ryanair, easyJet, Wizz Air and Royal Air Maroc fly direct. **November** is the cheapest month, **August** and **December** the dearest. For the north, fly into Tangier or Fez and out of Casablanca, as on the [imperial cities and the blue city](/viaggi/marocco-citta-imperiali) trip.

Italian, Spanish and British citizens need no visa for tourist stays of up to 90 days: a passport is enough.

## From the airport and around town

At **Marrakech Menara** airport the L19 bus goes to Jemaa el-Fna in about half an hour for about **30 dirhams**, cash on board. A taxi costs about **100-150 dirhams** by day, more after 8 pm, with the price agreed before you get in; a transfer from your riad about 150-200 dirhams. In town I paid about 50 dirhams per taxi ride, always agreeing the price first.

## Car and driver, bus or desert tour?

This is the choice that weighs most on the budget.

- **Shared desert tour:** Marrakech to Merzouga in three days, with transport, a night in a desert camp and camels, costs **€90-150 per person**; two days to Zagora €59-69. You travel in a group, with stops set by the agency.
- **Van or car with driver and guide:** this is how I travelled, with Mustafa, a guide who organised everything flawlessly, from Marrakech to the Sahara and on to the coast. The cost is split among the group: for four or six it pays off, for two it is top-tier.
- **Buses and trains:** CTM buses and ONCF trains, including the Al Boraq high-speed line between Tangier and Casablanca, link the cities. Fares change with the date: check ctm.ma and oncf-voyages.ma. For the desert the bus is awkward: a tour is better.

## Accommodation: riads, kasbahs and desert camps

Riads, traditional houses built around an inner courtyard, are the typical choice in the medinas, from budget to luxury. On the southern route you also sleep in kasbahs and hotels with a pool, like Ksar El Janoub, where I stayed at Aït Benhaddou, and one night in a **desert camp** among the Erg Chebbi dunes, usually included in tours. Areas and addresses are in the guide to [where to stay in Marrakech](/consigli/dove-dormire-a-marrakech). At Christmas, New Year and on European long weekends the best riads fill up early.

## Food: from street tajine to rooftop terraces

Eating is cheap away from tourist places. In Marrakech, according to Numbeo, a meal at a simple place costs about **37 dirhams**, dinner for two at a mid-range restaurant about **300 dirhams**. Terraces over Jemaa el-Fna and riad restaurants cost more. My addresses are in the guide to [where to eat in Marrakech](/consigli/dove-mangiare-a-marrakech).

## Entry fees and tours: real prices

Monument tickets are cheap. Prices for foreigners:

- **Bahia Palace** and **Saadian Tombs** in Marrakech: **100 dirhams** each since June 2024. In May 2024 I paid 70.
- **Ben Youssef Madrasa:** 50 dirhams.
- **Jardin Majorelle:** I paid 150 dirhams in 2024. Tickets are sold online only, with timed entry.
- **Hassan II Mosque** in Casablanca: 140 dirhams, with the guided tour.
- **Volubilis:** 100 dirhams. **Aït Benhaddou:** free to enter; some houses ask a few dirhams to go up to their terraces.
- **Tamnougalt Kasbah:** I paid 20 dirhams plus a 200-dirham tip to the local guide.

The experiences I did: a **quad bike in the desert** at Merzouga 350 dirhams per person, **surfing** at Taghazout 250 dirhams for two hours, a **hammam** in Essaouira 250 dirhams for an hour. In **Fez** an official guide costs 250 dirhams for half a day and 400 for a full day, according to the regional guides' association rates. The souks, and how to bargain, are in the [Marrakech souks guide](/consigli/souk-di-marrakech).

## Cash, tips and bargaining

- **Dirhams are only sold in Morocco:** withdraw at an ATM or change money at the airport. You cannot take them out of the country, and at the end of the trip you can only change back what you exchanged, with the receipts.
- **Cash:** in the medinas, kasbahs, hammams and small restaurants cards are often not accepted.
- **Tips:** leave something for guides at the end of a visit; for the guided city tours we gave 150-200 dirhams in total.
- **Photos:** if you photograph someone posing with animals or in costume, you pay.
- **Prices:** taxis, souks and tours are negotiated and agreed in advance.

## How to spend less in Morocco

- Travel in **November**, **March** or early **April**, with cheaper flights and good weather: the calendar is in the guide to the [best time to visit Morocco](/consigli/quando-andare-in-marocco).
- Book the low-cost flight well ahead.
- For the desert pick a shared tour, or a car and driver if you are four or more.
- Eat where Moroccans eat, away from the terraces on the squares.
- Use trains and buses between the northern cities.

## Frequently asked questions

**How much does a week in Morocco cost?**
On the ground about €315 per person on a budget and about €700 mid-range, sharing a double room, plus the flight, on average under €200 from Italy.

**How much money do I need per day in Morocco?**
About €45 per person on a budget, €100 mid-range, from €245 at the top end. Drivers and desert tours are what push the bill up most.

**How much is a desert tour from Marrakech?**
A shared three-day tour to Merzouga, with a night in a desert camp, costs €90-150 per person; two days to Zagora €59-69. A private tour with a driver costs more, split among the group.

**How much is a flight to Marrakech from Europe?**
From Italy €189 return on average, from Milan €162. November is the cheapest month, August and December the dearest.

**How much cash should I bring to Morocco?**
You cannot buy dirhams outside Morocco: withdraw them at an ATM on arrival. You need cash for medinas, kasbahs, hammams, taxis and tips, so take out small amounts often.

**Is Morocco expensive for tourists?**
No, by European standards: you eat and sleep well for little. Tourist terraces, luxury riads and private tours are what get expensive.

To compare costs with Jordan, see [Morocco vs Jordan](/consigli/marocco-o-giordania); every stop is on the [Morocco](/destinazioni/marocco) page.`,
    },
    es: {
      titolo: 'Cuánto cuesta viajar a Marruecos: presupuesto, desierto, riads',
      titoloSeo: 'Cuánto cuesta viajar a Marruecos: presupuesto 2027',
      descrizione:
        'Cuánto cuesta viajar a Marruecos: vuelo desde 120 €, de 45 a más de 240 € al día por persona, presupuesto para 7, 10 y 14 días, desierto, riads y entradas.',
      lead:
        'Sobre el terreno Marruecos cuesta unos 45 € al día por persona en plan económico, 100 € en gama media y desde 245 € en gama alta, sin vuelos. El vuelo de ida y vuelta de Italia a Marrakech cuesta de media menos de 200 €.',
      corpo: `Un viaje de una semana a Marruecos, por persona en habitación doble, cuesta aproximadamente **45 € al día** en plan económico, **100 € al día** en gama media y **desde 245 € al día** en gama alta, más el vuelo, que desde Italia es barato. Es uno de los viajes fuera de Europa más económicos: lo que sube la cuenta es el chófer o la excursión al desierto, los riads con encanto y las actividades. Las cifras salen de los datos de la web y de precios comprobados en diciembre de 2026; donde escribo en primera persona es mi viaje de Marrakech al Sáhara, en mayo de 2024.

Como referencia: a finales de diciembre de 2026 **un euro equivale a unos 11 dírhams** (10,98 según el Bank Al-Maghrib el 28 de diciembre). Así que 100 dírhams son unos 9 €.

## ¿Cuánto cuesta Marruecos al día?

Gasto medio diario por persona, en habitación doble, sin vuelos:

| Partida | Económico | Medio | Confort |
|---|---|---|---|
| Alojamiento | 15 € | 40 € | 110 € |
| Comida | 10 € | 20 € | 45 € |
| Transporte | 10 € | 20 € | 50 € |
| Actividades y entradas | 10 € | 20 € | 40 € |
| **Total al día** | **45 €** | **100 €** | **245 €** |

El transporte es lo que más cambia: con autobuses y trenes te quedas en la franja económica, con coche con chófer o una excursión organizada al desierto subes a la alta.

## ¿Cuánto cuesta una semana, 10 días o dos semanas en Marruecos?

Multiplicando el gasto diario, por persona y sin el vuelo:

| Duración | Económico | Medio | Confort |
|---|---|---|---|
| 7 días | unos 315 € | unos 700 € | unos 1.715 € |
| 10 días | unos 450 € | unos 1.000 € | unos 2.450 € |
| 14 días | unos 630 € | unos 1.400 € | unos 3.430 € |

Una semana en gama media, con vuelo, sale por unos **900 € por persona**.

## ¿Cuánto cuesta el vuelo a Marruecos?

Poco. Según KAYAK, en diciembre de 2026 el vuelo de ida y vuelta de Italia a **Marrakech** costaba de media **189 €**, desde Milán 162 €. Desde Bérgamo el precio habitual va de **118 a 300 €**, y con las ofertas de las low cost se encuentran tarifas mucho más bajas. Vuelan directo Ryanair, easyJet, Wizz Air y Royal Air Maroc. **Noviembre** es el mes más barato, **agosto** y **diciembre** los más caros. Para el norte conviene llegar a Tánger o Fez y volver desde Casablanca, como en el viaje [las ciudades imperiales y la ciudad azul](/viaggi/marocco-citta-imperiali).

Los ciudadanos italianos, españoles y británicos no necesitan visado para estancias turísticas de hasta 90 días: basta el pasaporte.

## Desde el aeropuerto y en la ciudad

En el aeropuerto de **Marrakech Menara** el autobús L19 llega a Jemaa el-Fna en una media hora por unos **30 dírhams**, en efectivo a bordo. El taxi cuesta unos **100-150 dírhams** de día, más después de las 20, con el precio fijado antes de subir; el traslado del alojamiento unos 150-200 dírhams. En la ciudad yo pagué los taxis a unos 50 dírhams por trayecto, siempre acordando el precio antes.

## ¿Coche con chófer, autobús o excursión al desierto?

Es la decisión que más pesa en el presupuesto.

- **Excursión compartida al desierto:** de Marrakech a Merzouga en tres días, con transporte, noche en campamento y dromedarios, cuesta **90-150 € por persona**; dos días hasta Zagora 59-69 €. Se viaja en grupo, con las paradas que fija la agencia.
- **Furgoneta o coche con chófer y guía:** así viajé yo, con Mustafa, un guía que lo organizó todo de forma impecable, de Marrakech al Sáhara y hasta la costa. El coste se reparte entre el grupo: entre cuatro o seis compensa, entre dos es gama alta.
- **Autobuses y trenes:** entre las ciudades hay autobuses CTM y trenes ONCF, incluido el Al Boraq entre Tánger y Casablanca. Las tarifas cambian según la fecha y se consultan en ctm.ma y oncf-voyages.ma. Para el desierto el autobús es incómodo: mejor la excursión.

## Dormir: riads, kasbahs y campamentos en el desierto

Los riads, casas tradicionales con patio interior, son la opción típica en las medinas, de la gama económica al lujo. En la ruta del sur también se duerme en kasbahs y hoteles con piscina, como el Ksar El Janoub donde dormí en Aït Benhaddou, y una noche en un **campamento** entre las dunas de Erg Chebbi, normalmente incluida en las excursiones. Zonas y direcciones están en la guía de [dónde alojarse en Marrakech](/consigli/dove-dormire-a-marrakech). En Navidad, Año Nuevo y los puentes europeos los mejores riads se llenan pronto.

## Comer: del tajín de la calle a las terrazas

Comer es barato fuera de los locales para turistas. En Marrakech, según Numbeo, una comida en un sitio sencillo cuesta unos **37 dírhams**, una cena para dos en un restaurante medio unos **300 dírhams**. Las terrazas sobre Jemaa el-Fna y los restaurantes de los riads cuestan más. Mis direcciones están en la guía de [dónde comer en Marrakech](/consigli/dove-mangiare-a-marrakech).

## Entradas y excursiones: los precios reales

Las entradas a los monumentos son baratas. Precios para extranjeros:

- **Palacio de la Bahía** y **Tumbas Saadíes** en Marrakech: **100 dírhams** cada uno desde junio de 2024. Yo, en mayo de 2024, pagué 70.
- **Medersa Ben Youssef:** 50 dírhams.
- **Jardin Majorelle:** yo pagué 150 dírhams en 2024. Las entradas se compran solo en línea, con hora de acceso.
- **Mezquita Hassan II** en Casablanca: 140 dírhams, con la visita guiada.
- **Volubilis:** 100 dírhams. **Aït Benhaddou:** entrada libre; algunas casas piden unos dírhams por subir a sus terrazas.
- **Kasbah de Tamnougalt:** yo pagué 20 dírhams más 200 de propina al guía local.

Las experiencias que hice: **quad en el desierto** de Merzouga 350 dírhams por persona, **surf** en Taghazout 250 dírhams por dos horas, **hammam** en Esauira 250 dírhams por una hora. En **Fez** un guía oficial cuesta 250 dírhams por media jornada y 400 por la jornada completa, según las tarifas de la asociación regional de guías. Los zocos, y cómo regatear, están en la guía de los [zocos de Marrakech](/consigli/souk-di-marrakech).

## Efectivo, propinas y regateo

- **El dírham solo se compra en Marruecos:** se saca en el cajero o se cambia en el aeropuerto. No se puede sacar del país, y al final del viaje solo se reconvierte lo que se cambió antes, con los recibos.
- **Efectivo:** en las medinas, las kasbahs, los hammams y los restaurantes pequeños a menudo no aceptan tarjeta.
- **Propinas:** a los guías se les deja algo al final; nosotros, por las visitas guiadas de la ciudad, dimos 150-200 dírhams en total.
- **Fotos:** si fotografías a quien posa con animales o disfrazado, se paga.
- **Precios:** taxis, zocos y excursiones se negocian y se fijan antes.

## Cómo gastar menos en Marruecos

- Viajar en **noviembre**, **marzo** o principios de **abril**, con vuelos más baratos y buen clima: el calendario está en la guía de [cuándo viajar a Marruecos](/consigli/quando-andare-in-marocco).
- Reservar el vuelo low cost con mucha antelación.
- Para el desierto, elegir una excursión compartida, o coche con chófer si sois cuatro o más.
- Comer donde comen los marroquíes, lejos de las terrazas de las plazas.
- Usar trenes y autobuses entre las ciudades del norte.

## Preguntas frecuentes

**¿Cuánto cuesta una semana en Marruecos?**
Sobre el terreno unos 315 € por persona en plan económico y unos 700 € en gama media, en habitación doble, más el vuelo, de media menos de 200 € desde Italia.

**¿Cuánto dinero se gasta al día en Marruecos?**
Unos 45 € por persona en plan económico, 100 € en gama media, desde 245 € en gama alta. El chófer y las excursiones al desierto son lo que más sube la cuenta.

**¿Cuánto cuesta la excursión al desierto desde Marrakech?**
Una excursión compartida de tres días hasta Merzouga, con noche en campamento, cuesta 90-150 € por persona; dos días hasta Zagora 59-69 €. Una privada con chófer cuesta más, a repartir entre el grupo.

**¿Cuánto cuesta el vuelo a Marrakech desde Europa?**
Desde Italia 189 € ida y vuelta de media, desde Milán 162 €. Noviembre es el mes más barato, agosto y diciembre los más caros.

**¿Cuánto efectivo llevar a Marruecos?**
Los dírhams no se compran fuera de Marruecos: se sacan en el cajero al llegar. Hace falta efectivo para medinas, kasbahs, hammams, taxis y propinas, así que conviene sacar a menudo cantidades pequeñas.

**¿Es caro viajar a Marruecos?**
No, para estándares europeos: se come y se duerme bien con poco. Lo caro son las terrazas turísticas, los riads de lujo y las excursiones privadas.

Para comparar el gasto con Jordania está la guía [Marruecos o Jordania](/consigli/marocco-o-giordania); todas las etapas están en la página de [Marruecos](/destinazioni/marocco).`,
    },
  },
}
