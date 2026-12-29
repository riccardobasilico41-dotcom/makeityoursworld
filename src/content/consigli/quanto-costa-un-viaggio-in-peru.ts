import type { Consiglio } from './tipi'

/*
 * Note di redazione (non visibili). Verifica: 29 dicembre 2026.
 *
 * Parole chiave: it «quanto costa un viaggio in Perù», «budget viaggio Perù», «quanto costa Machu
 * Picchu»; en «how much does a trip to Peru cost», «Peru trip cost», «Machu Picchu cost»; es
 * «cuánto cuesta viajar a Perú», «presupuesto viaje Perú», «cuánto cuesta ir a Machu Picchu».
 *
 * Dati del sito: spesa al giorno a persona in tre fasce da src/content/paesi-mesi/peru.ts
 * (60 / 125 / 265 €); i budget per 7, 10 e 14 giorni sono quelle cifre moltiplicate per i giorni,
 * voli esclusi.
 * Prezzi di treno (70-500 $ a tratta), bus navetta (24 $ A/R), Boleto Turístico (circa 130 soles),
 * Qorikancha, Maras, Vinicunca, tour del Titicaca (65-120 $), lodge di Tambopata (300-600 $ per 3
 * notti), Laguna 69, bus e taxi dall'aeroporto di Lima dai viaggi peru-itinerario e
 * peru-due-settimane. Prima persona solo dai viaggi: arrivato a Machu Picchu in tre modi (trek di
 * cinque giorni, pulmino fino a Hidroeléctrica e poi a piedi, treno in classe economica); nel giro
 * andino ad Aguas Calientes a piedi da Hidroeléctrica; consiglio di non farsi fregare dalle agenzie
 * di Cusco e Huaraz; trek di Santa Cruz fatto in autonomia.
 *
 * Fonti dei fatti non personali:
 * - Cambio BCRP 23/12/2026 (vendita): 1 € = 3,899 PEN, 1 $ = 3,497 PEN
 *   https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PD04648PD-PD04640PD/json/2026-12-15/2026-12-29 ;
 *   BCE 28/12/2026: 1 € = 1,0677 $.
 * - Voli A/R Roma-Lima: KAYAK, aggiornato 26/12/2026: media 1.131 €, tipico 949-1.372 €, gennaio il
 *   mese più economico (981 €), luglio (1.371 €) e agosto (1.336 €) i più cari
 *   https://www.kayak.it/voli/Roma-ROM/Lima-LIM
 * - Machu Picchu: 152 soles di ingresso per gli adulti stranieri più 11 soles di quota del SERNANP,
 *   circa 163 in tutto (Resolución Directoral 000006-2026-SERNANP/DUSRN; elpopular.pe 1/12/2026 per il
 *   2027; circuiti con montagna circa 211 soles, non confermato su fonte ufficiale).
 * - Numbeo Lima, aggiornato 26/12/2026: pasto economico 4,43 €, cena per due in ristorante medio
 *   32,19 €, birra 0,5 l 2,15 € https://www.numbeo.com/cost-of-living/in/Lima
 */
export const consiglioCostoPeru: Consiglio = {
  slug: 'quanto-costa-un-viaggio-in-peru',
  aggiornato: '2026-12-29',
  immagine: '/images/peru/binari-urubamba-machu-picchu-riccardo.jpg',
  imageAlt: {
    it: 'I binari del treno lungo il fiume Urubamba in piena, nella valle verde che porta a Machu Picchu',
    en: 'The railway tracks along the swollen Urubamba River, in the green valley that leads to Machu Picchu',
    es: 'Las vías del tren junto al río Urubamba crecido, en el valle verde que lleva a Machu Picchu',
  },
  viaggi: ['peru-due-settimane', 'peru-itinerario'],
  testi: {
    it: {
      titolo: 'Quanto costa un viaggio in Perù: budget, voli, Machu Picchu, treni',
      titoloSeo: 'Quanto costa un viaggio in Perù: budget 2027',
      descrizione:
        'Quanto costa un viaggio in Perù: volo da 950 €, da 60 a oltre 260 € al giorno a persona, budget per 7, 10 e 14 giorni, Machu Picchu, treno, Titicaca e Amazzonia.',
      lead:
        "Sul posto il Perù costa circa 60 € al giorno a persona in versione economica, 125 € in fascia media e da 265 € in fascia alta, voli esclusi. Il volo da Roma a Lima costa di solito 950-1.370 € andata e ritorno.",
      corpo: `Un viaggio in Perù di due settimane, per una persona in camera doppia, costa indicativamente **60 € al giorno** in fascia economica, **125 € al giorno** in fascia media e **da 265 € al giorno** in fascia alta, più il volo. Il Paese in sé è economico: si mangia e si dorme con poco, e i voli interni costano poco se presi in anticipo. Il budget si concentra su tre voci, **il treno per Machu Picchu, i trek organizzati e i lodge in Amazzonia**, che da sole possono valere più di tutto il resto del viaggio. Le cifre vengono dai viaggi del sito e dai prezzi controllati a dicembre 2026.

Il cambio, per orientarsi: a fine dicembre 2026 **un euro vale circa 3,9 soles** e un dollaro circa 3,5 (Banca centrale del Perù, 23 dicembre). Quindi 100 soles sono circa 26 €. I dollari sono accettati quasi ovunque nel circuito turistico, e treno, tour e lodge spesso sono in dollari.

## Quanto costa al giorno il Perù?

Spesa media al giorno a persona, in camera doppia, voli esclusi:

| Voce | Economico | Medio | Comfort |
|---|---|---|---|
| Dormire | 10 € | 35 € | 100 € |
| Mangiare | 15 € | 25 € | 50 € |
| Trasporti | 15 € | 25 € | 45 € |
| Attività e ingressi | 20 € | 40 € | 70 € |
| **Totale al giorno** | **60 €** | **125 €** | **265 €** |

Le attività pesano più che altrove: Machu Picchu, il Titicaca e i trek sono il motivo del viaggio, e costano.

## Quanto costa una settimana, 10 giorni o due settimane in Perù?

Moltiplicando le spese al giorno, sempre a persona e senza il volo:

| Durata | Economico | Medio | Comfort |
|---|---|---|---|
| 7 giorni | circa 420 € | circa 875 € | circa 1.855 € |
| 10 giorni | circa 600 € | circa 1.250 € | circa 2.650 € |
| 14 giorni | circa 840 € | circa 1.750 € | circa 3.710 € |

Con il volo intercontinentale, due settimane in fascia media stanno intorno ai **2.700-3.100 € a persona**; l'estensione in Amazzonia si aggiunge a parte.

## Quanto costa il volo per il Perù?

Secondo i dati di KAYAK aggiornati a dicembre 2026, **Roma-Lima** costa in media **1.131 €** andata e ritorno, con un prezzo tipico tra **949 e 1.372 €**. Il mese più economico è gennaio, i più cari luglio e agosto, proprio quelli della stagione secca sulle Ande. Poi servono i voli interni, Lima-Cusco o Lima-Arequipa e Cusco-Lima per il ritorno, economici se prenotati presto.

## Quanto costa Machu Picchu?

È la voce più cara del viaggio, e si compone di tre pezzi:

- **Ingresso:** circa **163 soles** per un adulto straniero, cioè 152 di biglietto più 11 di quota del SERNANP; circa 211 soles con Huayna Picchu o la Montaña Machu Picchu. Si compra solo sul portale ufficiale, tuboleto.cultura.pe.
- **Treno** da Ollantaytambo ad Aguas Calientes, PeruRail o IncaRail: **da 70 a 500 dollari a tratta** secondo la classe, dalla Expedition ai treni di lusso.
- **Bus navetta** da Aguas Calientes alla cittadella: **24 dollari** andata e ritorno.

Per una persona, tra ingresso, treno economico andata e ritorno e bus, si parte da circa **200 dollari**. Si può spendere meno: io a Machu Picchu ci sono arrivato in tre modi, con un trekking di cinque giorni, con il pulmino fino a Hidroeléctrica proseguendo a piedi, e in treno nella classe economica. Nel giro andino ad Aguas Calientes ci sono arrivato a piedi da Hidroeléctrica. Il confronto tra treno, Cammino Inca e Salkantay è nella pagina di [Machu Picchu](/destinazioni/peru/machu-picchu).

## Cusco, la Valle Sacra e le escursioni

- **Boleto Turístico del Cusco:** circa **130 soles**, valido 10 giorni, per Sacsayhuamán, Pisac, Ollantaytambo, Moray e altri siti. Non comprende il Qorikancha, circa 20 soles, né le saline di Maras, circa 20 soles in contanti.
- **Rainbow Mountain (Vinicunca):** tour da Cusco con partenza all'alba, più circa 25-30 soles di ingresso pagati alla comunità.
- **Titicaca:** tour di due giorni con la notte in famiglia ad Amantaní, indicativamente **65-120 dollari** a persona, con barca, guida e quasi tutti i pasti.
- **Huaraz e la Cordillera Blanca:** tra le zone più economiche del Perù; dal febbraio 2026 alla Laguna 69 si entra solo con un.agenzia autorizzata. Il trek di Santa Cruz io l'ho fatto in autonomia, ma oggi dovrebbe servire un operatore.

Il consiglio che do a tutti: non farsi fregare dalle agenzie, che a Cusco e a Huaraz si trovano a ogni angolo. Si confrontano più preventivi e si chiede cosa è incluso.

## L'Amazzonia

Un lodge nella riserva di **Tambopata**, vicino a Puerto Maldonado, costa indicativamente **300-600 dollari per tre notti**, tutto incluso: pasti, guida obbligatoria e uscite in barca. A questo si aggiunge il volo da Cusco o da Lima. È la voce che più fa salire il budget, ma se riesci dedica tempo all.Amazzonia: è incredibile. La scheda è nella pagina dell'[Amazzonia peruviana](/destinazioni/peru/amazzonia-peruviana).

## Trasporti: aeroporti, bus e voli interni

- **Dall'aeroporto di Lima:** bus Airport Express Lima fino a Miraflores circa **20-30 soles**; Uber e Cabify circa 55-105 soles dalla zona indicata in app; taxi solo dai banchi ufficiali dentro il terminal.
- **Bus turistici:** Arequipa-Puno in circa 6 ore, Puno-Cusco in circa 10 con le soste, circa 45-60 dollari con guida e pranzo. Solo le compagnie principali.

## Mangiare: dal menú al ceviche

Mangiare costa poco. A Lima, secondo Numbeo a dicembre 2026, un pasto semplice costa circa **4,50 €**, una cena per due in un ristorante medio circa **32 €**, una birra circa 2 €. Il menú del giorno nei locali di quartiere è la scelta più economica; i ristoranti più famosi di Lima e quelli turistici di Aguas Calientes costano molto di più. Gli indirizzi sono nella guida su [dove mangiare a Lima](/consigli/dove-mangiare-a-lima).

## Come spendere meno in Perù

- Partire ad **aprile, ottobre o novembre**, con meno gente e prezzi più bassi; il calendario è nella guida su [quando andare in Perù](/consigli/quando-andare-in-peru).
- Prenotare i voli interni e Machu Picchu con largo anticipo.
- Scegliere il treno più economico, o arrivare ad Aguas Calientes da Hidroeléctrica.
- Cambiare solo in banca o nelle casas de cambio autorizzate, mai per strada, e tenere banconote piccole.

## Domande frequenti

**Quanto costa un viaggio in Perù di 2 settimane?**
Sul posto circa 840 € a persona in fascia economica e circa 1.750 € in fascia media, in camera doppia, più il volo, di solito 950-1.370 € da Roma a Lima.

**Quanto si spende al giorno in Perù?**
Circa 60 € a persona in versione economica, 125 € in fascia media, da 265 € in fascia alta. Machu Picchu, trek e Amazzonia fanno la differenza.

**Quanto costa andare a Machu Picchu?**
Circa 163 soles di ingresso per uno straniero, 24 dollari di bus andata e ritorno e da 70 a 500 dollari a tratta di treno: dai 200 dollari in su a persona.

**Quanto costa il volo per il Perù dall'Italia?**
Da Roma a Lima in media 1.131 € andata e ritorno, di solito tra 949 e 1.372 €. Gennaio è il mese più economico, luglio e agosto i più cari.

**Il Perù è caro?**
Il Paese no: alloggi, cibo e trasporti locali costano meno che in Italia. Costano Machu Picchu, i trek organizzati e i lodge in Amazzonia.

**Meglio portare euro o dollari in Perù?**
Dollari: sono accettati quasi ovunque nel circuito turistico, mentre gli euro si cambiano solo in alcune banche e a un cambio sfavorevole.

Per confrontare la spesa con la Bolivia c'è la guida [Perù o Bolivia](/consigli/peru-o-bolivia); tutte le tappe sono nella pagina del [Perù](/destinazioni/peru).`,
    },
    en: {
      titolo: 'How much does a trip to Peru cost? Budget, flights, Machu Picchu, trains',
      titoloSeo: 'How much does a trip to Peru cost? 2027 budget',
      descrizione:
        'How much a trip to Peru costs: flights from €950, €60 to over €260 a day per person, budgets for 7, 10 and 14 days, Machu Picchu, the train, Titicaca and the Amazon.',
      lead:
        'On the ground, Peru costs about €60 a day per person on a budget, €125 mid-range and from €265 at the top end, flights excluded. A return flight from Rome to Lima usually costs €950-1,370.',
      corpo: `A two-week trip to Peru, for one person sharing a double room, costs roughly **€60 a day** on a budget, **€125 a day** mid-range and **from €265 a day** at the top end, plus the flight. The country itself is cheap: food and accommodation cost little, and domestic flights are cheap if booked early. The budget is concentrated in three items, **the Machu Picchu train, organised treks and Amazon lodges**, which on their own can be worth more than the rest of the trip. The figures come from the trips on this site and prices checked in December 2026.

The exchange rate, to get your bearings: at the end of December 2026 **one euro buys about 3.9 soles** and one dollar about 3.5 (Central Reserve Bank of Peru, 23 December). So 100 soles is about €26. Dollars are accepted almost everywhere on the tourist circuit, and the train, tours and lodges are often priced in dollars.

## How much does Peru cost per day?

Average daily spend per person, sharing a double room, flights excluded:

| Item | Budget | Mid-range | Comfort |
|---|---|---|---|
| Accommodation | €10 | €35 | €100 |
| Food | €15 | €25 | €50 |
| Transport | €15 | €25 | €45 |
| Activities and tickets | €20 | €40 | €70 |
| **Total per day** | **€60** | **€125** | **€265** |

Activities weigh more than elsewhere: Machu Picchu, Titicaca and the treks are the reason for the trip, and they cost money.

## How much do a week, 10 days or two weeks in Peru cost?

Multiplying the daily figures, per person and without the flight:

| Length | Budget | Mid-range | Comfort |
|---|---|---|---|
| 7 days | about €420 | about €875 | about €1,855 |
| 10 days | about €600 | about €1,250 | about €2,650 |
| 14 days | about €840 | about €1,750 | about €3,710 |

With the long-haul flight, two mid-range weeks come to around **€2,700-3,100 per person**; an Amazon extension comes on top.

## How much is the flight to Peru?

According to KAYAK data updated in December 2026, **Rome-Lima** costs on average **€1,131** return, with a typical price between **€949 and €1,372**. January is the cheapest month, July and August the priciest, exactly the Andean dry season. Then you need domestic flights, Lima-Cusco or Lima-Arequipa and Cusco-Lima to return, cheap if booked early.

## How much does Machu Picchu cost?

It is the biggest item of the trip, and it comes in three parts:

- **Entry:** about **163 soles** for a foreign adult, that is 152 for the ticket plus an 11-sole SERNANP fee; about 211 soles with Huayna Picchu or Machu Picchu Mountain. Tickets are only sold on the official portal, tuboleto.cultura.pe.
- **Train** from Ollantaytambo to Aguas Calientes, PeruRail or IncaRail: **$70 to $500 each way** depending on the class, from the Expedition to the luxury trains.
- **Shuttle bus** from Aguas Calientes to the citadel: **$24** return.

For one person, with entry, a return economy train and the bus, you start at about **$200**. You can spend less: I reached Machu Picchu in three ways, on a five-day trek, by minibus to Hidroeléctrica and then on foot, and by train in economy class. On the Andean route I walked to Aguas Calientes from Hidroeléctrica. The comparison of train, Inca Trail and Salkantay is on the [Machu Picchu](/destinazioni/peru/machu-picchu) page.

## Cusco, the Sacred Valley and excursions

- **Boleto Turístico del Cusco:** about **130 soles**, valid 10 days, for Sacsayhuamán, Pisac, Ollantaytambo, Moray and other sites. It does not include Qorikancha, about 20 soles, or the Maras salt pans, about 20 soles in cash.
- **Rainbow Mountain (Vinicunca):** a tour from Cusco leaving at dawn, plus about 25-30 soles entry paid to the community.
- **Titicaca:** two-day tour with a homestay night on Amantaní, roughly **$65-120** per person, with boat, guide and most meals.
- **Huaraz and the Cordillera Blanca:** among the cheapest areas of Peru; since February 2026 Laguna 69 can only be visited with an authorised agency. I did the Santa Cruz trek independently, but today an operator should be required.

The advice I give everyone: do not get ripped off by the agencies, which you find on every corner in Cusco and Huaraz. Compare several quotes and ask what is included.

## The Amazon

A lodge in the **Tambopata** reserve, near Puerto Maldonado, costs roughly **$300-600 for three nights**, all inclusive: meals, the compulsory guide and boat outings. Add the flight from Cusco or Lima. It is the item that pushes the budget up most, but if you can, make time for the Amazon: it is incredible. Details are on the [Peruvian Amazon](/destinazioni/peru/amazzonia-peruviana) page.

## Transport: airports, buses and domestic flights

- **From Lima airport:** Airport Express Lima bus to Miraflores about **20-30 soles**; Uber and Cabify about 55-105 soles from the pick-up zone shown in the app; taxis only from the official desks inside the terminal.
- **Tourist buses:** Arequipa-Puno about 6 hours, Puno-Cusco about 10 with stops, about $45-60 with guide and lunch. Main companies only.

## Food: from the menú to ceviche

Eating is cheap. In Lima, according to Numbeo in December 2026, a simple meal costs about **€4.50**, dinner for two in a mid-range restaurant about **€32**, a beer about €2. The daily menú in neighbourhood places is the cheapest option; Lima's famous restaurants and the tourist ones in Aguas Calientes cost much more. Addresses are in the guide to [where to eat in Lima](/consigli/dove-mangiare-a-lima).

## How to spend less in Peru

- Travel in **April, October or November**, with fewer people and lower prices; the calendar is in the guide on [when to visit Peru](/consigli/quando-andare-in-peru).
- Book domestic flights and Machu Picchu well ahead.
- Choose the cheapest train, or reach Aguas Calientes from Hidroeléctrica.
- Change money only at banks or authorised casas de cambio, never on the street, and keep small notes.

## Frequently asked questions

**How much does a 2-week trip to Peru cost?**
On the ground about €840 per person on a budget and about €1,750 mid-range, sharing a double room, plus the flight, usually €950-1,370 from Rome to Lima.

**How much do you spend per day in Peru?**
About €60 per person on a budget, €125 mid-range, from €265 at the top end. Machu Picchu, treks and the Amazon make the difference.

**How much does it cost to visit Machu Picchu?**
About 163 soles entry for a foreigner, $24 return for the bus and $70 to $500 each way for the train: from $200 per person upwards.

**How much is a flight to Peru from Italy?**
Rome to Lima averages €1,131 return, usually between €949 and €1,372. January is the cheapest month, July and August the priciest.

**Is Peru expensive?**
The country is not: accommodation, food and local transport cost less than in Italy. Machu Picchu, organised treks and Amazon lodges are what cost money.

**Should you bring euros or dollars to Peru?**
Dollars: they are accepted almost everywhere on the tourist circuit, while euros can only be changed at some banks and at a poor rate.

To compare costs with Bolivia, see [Peru or Bolivia](/consigli/peru-o-bolivia); every stop is on the [Peru](/destinazioni/peru) page.`,
    },
    es: {
      titolo: 'Cuánto cuesta viajar a Perú: presupuesto, vuelos, Machu Picchu, trenes',
      titoloSeo: 'Cuánto cuesta viajar a Perú: presupuesto 2027',
      descrizione:
        'Cuánto cuesta un viaje a Perú: vuelo desde 950 €, de 60 a más de 260 € al día por persona, presupuesto para 7, 10 y 14 días, Machu Picchu, tren, Titicaca y Amazonía.',
      lead:
        'Sobre el terreno, Perú cuesta unos 60 € al día por persona en versión económica, 125 € en gama media y desde 265 € en gama alta, sin vuelos. El vuelo de Roma a Lima suele costar 950-1.370 € ida y vuelta.',
      corpo: `Un viaje de dos semanas a Perú, para una persona en habitación doble, cuesta aproximadamente **60 € al día** en gama económica, **125 € al día** en gama media y **desde 265 € al día** en gama alta, más el vuelo. El país en sí es barato: se come y se duerme con poco, y los vuelos internos cuestan poco si se compran con antelación. El presupuesto se concentra en tres partidas, **el tren a Machu Picchu, los treks organizados y los lodges de la Amazonía**, que por sí solas pueden valer más que todo el resto del viaje. Las cifras salen de los viajes de la web y de precios comprobados en diciembre de 2026.

El cambio, para orientarse: a finales de diciembre de 2026 **un euro vale unos 3,9 soles** y un dólar unos 3,5 (Banco Central de Reserva del Perú, 23 de diciembre). Así que 100 soles son unos 26 €. Los dólares se aceptan casi en todas partes en el circuito turístico, y el tren, los tours y los lodges suelen tener precio en dólares.

## ¿Cuánto cuesta Perú al día?

Gasto medio diario por persona, en habitación doble, sin vuelos:

| Partida | Económico | Medio | Confort |
|---|---|---|---|
| Alojamiento | 10 € | 35 € | 100 € |
| Comida | 15 € | 25 € | 50 € |
| Transporte | 15 € | 25 € | 45 € |
| Actividades y entradas | 20 € | 40 € | 70 € |
| **Total al día** | **60 €** | **125 €** | **265 €** |

Las actividades pesan más que en otros países: Machu Picchu, el Titicaca y los treks son el motivo del viaje, y cuestan.

## ¿Cuánto cuesta una semana, 10 días o dos semanas en Perú?

Multiplicando el gasto diario, por persona y sin el vuelo:

| Duración | Económico | Medio | Confort |
|---|---|---|---|
| 7 días | unos 420 € | unos 875 € | unos 1.855 € |
| 10 días | unos 600 € | unos 1.250 € | unos 2.650 € |
| 14 días | unos 840 € | unos 1.750 € | unos 3.710 € |

Con el vuelo intercontinental, dos semanas en gama media rondan los **2.700-3.100 € por persona**; la extensión a la Amazonía va aparte.

## ¿Cuánto cuesta el vuelo a Perú?

Según los datos de KAYAK actualizados en diciembre de 2026, **Roma-Lima** cuesta de media **1.131 €** ida y vuelta, con un precio típico entre **949 y 1.372 €**. El mes más barato es enero, los más caros julio y agosto, justo los de la temporada seca andina. Después hacen falta los vuelos internos, Lima-Cusco o Lima-Arequipa y Cusco-Lima para la vuelta, baratos si se reservan pronto.

## ¿Cuánto cuesta Machu Picchu?

Es la partida más cara del viaje, y tiene tres partes:

- **Entrada:** unos **163 soles** para un adulto extranjero, es decir 152 de entrada más 11 de cargo del SERNANP; unos 211 soles con Huayna Picchu o la Montaña Machu Picchu. Solo se compra en el portal oficial, tuboleto.cultura.pe.
- **Tren** de Ollantaytambo a Aguas Calientes, PeruRail o IncaRail: **de 70 a 500 dólares por trayecto** según la clase, del Expedition a los trenes de lujo.
- **Bus** de Aguas Calientes a la ciudadela: **24 dólares** ida y vuelta.

Para una persona, entre entrada, tren económico de ida y vuelta y bus, se empieza en unos **200 dólares**. Se puede gastar menos: yo llegué a Machu Picchu de tres maneras, con un trek de cinco días, en combi hasta Hidroeléctrica y luego a pie, y en tren en clase económica. En la ruta andina llegué a Aguas Calientes a pie desde Hidroeléctrica. La comparación entre tren, Camino Inca y Salkantay está en la página de [Machu Picchu](/destinazioni/peru/machu-picchu).

## Cusco, el Valle Sagrado y las excursiones

- **Boleto Turístico del Cusco:** unos **130 soles**, válido 10 días, para Sacsayhuamán, Pisac, Ollantaytambo, Moray y otros sitios. No incluye el Qorikancha, unos 20 soles, ni las salineras de Maras, unos 20 soles en efectivo.
- **Montaña de Colores (Vinicunca):** tour desde Cusco con salida de madrugada, más unos 25-30 soles de entrada pagados a la comunidad.
- **Titicaca:** tour de dos días con noche en casa de una familia en Amantaní, aproximadamente **65-120 dólares** por persona, con barca, guía y casi todas las comidas.
- **Huaraz y la Cordillera Blanca:** de las zonas más baratas de Perú; desde febrero de 2026 a la Laguna 69 solo se entra con una agencia autorizada. El trek de Santa Cruz yo lo hice por mi cuenta, pero hoy debería hacer falta un operador.

El consejo que doy a todos: que no te engañen las agencias, que en Cusco y en Huaraz están en cada esquina. Compara varios presupuestos y pregunta qué está incluido.

## La Amazonía

Un lodge en la reserva de **Tambopata**, cerca de Puerto Maldonado, cuesta aproximadamente **300-600 dólares por tres noches**, todo incluido: comidas, guía obligatorio y salidas en barca. Hay que sumar el vuelo desde Cusco o Lima. Es la partida que más sube el presupuesto, pero si puedes, dedica tiempo a la Amazonía: es increíble. La ficha está en la página de la [Amazonía peruana](/destinazioni/peru/amazzonia-peruviana).

## Transporte: aeropuertos, autobuses y vuelos internos

- **Desde el aeropuerto de Lima:** bus Airport Express Lima hasta Miraflores unos **20-30 soles**; Uber y Cabify unos 55-105 soles desde la zona indicada en la app; taxis solo en los mostradores oficiales dentro de la terminal.
- **Buses turísticos:** Arequipa-Puno en unas 6 horas, Puno-Cusco en unas 10 con paradas, unos 45-60 dólares con guía y almuerzo. Solo las compañías principales.

## Comer: del menú al ceviche

Comer cuesta poco. En Lima, según Numbeo en diciembre de 2026, una comida sencilla cuesta unos **4,50 €**, una cena para dos en un restaurante medio unos **32 €**, una cerveza unos 2 €. El menú del día en los locales de barrio es la opción más barata; los restaurantes más famosos de Lima y los turísticos de Aguas Calientes cuestan mucho más. Las direcciones están en la guía de [dónde comer en Lima](/consigli/dove-mangiare-a-lima).

## Cómo gastar menos en Perú

- Viajar en **abril, octubre o noviembre**, con menos gente y precios más bajos; el calendario está en la guía de [cuándo viajar a Perú](/consigli/quando-andare-in-peru).
- Reservar con mucha antelación los vuelos internos y Machu Picchu.
- Elegir el tren más económico, o llegar a Aguas Calientes desde Hidroeléctrica.
- Cambiar solo en bancos o casas de cambio autorizadas, nunca en la calle, y llevar billetes pequeños.

## Preguntas frecuentes

**¿Cuánto cuesta un viaje a Perú de 2 semanas?**
Sobre el terreno unos 840 € por persona en gama económica y unos 1.750 € en gama media, en habitación doble, más el vuelo, normalmente 950-1.370 € de Roma a Lima.

**¿Cuánto se gasta al día en Perú?**
Unos 60 € por persona en versión económica, 125 € en gama media y desde 265 € en gama alta. Machu Picchu, los treks y la Amazonía marcan la diferencia.

**¿Cuánto cuesta ir a Machu Picchu?**
Unos 163 soles de entrada para un extranjero, 24 dólares de bus ida y vuelta y de 70 a 500 dólares por trayecto de tren: desde 200 dólares por persona.

**¿Cuánto cuesta el vuelo a Perú desde Italia?**
De Roma a Lima, de media 1.131 € ida y vuelta, normalmente entre 949 y 1.372 €. Enero es el mes más barato, julio y agosto los más caros.

**¿Perú es caro?**
El país no: alojamiento, comida y transporte local cuestan menos que en Italia. Lo caro es Machu Picchu, los treks organizados y los lodges de la Amazonía.

**¿Mejor llevar euros o dólares a Perú?**
Dólares: se aceptan casi en todas partes en el circuito turístico, mientras que los euros solo se cambian en algunos bancos y a un cambio desfavorable.

Para comparar el gasto con Bolivia está la guía [Perú o Bolivia](/consigli/peru-o-bolivia); todas las etapas están en la página de [Perú](/destinazioni/peru).`,
    },
  },
}
