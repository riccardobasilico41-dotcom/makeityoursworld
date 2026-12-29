import type { Consiglio } from './tipi'

/*
 * Note di redazione (non visibili). Verifica: 29 dicembre 2026.
 *
 * Parole chiave: it «quanto costa un viaggio in Giordania», «budget Giordania», «Jordan Pass
 * conviene», «quanto costa Petra»; en «how much does a trip to Jordan cost», «Jordan trip cost»,
 * «Jordan Pass worth it», «Petra ticket price»; es «cuánto cuesta viajar a Jordania»,
 * «presupuesto viaje Jordania», «precio entrada Petra».
 *
 * Dati del sito: spesa al giorno a persona in tre fasce da src/content/paesi-mesi/giordania.ts
 * (75 / 145 / 290 €); i budget per 7, 8 e 10 giorni sono quelle cifre moltiplicate per i giorni,
 * voli esclusi. Prima persona di Rick solo dal viaggio giordania-itinerario (27/12/2023-3/1/2024,
 * in gruppo con un DMC locale, prezzo del pacchetto non dato): cena di benvenuto da Zajal circa
 * 15 JOD; pranzo al sacco per il deserto 10 JOD; cammello per 45 minuti 20 JOD; extra
 * (cammellata, buggy, hammam) 10-40 JOD ciascuno; alcolici comprati a Madaba prima del deserto;
 * Aqaba zona economica speciale con alcolici meno cari. Prezzi dell'aeroporto (bus Sariyah circa
 * 3,50 JOD, taxi 25-30 JOD, Uber/Careem 15-25 JOD) dalla scheda del viaggio.
 *
 * Fonti dei fatti non personali:
 * - Cambio: il dinaro è agganciato al dollaro (0,709 JOD per dollaro, Central Bank of Jordan);
 *   con l'euro a 1,0677 dollari (BCE, 28/12/2026) 1 JOD vale circa 1,32 €.
 * - Jordan Pass: Wanderer 70 JOD (1 giorno a Petra), Explorer 75 (2), Expert 80 (3); visto
 *   incluso comprandolo prima dell'arrivo e restando almeno due notti
 *   https://www.jordanpass.jo/Contents/Prices.aspx
 * - Petra: 50 / 55 / 60 JOD per 1 / 2 / 3 giorni consecutivi a chi dorme almeno una notte in
 *   Giordania, 90 JOD in giornata senza pernottamento; under 12 gratis
 *   https://visitpetra.jo/en/Petrafees
 * - Visto all'arrivo 40 JOD (più fonti di settore concordi; il Jordan Pass lo azzera).
 * - Voli Italia-Amman: KAYAK aggiornato 28/12/2026, media 421 € A/R, febbraio 235 €, luglio 532 €,
 *   agosto 498 €; da Milano da 268 €, da Roma da 271 €; diretto Royal Jordanian
 *   https://www.kayak.it/voli/Italia-IT0/Amman-Aeroporto-Internazionale-Regina-Alia-AMM
 * - Numbeo Amman (aggiornato 16/12/2026): pasto economico 5 JOD, cena per due in ristorante medio
 *   42,30 JOD https://www.numbeo.com/cost-of-living/in/Amman
 * - Non dati perché non verificati: prezzi 2026 dei tour in jeep e dei campi di Wadi Rum (solo
 *   rivenditori, cifre discordanti), biglietto d'ingresso di Wadi Rum fuori dal Pass, Petra by
 *   Night, prezzi dei bus JETT.
 */
export const consiglioCostoGiordania: Consiglio = {
  slug: 'quanto-costa-un-viaggio-in-giordania',
  aggiornato: '2026-12-29',
  immagine: '/images/giordania/wadi-rum-teiera-fuoco-riccardo.jpg',
  imageAlt: {
    it: 'Fiamme di sterpi che avvolgono una teiera annerita sulla sabbia di Wadi Rum',
    en: 'Brushwood flames wrapping a blackened teapot on the sand of Wadi Rum',
    es: 'Llamas de ramas secas que envuelven una tetera ennegrecida sobre la arena de Wadi Rum',
  },
  viaggi: ['giordania-itinerario'],
  testi: {
    it: {
      titolo: 'Quanto costa un viaggio in Giordania: budget, Jordan Pass, Petra',
      titoloSeo: 'Quanto costa un viaggio in Giordania: budget 2027',
      descrizione:
        'Quanto costa un viaggio in Giordania: volo da circa 240 €, da 75 a 290 € al giorno a persona, budget per 7-10 giorni, Jordan Pass, Petra e Wadi Rum.',
      lead:
        "Sul posto la Giordania costa circa 75 € al giorno a persona in versione economica, 145 € in fascia media e da 290 € in fascia alta, voli esclusi. Il volo dall'Italia ad Amman costa in media circa 420 € andata e ritorno, e il Jordan Pass, da 70 dinari, conviene quasi sempre.",
      corpo: `Un viaggio in Giordania di una settimana, per una persona in camera doppia, costa indicativamente **75 € al giorno** in fascia economica, **145 € al giorno** in fascia media e **da 290 € al giorno** in fascia alta, più il volo. È più cara del Marocco: pesano gli ingressi, a partire da Petra, i trasferimenti con autista e le notti nel deserto. Le cifre vengono dai dati del sito e dai prezzi controllati a dicembre 2026; dove scrivo in prima persona è il mio viaggio di Capodanno, tra fine dicembre 2023 e inizio gennaio 2024.

Il cambio, per orientarsi: il dinaro giordano è agganciato al dollaro, e a fine dicembre 2026 **un dinaro vale circa 1,32 €**. Quindi 10 dinari sono circa 13 €, e 50 dinari circa 66 €.

## Quanto costa la Giordania al giorno?

Spesa media al giorno a persona, in camera doppia, voli esclusi:

| Voce | Economico | Medio | Comfort |
|---|---|---|---|
| Dormire | 20 € | 45 € | 120 € |
| Mangiare | 15 € | 30 € | 60 € |
| Trasporti | 15 € | 30 € | 50 € |
| Attività e ingressi | 25 € | 40 € | 60 € |
| **Totale al giorno** | **75 €** | **145 €** | **290 €** |

La voce ingressi si abbassa molto con il **Jordan Pass**, che copre Petra, Jerash, Karak, Wadi Rum e decine di altri siti, più il visto.

## Quanto costa una settimana o dieci giorni in Giordania?

Moltiplicando le spese al giorno, a persona e senza il volo:

| Durata | Economico | Medio | Comfort |
|---|---|---|---|
| 7 giorni | circa 525 € | circa 1.015 € | circa 2.030 € |
| 8 giorni | circa 600 € | circa 1.160 € | circa 2.320 € |
| 10 giorni | circa 750 € | circa 1.450 € | circa 2.900 € |

Una settimana in fascia media, volo compreso, sta intorno ai **1.450 € a persona**. Otto giorni bastano per vedere quasi tutto il Paese, da Amman ad Aqaba.

## Il Jordan Pass conviene?

Quasi sempre. Il Jordan Pass si compra online prima di partire e include il **visto d'ingresso**, se si resta almeno due notti, e gli ingressi a più di 40 siti. Costa:

- **Jordan Wanderer:** 70 dinari, con un giorno a Petra.
- **Jordan Explorer:** 75 dinari, con due giorni consecutivi.
- **Jordan Expert:** 80 dinari, con tre giorni consecutivi.

Il conto è semplice: il visto all'arrivo costa 40 dinari e Petra da sola 50 dinari per un giorno, quindi già con queste due voci il pass più economico fa risparmiare 20 dinari. Sul giro classico sono compresi Petra, Jerash, il castello di Karak, Wadi Rum e la Cittadella di Amman.

## Quanto costa Petra?

Senza Jordan Pass, per chi dorme almeno una notte in Giordania: **50 dinari** per un giorno, **55** per due, **60** per tre, sempre consecutivi. Chi arriva in giornata, per esempio da Israele o da una crociera ad Aqaba, senza dormire nel Paese, paga **90 dinari**. I bambini sotto i 12 anni entrano gratis. Petra apre alle 6 e d'inverno chiude verso le 16-17: un giorno basta per il Siq, il Tesoro e la salita al Monastero, due giorni permettono di vederla con calma.

## Quanto costa il volo per la Giordania?

Secondo KAYAK, a dicembre 2026 il volo andata e ritorno dall'Italia ad **Amman** costava in media **421 €**, con tariffe da circa 270 € da Milano e da Roma. Il diretto è con **Royal Jordanian**. **Febbraio** è il mese più economico (circa 235 €), **luglio** e **agosto** i più cari (oltre 490 €).

## Dall'aeroporto e trasporti

L'aeroporto Queen Alia è a circa 35 km da Amman. Il **bus Sariyah Airport Express** costa circa 3,50 dinari e arriva in città in 45-60 minuti; il **taxi giallo** ufficiale circa 25-30 dinari; **Uber e Careem** circa 15-25. Per il giro conviene un autista o un'auto a noleggio: le distanze sono brevi, ma i bus tra le città sono pochi. Io avevo i transfer organizzati da un'agenzia locale per tutto il percorso, con tratte fino a quattro ore e mezza tra Aqaba e Amman.

## Mangiare e dormire

Ad Amman, secondo Numbeo, un pasto in un locale semplice costa circa **5 dinari**, una cena per due in un ristorante medio circa **42 dinari**. La mia cena di benvenuto da Zajal, ad Amman, è costata circa 15 dinari. Gli alcolici costano cari e nelle zone più conservatrici si trovano poco: noi li abbiamo comprati a Madaba prima di andare nel deserto. Aqaba è zona economica speciale, e lì costano meno. A Wadi Rum si dorme nei campi tendati, con la cena beduina al campo: a Capodanno vanno prenotati con largo anticipo.

## Escursioni ed extra: i prezzi veri

- **Cammello a Wadi Rum:** io ho pagato 20 dinari per 45 minuti.
- **Extra come cammellate, buggy nel deserto o hammam:** nel mio viaggio tra 10 e 40 dinari ciascuno.
- **Pranzo al sacco per il deserto:** 10 dinari, comprato in una pasticceria lungo la strada.
- **Monte Nebo:** biglietto di pochi dinari; **Little Petra** a ingresso libero.

## Come spendere meno in Giordania

- Comprare il **Jordan Pass** prima di partire.
- Viaggiare a **febbraio**, a **novembre** o a inizio **marzo**, con voli più economici: il calendario è nella guida su [quando andare in Giordania](/consigli/quando-andare-in-giordania).
- Dormire almeno una notte in Giordania prima di Petra: chi la visita in giornata paga 90 dinari invece di 50.
- Dividere autista o auto a noleggio in tre o quattro.
- Mangiare falafel, hummus e shawarma nei locali di Amman, lontano dagli hotel.

## Domande frequenti

**Quanto costa una settimana in Giordania?**
Sul posto circa 525 € a persona in fascia economica e circa 1.015 € in fascia media, in camera doppia, più il volo, in media circa 420 € dall'Italia.

**Quanto si spende al giorno in Giordania?**
Circa 75 € a persona in versione economica, 145 € in fascia media, da 290 € in fascia alta. Ingressi e trasferimenti sono le voci che pesano di più.

**Quanto costa l'ingresso a Petra?**
50 dinari per un giorno, 55 per due e 60 per tre a chi dorme almeno una notte in Giordania; 90 dinari in giornata senza pernottamento. Con il Jordan Pass è compreso.

**Il Jordan Pass conviene?**
Sì, quasi sempre: da 70 dinari, include il visto, che costa 40 dinari, e Petra, che da sola ne costa 50. Va comprato prima di arrivare e serve restare almeno due notti.

**Quanto costa il volo per Amman dall'Italia?**
In media circa 420 € andata e ritorno. Febbraio è il mese più economico, luglio e agosto i più cari.

**La Giordania è cara?**
Più del Marocco: gli ingressi sono alti e i trasferimenti con autista pesano. Il Jordan Pass e i locali di strada aiutano a tenere basso il conto.

Per confrontare la spesa con il Marocco c'è la guida [Marocco o Giordania](/consigli/marocco-o-giordania); tutte le tappe, da [Petra](/destinazioni/giordania/petra) a [Wadi Rum](/destinazioni/giordania/wadi-rum) e [Aqaba](/destinazioni/giordania/aqaba), sono nella pagina della [Giordania](/destinazioni/giordania).`,
    },
    en: {
      titolo: 'How much does a trip to Jordan cost? Budget, Jordan Pass, Petra',
      titoloSeo: 'How much does a trip to Jordan cost? 2027 budget',
      descrizione:
        'How much a trip to Jordan costs: flights from about €240, €75 to €290 a day per person, budgets for 7-10 days, the Jordan Pass, Petra and Wadi Rum.',
      lead:
        'On the ground Jordan costs about €75 a day per person on a budget, €145 mid-range and from €290 at the top end, flights excluded. A return flight from Italy to Amman averages about €420, and the Jordan Pass, from 70 dinars, almost always pays off.',
      corpo: `A one-week trip to Jordan, for one person sharing a double room, costs roughly **€75 a day** on a budget, **€145 a day** mid-range and **from €290 a day** at the top end, plus the flight. It is dearer than Morocco: what weighs most is entry fees, starting with Petra, transfers with a driver and nights in the desert. The figures come from this site's data and prices checked in December 2026; where I write in the first person, it is my New Year trip, from late December 2023 to early January 2024.

For reference: the Jordanian dinar is pegged to the dollar, and at the end of December 2026 **one dinar is worth about €1.32**. So 10 dinars is about €13, and 50 dinars about €66.

## How much does Jordan cost per day?

Average daily spend per person, sharing a double room, flights excluded:

| Item | Budget | Mid-range | Comfort |
|---|---|---|---|
| Accommodation | €20 | €45 | €120 |
| Food | €15 | €30 | €60 |
| Transport | €15 | €30 | €50 |
| Activities and tickets | €25 | €40 | €60 |
| **Total per day** | **€75** | **€145** | **€290** |

The ticket item drops a lot with the **Jordan Pass**, which covers Petra, Jerash, Karak, Wadi Rum and dozens of other sites, plus the visa.

## How much does a week or ten days in Jordan cost?

Multiplying the daily figures, per person and without the flight:

| Length | Budget | Mid-range | Comfort |
|---|---|---|---|
| 7 days | about €525 | about €1,015 | about €2,030 |
| 8 days | about €600 | about €1,160 | about €2,320 |
| 10 days | about €750 | about €1,450 | about €2,900 |

A mid-range week, flight included, comes to around **€1,450 per person**. Eight days are enough to see almost the whole country, from Amman to Aqaba.

## Is the Jordan Pass worth it?

Almost always. The Jordan Pass is bought online before you travel and includes the **entry visa**, if you stay at least two nights, and entry to more than 40 sites. It costs:

- **Jordan Wanderer:** 70 dinars, with one day at Petra.
- **Jordan Explorer:** 75 dinars, with two consecutive days.
- **Jordan Expert:** 80 dinars, with three consecutive days.

The maths is simple: the visa on arrival costs 40 dinars and Petra alone 50 dinars for one day, so with just those two the cheapest pass saves you 20 dinars. On the classic route Petra, Jerash, Karak Castle, Wadi Rum and the Amman Citadel are all included.

## How much is the Petra ticket?

Without the Jordan Pass, for anyone staying at least one night in Jordan: **50 dinars** for one day, **55** for two, **60** for three, always consecutive. Day visitors who do not sleep in the country, for example from Israel or a cruise to Aqaba, pay **90 dinars**. Children under 12 go in free. Petra opens at 6 a.m. and in winter closes around 4-5 p.m.: one day is enough for the Siq, the Treasury and the climb to the Monastery, two days let you see it calmly.

## How much is the flight to Jordan?

According to KAYAK, in December 2026 a return flight from Italy to **Amman** averaged **€421**, with fares from about €270 from Milan and Rome. The direct flight is with **Royal Jordanian**. **February** is the cheapest month (about €235), **July** and **August** the dearest (over €490).

## From the airport and getting around

Queen Alia airport is about 35 km from Amman. The **Sariyah Airport Express bus** costs about 3.50 dinars and reaches the city in 45-60 minutes; the official **yellow taxi** about 25-30 dinars; **Uber and Careem** about 15-25. For the route, a driver or a rental car works best: distances are short, but buses between towns are few. I had transfers arranged by a local agency for the whole trip, with legs of up to four and a half hours between Aqaba and Amman.

## Food and accommodation

In Amman, according to Numbeo, a meal at a simple place costs about **5 dinars**, dinner for two at a mid-range restaurant about **42 dinars**. My welcome dinner at Zajal, in Amman, cost about 15 dinars. Alcohol is expensive and hard to find in the more conservative areas: we bought ours in Madaba before heading to the desert. Aqaba is a special economic zone, and it costs less there. In Wadi Rum you sleep in tented camps, with a Bedouin dinner at the camp: at New Year, book well ahead.

## Excursions and extras: real prices

- **Camel ride in Wadi Rum:** I paid 20 dinars for 45 minutes.
- **Extras such as camel rides, desert buggies or a hammam:** between 10 and 40 dinars each on my trip.
- **Packed lunch for the desert:** 10 dinars, bought at a pastry shop on the way.
- **Mount Nebo:** a ticket of a few dinars; **Little Petra** is free.

## How to spend less in Jordan

- Buy the **Jordan Pass** before you go.
- Travel in **February**, **November** or early **March**, with cheaper flights: the calendar is in the guide to [the best time to visit Jordan](/consigli/quando-andare-in-giordania).
- Sleep at least one night in Jordan before Petra: day visitors pay 90 dinars instead of 50.
- Share a driver or a rental car among three or four.
- Eat falafel, hummus and shawarma in Amman's local places, away from the hotels.

## Frequently asked questions

**How much does a week in Jordan cost?**
On the ground about €525 per person on a budget and about €1,015 mid-range, sharing a double room, plus the flight, on average about €420 from Italy.

**How much do you spend per day in Jordan?**
About €75 per person on a budget, €145 mid-range, from €290 at the top end. Entry fees and transfers are the biggest items.

**How much does it cost to enter Petra?**
50 dinars for one day, 55 for two and 60 for three if you stay at least one night in Jordan; 90 dinars for a day visit without an overnight stay. It is included in the Jordan Pass.

**Is the Jordan Pass worth it?**
Yes, almost always: from 70 dinars, it includes the visa, which costs 40 dinars, and Petra, which alone costs 50. Buy it before you arrive and stay at least two nights.

**How much is a flight to Amman from Italy?**
On average about €420 return. February is the cheapest month, July and August the dearest.

**Is Jordan expensive?**
More than Morocco: entry fees are high and transfers with a driver add up. The Jordan Pass and street food help keep the bill down.

To compare costs with Morocco, see [Morocco or Jordan](/consigli/marocco-o-giordania); every stop, from [Petra](/destinazioni/giordania/petra) to [Wadi Rum](/destinazioni/giordania/wadi-rum) and [Aqaba](/destinazioni/giordania/aqaba), is on the [Jordan](/destinazioni/giordania) page.`,
    },
    es: {
      titolo: 'Cuánto cuesta viajar a Jordania: presupuesto, Jordan Pass, Petra',
      titoloSeo: 'Cuánto cuesta viajar a Jordania: presupuesto 2027',
      descrizione:
        'Cuánto cuesta un viaje a Jordania: vuelo desde unos 240 €, de 75 a 290 € al día por persona, presupuesto para 7-10 días, Jordan Pass, Petra y Wadi Rum.',
      lead:
        'Sobre el terreno Jordania cuesta unos 75 € al día por persona en versión económica, 145 € en gama media y desde 290 € en gama alta, sin vuelos. El vuelo de ida y vuelta desde Italia a Amán cuesta de media unos 420 €, y el Jordan Pass, desde 70 dinares, casi siempre compensa.',
      corpo: `Un viaje de una semana a Jordania, para una persona en habitación doble, cuesta más o menos **75 € al día** en gama económica, **145 € al día** en gama media y **desde 290 € al día** en gama alta, más el vuelo. Es más cara que Marruecos: pesan las entradas, empezando por Petra, los traslados con chófer y las noches en el desierto. Las cifras salen de los datos de este sitio y de precios comprobados en diciembre de 2026; donde escribo en primera persona es mi viaje de Año Nuevo, entre finales de diciembre de 2023 y principios de enero de 2024.

El cambio, para orientarse: el dinar jordano está ligado al dólar, y a finales de diciembre de 2026 **un dinar vale unos 1,32 €**. Así que 10 dinares son unos 13 €, y 50 dinares unos 66 €.

## ¿Cuánto cuesta Jordania al día?

Gasto medio al día por persona, en habitación doble, sin vuelos:

| Partida | Económico | Medio | Confort |
|---|---|---|---|
| Alojamiento | 20 € | 45 € | 120 € |
| Comida | 15 € | 30 € | 60 € |
| Transporte | 15 € | 30 € | 50 € |
| Actividades y entradas | 25 € | 40 € | 60 € |
| **Total al día** | **75 €** | **145 €** | **290 €** |

La partida de entradas baja mucho con el **Jordan Pass**, que cubre Petra, Jerash, Karak, Wadi Rum y decenas de sitios más, además del visado.

## ¿Cuánto cuesta una semana o diez días en Jordania?

Multiplicando el gasto diario, por persona y sin el vuelo:

| Duración | Económico | Medio | Confort |
|---|---|---|---|
| 7 días | unos 525 € | unos 1.015 € | unos 2.030 € |
| 8 días | unos 600 € | unos 1.160 € | unos 2.320 € |
| 10 días | unos 750 € | unos 1.450 € | unos 2.900 € |

Una semana en gama media, con el vuelo, ronda los **1.450 € por persona**. Ocho días bastan para ver casi todo el país, de Amán a Áqaba.

## ¿Compensa el Jordan Pass?

Casi siempre. El Jordan Pass se compra en línea antes de salir e incluye el **visado de entrada**, si se pasan al menos dos noches, y las entradas a más de 40 sitios. Cuesta:

- **Jordan Wanderer:** 70 dinares, con un día en Petra.
- **Jordan Explorer:** 75 dinares, con dos días consecutivos.
- **Jordan Expert:** 80 dinares, con tres días consecutivos.

La cuenta es sencilla: el visado a la llegada cuesta 40 dinares y Petra sola 50 dinares por un día, así que solo con esas dos partidas el pase más barato ahorra 20 dinares. En la ruta clásica están incluidos Petra, Jerash, el castillo de Karak, Wadi Rum y la Ciudadela de Amán.

## ¿Cuánto cuesta Petra?

Sin Jordan Pass, para quien duerme al menos una noche en Jordania: **50 dinares** un día, **55** dos, **60** tres, siempre consecutivos. Quien llega en el día, por ejemplo desde Israel o en un crucero a Áqaba, sin dormir en el país, paga **90 dinares**. Los menores de 12 años entran gratis. Petra abre a las 6 y en invierno cierra hacia las 16-17: un día basta para el Siq, el Tesoro y la subida al Monasterio, dos días permiten verla con calma.

## ¿Cuánto cuesta el vuelo a Jordania?

Según KAYAK, en diciembre de 2026 el vuelo de ida y vuelta desde Italia a **Amán** costaba de media **421 €**, con tarifas desde unos 270 € desde Milán y Roma. El directo es con **Royal Jordanian**. **Febrero** es el mes más barato (unos 235 €), **julio** y **agosto** los más caros (más de 490 €).

## Desde el aeropuerto y transporte

El aeropuerto Queen Alia está a unos 35 km de Amán. El **autobús Sariyah Airport Express** cuesta unos 3,50 dinares y llega a la ciudad en 45-60 minutos; el **taxi amarillo** oficial unos 25-30 dinares; **Uber y Careem** unos 15-25. Para la ruta conviene un chófer o un coche de alquiler: las distancias son cortas, pero los autobuses entre ciudades son pocos. Yo tenía los traslados organizados por una agencia local durante todo el recorrido, con tramos de hasta cuatro horas y media entre Áqaba y Amán.

## Comer y dormir

En Amán, según Numbeo, una comida en un local sencillo cuesta unos **5 dinares**, una cena para dos en un restaurante medio unos **42 dinares**. Mi cena de bienvenida en Zajal, en Amán, costó unos 15 dinares. El alcohol es caro y en las zonas más conservadoras se encuentra poco: nosotros lo compramos en Madaba antes de ir al desierto. Áqaba es zona económica especial, y allí cuesta menos. En Wadi Rum se duerme en campamentos, con la cena beduina en el campamento: en Año Nuevo se reservan con mucha antelación.

## Excursiones y extras: los precios reales

- **Camello en Wadi Rum:** yo pagué 20 dinares por 45 minutos.
- **Extras como paseos en camello, buggy en el desierto o hammam:** en mi viaje entre 10 y 40 dinares cada uno.
- **Almuerzo para llevar al desierto:** 10 dinares, comprado en una pastelería por el camino.
- **Monte Nebo:** entrada de pocos dinares; **Pequeña Petra** es gratis.

## Cómo gastar menos en Jordania

- Comprar el **Jordan Pass** antes de salir.
- Viajar en **febrero**, **noviembre** o a principios de **marzo**, con vuelos más baratos: el calendario está en la guía de [cuándo viajar a Jordania](/consigli/quando-andare-in-giordania).
- Dormir al menos una noche en Jordania antes de Petra: quien la visita en el día paga 90 dinares en vez de 50.
- Repartir chófer o coche de alquiler entre tres o cuatro.
- Comer falafel, hummus y shawarma en los locales de Amán, lejos de los hoteles.

## Preguntas frecuentes

**¿Cuánto cuesta una semana en Jordania?**
Sobre el terreno unos 525 € por persona en gama económica y unos 1.015 € en gama media, en habitación doble, más el vuelo, de media unos 420 € desde Italia.

**¿Cuánto se gasta al día en Jordania?**
Unos 75 € por persona en versión económica, 145 € en gama media, desde 290 € en gama alta. Entradas y traslados son las partidas que más pesan.

**¿Cuánto cuesta la entrada a Petra?**
50 dinares un día, 55 dos y 60 tres para quien duerme al menos una noche en Jordania; 90 dinares en una visita de un día sin pernoctar. Con el Jordan Pass está incluida.

**¿Compensa el Jordan Pass?**
Sí, casi siempre: desde 70 dinares, incluye el visado, que cuesta 40 dinares, y Petra, que sola cuesta 50. Se compra antes de llegar y hay que quedarse al menos dos noches.

**¿Cuánto cuesta el vuelo a Amán desde Italia?**
De media unos 420 € ida y vuelta. Febrero es el mes más barato, julio y agosto los más caros.

**¿Jordania es cara?**
Más que Marruecos: las entradas son altas y los traslados con chófer pesan. El Jordan Pass y la comida callejera ayudan a mantener baja la cuenta.

Para comparar el gasto con Marruecos está la guía [Marruecos o Jordania](/consigli/marocco-o-giordania); todas las etapas, de [Petra](/destinazioni/giordania/petra) a [Wadi Rum](/destinazioni/giordania/wadi-rum) y [Áqaba](/destinazioni/giordania/aqaba), están en la página de [Jordania](/destinazioni/giordania).`,
    },
  },
}
