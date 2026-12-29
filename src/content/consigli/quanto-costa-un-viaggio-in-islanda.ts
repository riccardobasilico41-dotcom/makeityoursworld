import type { Consiglio } from './tipi'

/*
 * Note di redazione (non visibili). Verifica: 29 dicembre 2026.
 *
 * Parole chiave: it «quanto costa un viaggio in Islanda», «budget Islanda», «quanto costa una
 * settimana in Islanda», «Islanda è cara?»; en «how much does a trip to Iceland cost», «Iceland
 * trip cost», «Iceland budget per day»; es «cuánto cuesta viajar a Islandia», «presupuesto Islandia».
 *
 * Dati del sito: spesa al giorno a persona in tre fasce da src/content/paesi-mesi/islanda.ts
 * (135 / 255 / 440 €); i budget per 7, 10 e 14 giorni sono quelle cifre moltiplicate per i giorni,
 * voli esclusi (il viaggio islanda-2023 non ha un totale: nessun totale inventato).
 * Prima persona di Rick solo dal viaggio islanda-2023: fine luglio-inizio agosto 2023, con amici,
 * auto a noleggio (Sixt) e tenda noleggiata sul posto, cassa comune per la spesa, alcolici
 * carissimi (meglio il duty-free all'arrivo), cena di pesce da Kaffi Duus circa 30 €, bus 55 fino
 * a Keflavík circa 4 €, trekking sul ghiacciaio con Troll Expeditions, kayak a Jökulsárlón con
 * Ice Guide, uscita in RIB da Húsavík. Prezzi di trekking e kayak non ricordati: non dati.
 *
 * Fonti dei fatti non personali:
 * - Cambio BCE 28/12/2026: 1 € = 135,60 ISK
 *   https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-isk.en.html
 * - Eurostat, indici del livello dei prezzi 2024 (UE27 = 100): consumi individuali 172,7;
 *   ristoranti e hotel 167,3; alimentari 143,9; alcolici 285,1 (dataset prc_ppp_ind).
 * - Voli Milano-Keflavík: KAYAK aggiornato 29/12/2026, media circa 252 € A/R, tipico 163-370 €,
 *   maggio circa 140 €, agosto circa 461 €; diretti easyJet e Wizz Air
 *   https://www.kayak.it/voli/Milano-MIL/Reykjavik-Keflavik-KEF . PLAY ha cessato l'attività il
 *   29/9/2025 (island.is).
 * - Flybus 3.999 ISK (flybus.is, 29/12/2026); Strætó 55 2.400 ISK
 *   https://www.straeto.is/en/route-planner/bus-kefairport
 * - Campeggi del parco Vatnajökull (Skaftafell, Ásbyrgi) 2.800 ISK a persona a notte; parcheggi
 *   Skaftafell e Jökulsárlón 1.110 ISK: https://vatnajokulsthjodgardur.is/en/pricelist ;
 *   Þingvellir 1.000 ISK https://www.thingvellir.is/en/service/parking-service
 * - Tassa chilometrica dal 1/1/2026 su tutti i veicoli, 6,95 ISK/km per le auto fino a 3,5 t, al
 *   posto delle accise sulla benzina: Stjórnarráðið 23/12/2025
 *   https://www.stjornarradid.is/efst-a-baugi/frettir/stok-frett/2025/12/23/Skattabreytingar-a-arinu-2026/ ;
 *   i noleggiatori la ribaltano sul cliente (Hertz Iceland).
 * - Benzina circa 1,80 €/l a Reykjavík (Numbeo, 26/12/2026).
 * - Kasko dei noleggi senza ghiaia, sabbia e cenere: Hertz Iceland https://www.hertz.is/protection-information/
 * - Blue Lagoon da 12.990 ISK (bluelagoon.com, 29/12/2026).
 * - Hot dog di Bæjarins Beztu 920 ISK, birra alla spina 1.750-1.900 ISK, piatto principale
 *   4.000-6.000 ISK, supermercati Prís, Bónus e Krónan: Guide to Iceland, prezzi del 7/12/2026
 *   https://guidetoiceland.is/travel-info/food-prices-in-iceland
 * - Barca anfibia a Jökulsárlón 7.100 ISK (icelagoon.is); whale watching Gentle Giants Húsavík
 *   12.490 ISK https://www.gentlegiants.is/tours-and-bookings/gg1-whale-watching ; Elding
 *   Reykjavík 13.990 ISK https://elding.is/schedule-and-prices
 * - Non dati perché non verificati su fonte ufficiale: prezzi dei noleggi auto, Camping Card 2026,
 *   tassa di soggiorno 2026, «nature pass» (ancora un disegno di legge a dicembre 2026).
 */
export const consiglioCostoIslanda: Consiglio = {
  slug: 'quanto-costa-un-viaggio-in-islanda',
  aggiornato: '2026-12-29',
  immagine: '/images/islanda/kayak-jokulsarlon-riccardo.jpg',
  imageAlt: {
    it: 'Una fila di kayak tra gli iceberg azzurri nella laguna glaciale di Jökulsárlón, sotto un cielo coperto',
    en: 'A line of kayaks among blue icebergs in the Jökulsárlón glacier lagoon, under an overcast sky',
    es: 'Una fila de kayaks entre icebergs azules en la laguna glaciar de Jökulsárlón, bajo un cielo cubierto',
  },
  viaggi: ['islanda-2023'],
  testi: {
    it: {
      titolo: 'Quanto costa un viaggio in Islanda: budget, auto, campeggi, cibo',
      titoloSeo: 'Quanto costa un viaggio in Islanda: budget 2027',
      descrizione:
        "Quanto costa un viaggio in Islanda: volo da 160 €, da 135 a oltre 400 € al giorno a persona, budget per 7, 10 e 14 giorni, auto, campeggi, cibo e terme.",
      lead:
        "Sul posto l'Islanda costa circa 135 € al giorno a persona in campeggio, 255 € in fascia media e da 440 € in fascia alta, voli esclusi. I voli dall'Italia invece costano poco: in media circa 250 € andata e ritorno.",
      corpo: `Un viaggio in Islanda di una settimana, per una persona in camera doppia o in tenda, costa indicativamente **135 € al giorno** in fascia economica, **255 € al giorno** in fascia media e **da 440 € al giorno** in fascia alta, più il volo. È uno dei Paesi più cari d'Europa: secondo Eurostat, nel 2024 i prezzi al consumo erano del **73% più alti della media dell'Unione**, e gli alcolici quasi tre volte. Le voci che pesano sono l'auto, gli alloggi e il cibo al ristorante. Le cifre vengono dai dati del sito e dai prezzi controllati a dicembre 2026; dove scrivo in prima persona è il mio viaggio in tenda di fine luglio 2023.

Il cambio, per orientarsi: a fine dicembre 2026 **un euro vale circa 136 corone islandesi** (135,6 secondo la BCE il 28 dicembre). Quindi 1.000 corone sono circa 7,40 €.

## Quanto costa l'Islanda al giorno?

Spesa media al giorno a persona, in doppia o in tenda, voli esclusi:

| Voce | Economico | Medio | Comfort |
|---|---|---|---|
| Dormire | 35 € | 90 € | 180 € |
| Mangiare | 40 € | 70 € | 110 € |
| Trasporti (auto, benzina) | 40 € | 50 € | 70 € |
| Attività e ingressi | 20 € | 45 € | 80 € |
| **Totale al giorno** | **135 €** | **255 €** | **440 €** |

La fascia economica vale per chi dorme in campeggio e cucina da sé. Con hostel e guesthouse si passa quasi subito a quella media.

## Quanto costa una settimana, 10 giorni o due settimane in Islanda?

Moltiplicando le spese al giorno, a persona e senza il volo:

| Durata | Economico | Medio | Comfort |
|---|---|---|---|
| 7 giorni | circa 945 € | circa 1.785 € | circa 3.080 € |
| 10 giorni | circa 1.350 € | circa 2.550 € | circa 4.400 € |
| 14 giorni | circa 1.890 € | circa 3.570 € | circa 6.160 € |

Per il giro completo della Ring Road servono almeno 8-10 giorni. In fascia media, volo compreso, una settimana sta quindi intorno ai **2.000-2.100 € a persona**.

## Quanto costa il volo per l'Islanda?

Poco, rispetto al resto. Secondo KAYAK, a dicembre 2026 il volo **Milano-Keflavík** costava in media circa **252 €** andata e ritorno, con un prezzo tipico tra **163 e 370 €**. Maggio è il mese più economico (circa 140 €), agosto il più caro (circa 461 €). Da Milano ci sono voli diretti di easyJet e Wizz Air, circa quattro ore e mezza; da Roma vola diretto Icelandair. PLAY ha chiuso a settembre 2025.

Dall'aeroporto a Reykjavík il **Flybus** costa **3.999 corone**, il bus **Strætó 55** 2.400 corone ma ha poche corse. Io all'arrivo ho preso il 55 fino alla fermata Kellir, a Keflavík, in una ventina di minuti: circa 4 €.

## L'auto a noleggio: la voce più pesante

Per girare l'isola l'auto è quasi obbligata, e in luglio e agosto costa più del doppio che in inverno. Tre cose da sapere prima di firmare:

- **La tassa chilometrica:** dal 1° gennaio 2026 in Islanda tutti i veicoli pagano una tassa a chilometro, **6,95 corone al km** per le auto, che ha preso il posto delle accise sulla benzina. I noleggiatori la ribaltano sul cliente, a chilometro o a forfait giornaliero: un giro della Ring Road di 1.300-1.500 km vale circa 9.000-10.500 corone solo di tassa. Va chiesto prima come viene calcolata.
- **La benzina:** circa **1,80 € al litro** a Reykjavík a fine 2026. Ai distributori senza personale serve una carta con il PIN.
- **L'assicurazione:** la kasko base dei noleggi non copre ghiaia, sabbia, cenere, gomme e parabrezza. Sulla costa sud e nei fiordi la protezione per la ghiaia è quasi necessaria.

Io ho noleggiato l'auto da Sixt e la tenda sul posto, prenotando tutto con settimane di anticipo per fine luglio.

## Dormire: campeggio, guesthouse e hotel

Il campeggio è il modo più economico per vedere l'Islanda in estate. Nei campeggi del parco nazionale Vatnajökull, come Skaftafell e Ásbyrgi, si pagano **2.800 corone a persona a notte**, gratis sotto i 16 anni. Gli altri campeggi della Ring Road stanno su cifre simili, con le docce spesso a parte. Come organizzarsi, dalla tenda al sacco a pelo, è nella guida all'[Islanda in tenda](/consigli/islanda-in-tenda).

Guesthouse e hotel costano molto di più, e in luglio e agosto sono pieni: lungo la costa sud e a Mývatn conviene prenotare mesi prima. Una camera doppia in fascia media rientra nei 90 € a persona della tabella; in alta stagione spesso li supera.

## Mangiare: il supermercato salva il budget

Il cibo al ristorante è caro. A dicembre 2026 un **hot dog** di Bæjarins Beztu a Reykjavík costava **920 corone**, una **birra alla spina** 1.750-1.900 corone, un **piatto principale** in un ristorante medio 4.000-6.000 corone. Io a Keflavík ho cenato da Kaffi Duus con un piatto di pesce misto per circa 30 €.

Per risparmiare si fa la spesa nei discount **Prís**, **Bónus** e **Krónan** e si cucina nei campeggi, che spesso hanno cucine al chiuso. Noi viaggiavamo con una cassa comune per la spesa, comoda in gruppo. Gli alcolici si vendono solo nei negozi statali Vínbúðin e costano moltissimo: conviene comprarli al duty-free di Keflavík, all'arrivo, prima di uscire dalla zona bagagli. Lo stesso vale per caffè e moka, da portare da casa.

## Escursioni, terme e parcheggi

- **Blue Lagoon:** da **12.990 corone**. In giro per l'isola ci sono terme più piccole e meno care, come i Vök Baths vicino a Egilsstaðir.
- **Jökulsárlón:** la barca anfibia tra gli iceberg costa **7.100 corone**. Io ho fatto il kayak con Ice Guide, circa un'ora e mezza tra iceberg e foche, ed è il ricordo più bello del viaggio.
- **Ghiacciaio:** il trekking sul Vatnajökull si fa solo con guida, ramponi e piccozza; io l'ho fatto con Troll Expeditions.
- **Balene:** whale watching da Húsavík circa **12.490 corone**, da Reykjavík circa 13.990.
- **Parcheggi:** a pagamento in molti luoghi famosi. Þingvellir 1.000 corone, Skaftafell e Jökulsárlón 1.110 corone al giorno, con lo sconto del 50% sul secondo parcheggio del parco nello stesso giorno. Geysir, Gullfoss e molte cascate sono a ingresso libero.

## Come spendere meno in Islanda

- Partire a **maggio, inizio giugno o settembre**, quando voli e auto costano meno: il calendario è nella guida su [quando andare in Islanda](/consigli/quando-andare-in-islanda).
- Dormire in campeggio e cucinare, con la spesa nei discount.
- Viaggiare in tre o quattro e dividere auto, benzina e tassa chilometrica.
- Comprare gli alcolici al duty-free dell'arrivo.
- Scegliere una o due escursioni a pagamento: molti dei posti più belli, dalle cascate alle spiagge nere, sono gratis.

## Domande frequenti

**Quanto costa una settimana in Islanda?**
Sul posto circa 945 € a persona in campeggio e circa 1.785 € in fascia media, più il volo, in media circa 250 € andata e ritorno dall'Italia.

**Quanto si spende al giorno in Islanda?**
Circa 135 € a persona dormendo in campeggio e cucinando, 255 € in fascia media con guesthouse e qualche ristorante, da 440 € in fascia alta.

**L'Islanda è cara per i turisti?**
Sì: secondo Eurostat nel 2024 i prezzi al consumo erano del 73% sopra la media dell'Unione, e gli alcolici quasi tre volte. I voli però costano poco, e molte attrazioni naturali sono gratuite.

**Quanto costa il volo per l'Islanda dall'Italia?**
Da Milano in media circa 252 € andata e ritorno, di solito tra 163 e 370 €. Maggio è il mese più economico, agosto il più caro.

**Quanto costa noleggiare un'auto in Islanda?**
Dipende molto dalla stagione: in estate più del doppio che in inverno. Al prezzo vanno aggiunte la benzina, circa 1,80 € al litro, la tassa chilometrica di 6,95 corone al km dal 2026 e l'assicurazione per la ghiaia.

**Quanto costa il campeggio in Islanda?**
Nei campeggi del parco Vatnajökull 2.800 corone a persona a notte nel 2026, circa 21 €. Gli altri campeggi della Ring Road hanno prezzi simili.

Per confrontare la spesa con la Norvegia c'è la guida [Islanda o Norvegia](/consigli/islanda-o-norvegia); tutte le tappe sono nella pagina dell'[Islanda](/destinazioni/islanda).`,
    },
    en: {
      titolo: 'How much does a trip to Iceland cost? Budget, car, camping, food',
      titoloSeo: 'How much does a trip to Iceland cost? 2027 budget',
      descrizione:
        'How much a trip to Iceland costs: flights from €160, €135 to €440+ a day per person, budgets for 7, 10 and 14 days, car hire, campsites, food, lagoons.',
      lead:
        'On the ground Iceland costs about €135 a day per person camping, €255 mid-range and from €440 at the top end, flights excluded. Flights from Italy, on the other hand, are cheap: about €250 return on average.',
      corpo: `A one-week trip to Iceland, for one person sharing a double room or a tent, costs roughly **€135 a day** on a budget, **€255 a day** mid-range and **from €440 a day** at the top end, plus the flight. It is one of the most expensive countries in Europe: according to Eurostat, in 2024 consumer prices were **73% above the EU average**, and alcohol almost three times. The big costs are the car, accommodation and eating out. The figures come from this site's data and prices checked in December 2026; where I write in the first person, it is my camping trip in late July 2023.

For reference: at the end of December 2026 **one euro buys about 136 Icelandic krónur** (135.6 at the ECB rate of 28 December). So 1,000 krónur is about €7.40.

## How much does Iceland cost per day?

Average daily spend per person, sharing a double room or a tent, flights excluded:

| Item | Budget | Mid-range | Comfort |
|---|---|---|---|
| Accommodation | €35 | €90 | €180 |
| Food | €40 | €70 | €110 |
| Transport (car, fuel) | €40 | €50 | €70 |
| Activities and tickets | €20 | €45 | €80 |
| **Total per day** | **€135** | **€255** | **€440** |

The budget tier assumes campsites and self-catering. With hostels and guesthouses you move into mid-range almost immediately.

## How much does a week, 10 days or two weeks in Iceland cost?

Multiplying the daily figures, per person and without the flight:

| Length | Budget | Mid-range | Comfort |
|---|---|---|---|
| 7 days | about €945 | about €1,785 | about €3,080 |
| 10 days | about €1,350 | about €2,550 | about €4,400 |
| 14 days | about €1,890 | about €3,570 | about €6,160 |

The full Ring Road needs at least 8-10 days. A mid-range week, flight included, comes to around **€2,000-2,100 per person**.

## How much is a flight to Iceland?

Not much, compared with the rest. According to KAYAK, in December 2026 a **Milan-Keflavík** return averaged about **€252**, with a typical fare between **€163 and €370**. May is the cheapest month (about €140), August the dearest (about €461). From Milan there are direct flights with easyJet and Wizz Air, about four and a half hours; Icelandair flies direct from Rome. PLAY shut down in September 2025.

From the airport to Reykjavík the **Flybus** costs **3,999 krónur**, the **Strætó 55** bus 2,400 krónur but with few departures. On arrival I took the 55 to the Kellir stop in Keflavík town, about twenty minutes: around €4.

## Car hire: the biggest cost

To travel around the island a car is almost a must, and in July and August it costs more than twice as much as in winter. Three things to know before signing:

- **The kilometre fee:** since 1 January 2026 every vehicle in Iceland pays a per-kilometre fee, **6.95 krónur per km** for cars, which replaced the fuel duty. Rental companies pass it on, per kilometre or as a daily flat rate: a 1,300-1,500 km Ring Road trip is worth about 9,000-10,500 krónur in fee alone. Ask how it is charged before you book.
- **Fuel:** about **€1.80 a litre** in Reykjavík at the end of 2026. Unstaffed pumps need a card with a PIN.
- **Insurance:** basic rental CDW does not cover gravel, sand, ash, tyres or windscreen. On the south coast and in the fjords, gravel protection is close to essential.

I rented the car from Sixt and the tent locally, booking everything weeks ahead for late July.

## Accommodation: camping, guesthouses and hotels

Camping is the cheapest way to see Iceland in summer. At the campsites of Vatnajökull National Park, such as Skaftafell and Ásbyrgi, you pay **2,800 krónur per person per night**, free under 16. Other Ring Road campsites charge similar amounts, often with showers extra. How to organise it, from tent to sleeping bag, is in the [Iceland camping guide](/consigli/islanda-in-tenda).

Guesthouses and hotels cost much more, and in July and August they are full: on the south coast and at Mývatn, book months ahead. A mid-range double fits the €90 per person in the table; in high season it often goes over.

## Food: the supermarket saves the budget

Eating out is expensive. In December 2026 a **hot dog** at Bæjarins Beztu in Reykjavík cost **920 krónur**, a **draught beer** 1,750-1,900 krónur, a **main course** at a mid-range restaurant 4,000-6,000 krónur. In Keflavík I had a mixed fish plate at Kaffi Duus for about €30.

To save, shop at the discount chains **Prís**, **Bónus** and **Krónan** and cook at the campsites, which often have indoor kitchens. We travelled with a shared kitty for groceries, handy in a group. Alcohol is sold only in the state-run Vínbúðin shops and is very expensive: buy it at Keflavík duty-free on arrival, before you leave the baggage hall. The same goes for coffee and a moka pot, best brought from home.

## Tours, lagoons and parking

- **Blue Lagoon:** from **12,990 krónur**. Around the island there are smaller, cheaper hot pools, such as Vök Baths near Egilsstaðir.
- **Jökulsárlón:** the amphibian boat among the icebergs costs **7,100 krónur**. I did the kayak with Ice Guide, about an hour and a half among icebergs and seals, and it is the best memory of the trip.
- **Glacier:** the Vatnajökull glacier hike is guided only, with crampons and ice axe; I did it with Troll Expeditions.
- **Whales:** whale watching from Húsavík about **12,490 krónur**, from Reykjavík about 13,990.
- **Parking:** paid at many famous spots. Þingvellir 1,000 krónur, Skaftafell and Jökulsárlón 1,110 krónur a day, with 50% off a second park site on the same day. Geysir, Gullfoss and many waterfalls are free.

## How to spend less in Iceland

- Travel in **May, early June or September**, when flights and cars are cheaper: the calendar is in the guide to the [best time to visit Iceland](/consigli/quando-andare-in-islanda).
- Camp and cook, shopping at the discount supermarkets.
- Travel in threes or fours and split car, fuel and kilometre fee.
- Buy alcohol at duty-free on arrival.
- Pick one or two paid tours: many of the best places, from waterfalls to black beaches, are free.

## Frequently asked questions

**How much money do I need for a week in Iceland?**
On the ground about €945 per person camping and about €1,785 mid-range, plus the flight, on average about €250 return from Italy.

**How much does Iceland cost per day?**
About €135 per person camping and self-catering, €255 mid-range with guesthouses and some restaurants, from €440 at the top end.

**Is Iceland expensive for tourists?**
Yes: according to Eurostat, in 2024 consumer prices were 73% above the EU average, and alcohol almost three times. Flights are cheap, though, and many natural sights are free.

**How much is a flight to Iceland from Europe?**
From Milan about €252 return on average, usually between €163 and €370. May is the cheapest month, August the dearest.

**How much does it cost to rent a car in Iceland?**
It depends a lot on the season: in summer more than twice the winter price. On top come fuel, about €1.80 a litre, the kilometre fee of 6.95 krónur per km since 2026, and gravel insurance.

**How much does camping cost in Iceland?**
At Vatnajökull National Park campsites, 2,800 krónur per person per night in 2026, about €21. Other Ring Road campsites charge similar prices.

To compare costs with Norway, see [Iceland vs Norway](/consigli/islanda-o-norvegia); every stop is on the [Iceland](/destinazioni/islanda) page.`,
    },
    es: {
      titolo: 'Cuánto cuesta viajar a Islandia: presupuesto, coche, camping',
      titoloSeo: 'Cuánto cuesta viajar a Islandia: presupuesto 2027',
      descrizione:
        'Cuánto cuesta viajar a Islandia: vuelo desde 160 €, de 135 a más de 440 € al día, presupuesto para 7, 10 y 14 días, coche, campings, comida y lagunas.',
      lead:
        'Sobre el terreno Islandia cuesta unos 135 € al día por persona en camping, 255 € en gama media y desde 440 € en gama alta, sin vuelos. Los vuelos desde Italia, en cambio, son baratos: unos 250 € ida y vuelta de media.',
      corpo: `Un viaje de una semana a Islandia, por persona en habitación doble o en tienda, cuesta aproximadamente **135 € al día** en plan económico, **255 € al día** en gama media y **desde 440 € al día** en gama alta, más el vuelo. Es uno de los países más caros de Europa: según Eurostat, en 2024 los precios al consumo estaban un **73% por encima de la media de la UE**, y el alcohol casi el triple. Lo que más pesa es el coche, el alojamiento y comer fuera. Las cifras salen de los datos de la web y de precios comprobados en diciembre de 2026; donde escribo en primera persona es mi viaje en tienda de finales de julio de 2023.

Como referencia: a finales de diciembre de 2026 **un euro equivale a unas 136 coronas islandesas** (135,6 según el BCE el 28 de diciembre). Así que 1.000 coronas son unos 7,40 €.

## ¿Cuánto cuesta Islandia al día?

Gasto medio diario por persona, en doble o en tienda, sin vuelos:

| Partida | Económico | Medio | Confort |
|---|---|---|---|
| Alojamiento | 35 € | 90 € | 180 € |
| Comida | 40 € | 70 € | 110 € |
| Transporte (coche, gasolina) | 40 € | 50 € | 70 € |
| Actividades y entradas | 20 € | 45 € | 80 € |
| **Total al día** | **135 €** | **255 €** | **440 €** |

La franja económica es para quien duerme en camping y cocina. Con albergues y guesthouses se pasa casi enseguida a la media.

## ¿Cuánto cuesta una semana, 10 días o dos semanas en Islandia?

Multiplicando el gasto diario, por persona y sin el vuelo:

| Duración | Económico | Medio | Confort |
|---|---|---|---|
| 7 días | unos 945 € | unos 1.785 € | unos 3.080 € |
| 10 días | unos 1.350 € | unos 2.550 € | unos 4.400 € |
| 14 días | unos 1.890 € | unos 3.570 € | unos 6.160 € |

Para la Ring Road completa hacen falta al menos 8-10 días. Una semana en gama media, con vuelo, sale por unos **2.000-2.100 € por persona**.

## ¿Cuánto cuesta el vuelo a Islandia?

Poco, comparado con el resto. Según KAYAK, en diciembre de 2026 el vuelo **Milán-Keflavík** costaba de media unos **252 €** ida y vuelta, con un precio habitual entre **163 y 370 €**. Mayo es el mes más barato (unos 140 €), agosto el más caro (unos 461 €). Desde Milán hay vuelos directos de easyJet y Wizz Air, unas cuatro horas y media; desde Roma vuela directo Icelandair. PLAY cerró en septiembre de 2025.

Del aeropuerto a Reikiavik el **Flybus** cuesta **3.999 coronas**, el autobús **Strætó 55** 2.400 coronas pero con pocas salidas. Yo, al llegar, cogí el 55 hasta la parada Kellir, en Keflavík, unos veinte minutos: unos 4 €.

## El coche de alquiler: el gasto más grande

Para recorrer la isla el coche es casi obligatorio, y en julio y agosto cuesta más del doble que en invierno. Tres cosas que saber antes de firmar:

- **La tasa por kilómetro:** desde el 1 de enero de 2026 todos los vehículos en Islandia pagan una tasa por kilómetro, **6,95 coronas por km** para los coches, que sustituyó al impuesto sobre la gasolina. Las empresas de alquiler la repercuten al cliente, por kilómetro o con una tarifa diaria: una Ring Road de 1.300-1.500 km supone unas 9.000-10.500 coronas solo de tasa. Pregunta antes cómo se cobra.
- **La gasolina:** unos **1,80 € el litro** en Reikiavik a finales de 2026. En las gasolineras sin personal hace falta una tarjeta con PIN.
- **El seguro:** el seguro básico de los alquileres no cubre grava, arena, ceniza, neumáticos ni parabrisas. En la costa sur y en los fiordos la protección contra la grava es casi imprescindible.

Yo alquilé el coche con Sixt y la tienda allí mismo, reservando todo con semanas de antelación para finales de julio.

## Dormir: camping, guesthouses y hoteles

El camping es la forma más barata de ver Islandia en verano. En los campings del parque nacional Vatnajökull, como Skaftafell y Ásbyrgi, se pagan **2.800 coronas por persona y noche**, gratis para menores de 16. Los demás campings de la Ring Road tienen precios parecidos, a menudo con la ducha aparte. Cómo organizarse, de la tienda al saco de dormir, está en la guía de [Islandia en tienda](/consigli/islanda-in-tenda).

Guesthouses y hoteles cuestan mucho más, y en julio y agosto están llenos: en la costa sur y en Mývatn conviene reservar con meses de antelación. Una doble de gama media entra en los 90 € por persona de la tabla; en temporada alta a menudo los supera.

## Comer: el supermercado salva el presupuesto

Comer fuera es caro. En diciembre de 2026 un **perrito caliente** de Bæjarins Beztu en Reikiavik costaba **920 coronas**, una **cerveza de barril** 1.750-1.900 coronas, un **plato principal** en un restaurante medio 4.000-6.000 coronas. En Keflavík yo cené en Kaffi Duus un plato de pescado variado por unos 30 €.

Para ahorrar se compra en los supermercados de descuento **Prís**, **Bónus** y **Krónan** y se cocina en los campings, que a menudo tienen cocina cubierta. Nosotros viajábamos con un bote común para la compra, práctico en grupo. El alcohol se vende solo en las tiendas estatales Vínbúðin y es carísimo: conviene comprarlo en el duty-free de Keflavík, a la llegada, antes de salir de la zona de equipajes. Lo mismo vale para el café y la cafetera, mejor llevarlos de casa.

## Excursiones, lagunas termales y aparcamientos

- **Blue Lagoon:** desde **12.990 coronas**. Por la isla hay piscinas termales más pequeñas y baratas, como los Vök Baths cerca de Egilsstaðir.
- **Jökulsárlón:** el barco anfibio entre los icebergs cuesta **7.100 coronas**. Yo hice el kayak con Ice Guide, una hora y media entre icebergs y focas, y es el mejor recuerdo del viaje.
- **Glaciar:** el trekking por el Vatnajökull se hace solo con guía, crampones y piolet; yo lo hice con Troll Expeditions.
- **Ballenas:** avistamiento desde Húsavík unas **12.490 coronas**, desde Reikiavik unas 13.990.
- **Aparcamientos:** de pago en muchos lugares famosos. Þingvellir 1.000 coronas, Skaftafell y Jökulsárlón 1.110 coronas al día, con un 50% de descuento en un segundo aparcamiento del parque el mismo día. Geysir, Gullfoss y muchas cascadas son gratis.

## Cómo gastar menos en Islandia

- Viajar en **mayo, principios de junio o septiembre**, cuando vuelos y coches cuestan menos: el calendario está en la guía de [cuándo viajar a Islandia](/consigli/quando-andare-in-islanda).
- Dormir en camping y cocinar, con la compra en los supermercados de descuento.
- Viajar tres o cuatro y repartir coche, gasolina y tasa por kilómetro.
- Comprar el alcohol en el duty-free de llegada.
- Elegir una o dos excursiones de pago: muchos de los mejores lugares, de las cascadas a las playas negras, son gratis.

## Preguntas frecuentes

**¿Cuánto cuesta una semana en Islandia?**
Sobre el terreno unos 945 € por persona en camping y unos 1.785 € en gama media, más el vuelo, de media unos 250 € ida y vuelta desde Italia.

**¿Cuánto se gasta al día en Islandia?**
Unos 135 € por persona durmiendo en camping y cocinando, 255 € en gama media con guesthouses y algún restaurante, desde 440 € en gama alta.

**¿Es caro viajar a Islandia?**
Sí: según Eurostat, en 2024 los precios al consumo estaban un 73% por encima de la media de la UE, y el alcohol casi el triple. Los vuelos, en cambio, son baratos, y muchos lugares naturales son gratis.

**¿Cuánto cuesta el vuelo a Islandia desde Europa?**
Desde Milán unos 252 € ida y vuelta de media, normalmente entre 163 y 370 €. Mayo es el mes más barato, agosto el más caro.

**¿Cuánto cuesta alquilar un coche en Islandia?**
Depende mucho de la temporada: en verano más del doble que en invierno. Hay que sumar la gasolina, unos 1,80 € el litro, la tasa por kilómetro de 6,95 coronas desde 2026 y el seguro contra la grava.

**¿Cuánto cuesta un camping en Islandia?**
En los campings del parque Vatnajökull, 2.800 coronas por persona y noche en 2026, unos 21 €. Los demás campings de la Ring Road tienen precios parecidos.

Para comparar el gasto con Noruega está la guía [Islandia o Noruega](/consigli/islanda-o-norvegia); todas las etapas están en la página de [Islandia](/destinazioni/islanda).`,
    },
  },
}
