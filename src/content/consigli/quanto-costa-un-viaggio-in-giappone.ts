import type { Consiglio } from './tipi'

/*
 * Note di redazione (non visibili). Verifica: 29 dicembre 2026.
 *
 * Parole chiave: it «quanto costa un viaggio in Giappone», «budget viaggio Giappone», «quanto costa
 * andare in Giappone 2 settimane»; en «how much does a trip to Japan cost», «Japan trip cost»,
 * «Japan travel budget per day»; es «cuánto cuesta viajar a Japón», «presupuesto viaje Japón».
 *
 * Dati del sito: spesa al giorno a persona in tre fasce da src/content/paesi-mesi/giappone.ts
 * (85 / 150 / 305 €, trasporti con il JR Pass spalmato sui giorni); i budget per 7, 10 e 14 giorni
 * sono quelle cifre moltiplicate per i giorni, voli esclusi. Cifra di Rick: 600-750 € a testa per
 * 12 giorni sul posto, aprile 2024, solo cibo, ingressi e attività (esclusi voli, alloggi e JR Pass:
 * viaggio giappone-itinerario, overlay giappone-360). Prezzi di treni, templi, sushi, Himeji, Fuji
 * Excursion, Skyliner dal viaggio giappone-itinerario; JR Pass 7 e 14 giorni 2026 da classic-japan;
 * skipass Niseko United 7 giorni 2026-27 e bus Rusutsu da hokkaido-sci-giappone.
 *
 * Fonti dei fatti non personali:
 * - Cambio BCE 28/12/2026: 1 € = 173,58 JPY
 *   https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml
 * - Voli A/R Milano-Tokyo: KAYAK, aggiornato 24/12/2026: media 873 €, tipico 708-1.106 €,
 *   gennaio il mese più economico (702 €), agosto (1.148 €) e dicembre (1.115 €) i più cari
 *   https://www.kayak.it/voli/Milano-MIL/Tokyo-TYO
 * - International Tourist Tax da 1.000 a 3.000 yen dal 1/7/2026, compresa nel biglietto, esenti i
 *   bambini sotto i 2 anni: Japan Tourism Agency (MLIT) https://www.mlit.go.jp/kankocho/content/001996466.pdf ;
 *   https://www.japan.travel/en/ca/news/japans-international-tourist-tax-is-increasing/
 * - Numbeo Tokyo, aggiornato 26/12/2026: pasto economico 6,90 €, cena per due in ristorante medio
 *   34,52 €, birra 0,5 l 3,45 €, biglietto metro 1,15 € https://www.numbeo.com/cost-of-living/in/Tokyo
 * Non dati: prezzi degli alloggi di Rick (non ricordati), tasse di soggiorno delle singole città
 * (variano per comune e per fascia di prezzo).
 */
export const consiglioCostoGiappone: Consiglio = {
  slug: 'quanto-costa-un-viaggio-in-giappone',
  aggiornato: '2026-12-29',
  immagine: '/images/giappone/kyoto-fushimi-inari-riccardo.jpg',
  imageAlt: {
    it: 'Un sentiero di pietra sotto i torii arancioni del Fushimi Inari a Kyoto, con le iscrizioni nere sui pali e il bosco sullo sfondo',
    en: 'A stone path under the orange torii gates of Fushimi Inari in Kyoto, with black inscriptions on the pillars and woods behind',
    es: 'Un sendero de piedra bajo los torii naranjas de Fushimi Inari en Kioto, con inscripciones negras en los pilares y el bosque al fondo',
  },
  viaggi: ['giappone-itinerario', 'classic-japan', 'okinawa-estate', 'hokkaido-sci-giappone'],
  testi: {
    it: {
      titolo: 'Quanto costa un viaggio in Giappone: budget, voli, JR Pass, cibo',
      titoloSeo: 'Quanto costa un viaggio in Giappone: budget 2027',
      descrizione:
        'Quanto costa un viaggio in Giappone: volo da 710 €, da 85 a oltre 300 € al giorno a persona, budget per 7, 10 e 14 giorni, JR Pass, templi, sushi e tasse.',
      lead:
        "Sul posto il Giappone costa circa 85 € al giorno a persona in versione economica, 150 € in fascia media e da 300 € in fascia alta, voli esclusi. Il volo dall'Italia a Tokyo costa di solito 710-1.100 € andata e ritorno.",
      corpo: `Un viaggio in Giappone di due settimane, per una persona in camera doppia, costa indicativamente **85 € al giorno** in fascia economica, **150 € al giorno** in fascia media e **da 305 € al giorno** in fascia alta, più il volo. Con lo yen debole il Giappone costa meno di quanto si pensi: mangiare e muoversi in città costa come in Italia o meno, mentre alloggi e treni veloci pesano di più. Le cifre vengono dai viaggi del sito e dai prezzi controllati a dicembre 2026.

Il cambio, per orientarsi: a fine dicembre 2026 **un euro vale circa 174 yen** (173,6 secondo la BCE il 28 dicembre). Quindi 1.000 yen sono circa 5,80 €, e 10.000 yen circa 58 €.

## Quanto costa al giorno il Giappone?

Spesa media al giorno a persona, in camera doppia, voli esclusi:

| Voce | Economico | Medio | Comfort |
|---|---|---|---|
| Dormire | 30 € | 55 € | 140 € |
| Mangiare | 20 € | 35 € | 70 € |
| Trasporti | 20 € | 35 € | 50 € |
| Attività e ingressi | 15 € | 25 € | 45 € |
| **Totale al giorno** | **85 €** | **150 €** | **305 €** |

Nei trasporti è compreso il JR Pass diviso per i giorni del viaggio. Per dare un'idea concreta: nei 12 giorni del mio viaggio, ad aprile 2024, tra cibo, ingressi e attività ho speso **600-750 € a testa**, senza contare voli, alloggi e JR Pass. Molto dipende dai ristoranti che si scelgono.

## Quanto costa una settimana, 10 giorni o due settimane in Giappone?

Moltiplicando le spese al giorno, sempre a persona e senza il volo:

| Durata | Economico | Medio | Comfort |
|---|---|---|---|
| 7 giorni | circa 595 € | circa 1.050 € | circa 2.135 € |
| 10 giorni | circa 850 € | circa 1.500 € | circa 3.050 € |
| 14 giorni | circa 1.190 € | circa 2.100 € | circa 4.270 € |

Con il volo, due settimane in fascia media stanno intorno ai **2.800-3.200 € a persona**.

## Quanto costa il volo per il Giappone?

Secondo i dati di KAYAK aggiornati a dicembre 2026, **Milano-Tokyo** costa in media **873 €** andata e ritorno, con un prezzo tipico tra **708 e 1.106 €**. Il mese più economico è gennaio, i più cari agosto e dicembre.

Nel biglietto c'è anche la tassa di uscita dal Giappone, l'International Tourist Tax: **dal 1° luglio 2026 è salita da 1.000 a 3.000 yen** a persona, circa 17 €. Non si paga a parte: la applica la compagnia aerea.

## Il JR Pass conviene ancora?

Il JR Pass ordinario da **7 giorni costa 50.000 yen** comprato online nel 2026, circa 290 €; quello da **14 giorni 80.000 yen**. Copre gli Shinkansen Hikari e Sakura ma non i Nozomi e i Mizuho, i più veloci. Dopo gli aumenti del 2023 conviene solo se nei 7 giorni ci sono più tratte lunghe, per esempio Tokyo-Kyoto-Hiroshima e ritorno. Prima di comprarlo si sommano i biglietti singoli delle tratte con le date vere: nel [Classic Japan in 17 giorni](/viaggi/classic-japan) il conto è fatto tratta per tratta.

Io l'ho usato nel [viaggio di 12 giorni](/viaggi/giappone-itinerario), attivato dal quarto giorno: i primi giorni a Tokyo si girano con la carta IC ricaricabile, Suica o Pasmo.

## Trasporti: aeroporto, metro e treni

- **Da Narita:** Keisei Skyliner fino a Ueno circa **2.580 yen**, circa 2.300 comprandolo online; Narita Express 3.100-3.300 yen, coperto dal JR Pass.
- **Da Haneda:** Keikyu per Shinagawa circa 330 yen, in 15 minuti.
- **Metro:** una corsa costa poco più di 1 € (Numbeo, dicembre 2026).
- **Fuji Excursion** da Shinjuku a Kawaguchiko circa **4.130 yen**, due ore; i bus diretti 2.000-2.500 yen.
- **Taxi:** cari. Da Narita al centro 20.000-30.000 yen a tariffa fissa.

## Ingressi a templi e castelli

Gli ingressi costano poco, e molti santuari, come il Fushimi Inari, sono gratuiti.

- **Kinkaku-ji** circa 500 yen, **Kiyomizudera** circa 500, **Castello Nijo** circa 800 (1.300 con il palazzo Ninomaru).
- **Castello di Himeji:** dal 2026 per gli stranieri **2.500 yen**, 2.600 con i giardini Kokoen. Quando ci sono stato io il biglietto combinato costava 1.060 yen.
- **Kamakura:** Engaku-ji 400 yen, Grande Buddha circa 300.
- **Cerimonia del tè a Kyoto** con Camellia: 2.700 yen a persona, più 3.000 per il kimono.

## Mangiare: dai konbini all'omakase

Mangiare costa meno di quanto si pensi. A Tokyo, secondo Numbeo a dicembre 2026, un pasto semplice costa circa **7 €**, una cena per due in un ristorante medio circa **35 €**, una birra circa 3,50 €. Ramen, curry, onigiri dei konbini e menu del pranzo tengono basso il conto. Nelle izakaya spesso c'è l'otōshi, un piccolo antipasto non richiesto che fa da coperto: 300-500 yen a persona. Il sushi omakase è la voce che sale: da **8.800 yen** a Manten Sushi Marunouchi, da 9.900 yen la sera a Sushi Tokyo Ten. Gli indirizzi sono nelle guide su dove mangiare a [Tokyo](/consigli/dove-mangiare-a-tokyo) e [Kyoto](/consigli/dove-mangiare-a-kyoto). La mancia non si usa.

## Dormire: business hotel, ryokan e capsule

Gli alloggi sono la voce più variabile. I business hotel vicino alle stazioni sono la scelta più comoda in fascia media. I ryokan con cena kaiseki e gli hotel di Kyoto in primavera e in autunno costano molto di più, e ad aprile vanno prenotati con mesi di anticipo. Zone e indirizzi sono nelle guide su dove dormire a [Tokyo](/consigli/dove-dormire-a-tokyo) e [Kyoto](/consigli/dove-dormire-a-kyoto). Molte città applicano anche una piccola tassa di soggiorno per notte.

## Sci a Hokkaido e mare a Okinawa

- **Hokkaido:** lo skipass di Niseko United per 7 giorni costa **91.500 yen** in alta stagione 2026-27; il bus dall'aeroporto per Rusutsu 5.000 yen a tratta. A Niseko tra Natale e Capodanno gli alloggi sono tra i più cari del Giappone. Tutto nel viaggio [Hokkaido e lo sci](/viaggi/hokkaido-sci-giappone).
- **Okinawa:** si aggiungono i voli interni per Miyako e Ishigaki, i traghetti e l'auto a noleggio. Il giro è nel viaggio [Okinawa d'estate](/viaggi/okinawa-estate).

## Come spendere meno in Giappone

- Partire a gennaio-febbraio o a inizio giugno, evitando aprile, la Golden Week, l'Obon di metà agosto e il Capodanno; il calendario è nella guida su [quando andare in Giappone](/consigli/quando-andare-in-giappone).
- Fare il conto del JR Pass prima di comprarlo.
- Pranzare con i menu del giorno e i konbini, e tenere l'omakase per una sera.
- Prelevare ai bancomat dei 7-Eleven e degli uffici postali, che accettano le carte estere; molti locali piccoli prendono solo contanti.

## Domande frequenti

**Quanto costa un viaggio in Giappone di 2 settimane?**
Sul posto circa 1.200 € a persona in fascia economica e circa 2.100 € in fascia media, in camera doppia, più il volo, di solito 710-1.100 € da Milano a Tokyo.

**Quanto si spende al giorno in Giappone?**
Circa 85 € a persona in versione economica, 150 € in fascia media, da 305 € in fascia alta, con il JR Pass spalmato sui giorni.

**Quanto costa il volo per il Giappone dall'Italia?**
Da Milano a Tokyo in media 873 € andata e ritorno, di solito tra 708 e 1.106 €. Gennaio è il mese più economico, agosto e dicembre i più cari.

**Quanto costa il JR Pass?**
50.000 yen per 7 giorni e 80.000 per 14 giorni, comprato online nel 2026. Conviene solo con più tratte lunghe in Shinkansen nella stessa settimana.

**Il Giappone è caro?**
Meno di quanto si pensi: con lo yen debole mangiare, metro e ingressi costano come in Italia o meno. Pesano alloggi, treni veloci e ristoranti di sushi.

**Serve la mancia in Giappone?**
No: in bar, ristoranti, taxi e hotel non si lascia.

Per confrontare con la Corea c'è la guida [Giappone o Corea del Sud](/consigli/giappone-o-corea-del-sud); tutte le tappe sono nella pagina del [Giappone](/destinazioni/giappone).`,
    },
    en: {
      titolo: 'How much does a trip to Japan cost? Budget, flights, JR Pass, food',
      titoloSeo: 'How much does a trip to Japan cost? 2027 budget',
      descrizione:
        'How much a trip to Japan costs: flights from €710, €85 to over €300 a day per person, budgets for 7, 10 and 14 days, JR Pass, temples, sushi and taxes.',
      lead:
        'On the ground, Japan costs about €85 a day per person on a budget, €150 mid-range and from €300 at the top end, flights excluded. A return flight from Italy to Tokyo usually costs €710-1,100.',
      corpo: `A two-week trip to Japan, for one person sharing a double room, costs roughly **€85 a day** on a budget, **€150 a day** mid-range and **from €305 a day** at the top end, plus the flight. With a weak yen, Japan costs less than people expect: food and city transport cost the same as in Italy or less, while accommodation and fast trains weigh more. The figures come from the trips on this site and prices checked in December 2026.

The exchange rate, to get your bearings: at the end of December 2026 **one euro buys about 174 yen** (173.6 according to the ECB on 28 December). So 1,000 yen is about €5.80, and 10,000 yen about €58.

## How much does Japan cost per day?

Average daily spend per person, sharing a double room, flights excluded:

| Item | Budget | Mid-range | Comfort |
|---|---|---|---|
| Accommodation | €30 | €55 | €140 |
| Food | €20 | €35 | €70 |
| Transport | €20 | €35 | €50 |
| Activities and tickets | €15 | €25 | €45 |
| **Total per day** | **€85** | **€150** | **€305** |

Transport includes the JR Pass split over the days of the trip. To make it concrete: over the 12 days of my trip, in April 2024, I spent **€600-750 per person** on food, tickets and activities, not counting flights, accommodation and the JR Pass. Much depends on the restaurants you choose.

## How much do a week, 10 days or two weeks in Japan cost?

Multiplying the daily figures, per person and without the flight:

| Length | Budget | Mid-range | Comfort |
|---|---|---|---|
| 7 days | about €595 | about €1,050 | about €2,135 |
| 10 days | about €850 | about €1,500 | about €3,050 |
| 14 days | about €1,190 | about €2,100 | about €4,270 |

With the flight, two mid-range weeks come to around **€2,800-3,200 per person**.

## How much is the flight to Japan?

According to KAYAK data updated in December 2026, **Milan-Tokyo** costs on average **€873** return, with a typical price between **€708 and €1,106**. January is the cheapest month, August and December the priciest.

The ticket also includes Japan's departure tax, the International Tourist Tax: **from 1 July 2026 it went up from 1,000 to 3,000 yen** per person, about €17. You do not pay it separately: the airline adds it.

## Is the JR Pass still worth it?

The ordinary **7-day JR Pass costs 50,000 yen** bought online in 2026, about €290; the **14-day pass 80,000 yen**. It covers the Hikari and Sakura Shinkansen but not the faster Nozomi and Mizuho. Since the 2023 price rise it only pays off if the 7 days include several long legs, for example Tokyo-Kyoto-Hiroshima and back. Before buying, add up the single tickets for your legs on your real dates: the [Classic Japan in 17 days](/viaggi/classic-japan) trip does the maths leg by leg.

I used one on my [12-day trip](/viaggi/giappone-itinerario), activated from day four: the first days in Tokyo work fine with a rechargeable IC card, Suica or Pasmo.

## Transport: airport, metro and trains

- **From Narita:** Keisei Skyliner to Ueno about **2,580 yen**, about 2,300 bought online; Narita Express 3,100-3,300 yen, covered by the JR Pass.
- **From Haneda:** Keikyu to Shinagawa about 330 yen, in 15 minutes.
- **Metro:** a ride costs just over €1 (Numbeo, December 2026).
- **Fuji Excursion** from Shinjuku to Kawaguchiko about **4,130 yen**, two hours; direct buses 2,000-2,500 yen.
- **Taxis:** expensive. From Narita to central Tokyo 20,000-30,000 yen at a fixed fare.

## Temple and castle tickets

Tickets are cheap, and many shrines, such as Fushimi Inari, are free.

- **Kinkaku-ji** about 500 yen, **Kiyomizudera** about 500, **Nijo Castle** about 800 (1,300 with Ninomaru Palace).
- **Himeji Castle:** from 2026 **2,500 yen** for foreign visitors, 2,600 with the Kokoen gardens. When I went, the combined ticket cost 1,060 yen.
- **Kamakura:** Engaku-ji 400 yen, Great Buddha about 300.
- **Tea ceremony in Kyoto** with Camellia: 2,700 yen per person, plus 3,000 for the kimono.

## Food: from konbini to omakase

Eating costs less than you would think. In Tokyo, according to Numbeo in December 2026, a simple meal costs about **€7**, dinner for two in a mid-range restaurant about **€35**, a beer about €3.50. Ramen, curry, konbini onigiri and lunch set menus keep the bill low. Izakaya often serve an otōshi, a small unrequested starter that works as a cover charge: 300-500 yen per person. Sushi omakase is where it climbs: from **8,800 yen** at Manten Sushi Marunouchi, from 9,900 yen in the evening at Sushi Tokyo Ten. Addresses are in the guides to where to eat in [Tokyo](/consigli/dove-mangiare-a-tokyo) and [Kyoto](/consigli/dove-mangiare-a-kyoto). Tipping is not done.

## Accommodation: business hotels, ryokan and capsules

Accommodation is the most variable item. Business hotels near stations are the easiest mid-range choice. Ryokan with a kaiseki dinner and Kyoto hotels in spring and autumn cost much more, and in April they must be booked months ahead. Areas and addresses are in the guides to where to stay in [Tokyo](/consigli/dove-dormire-a-tokyo) and [Kyoto](/consigli/dove-dormire-a-kyoto). Many cities also charge a small nightly accommodation tax.

## Skiing in Hokkaido and beaches in Okinawa

- **Hokkaido:** a 7-day Niseko United lift pass costs **91,500 yen** in the 2026-27 high season; the airport bus to Rusutsu 5,000 yen each way. In Niseko over Christmas and New Year accommodation is among the priciest in Japan. All in the [Hokkaido skiing](/viaggi/hokkaido-sci-giappone) trip.
- **Okinawa:** add domestic flights to Miyako and Ishigaki, ferries and a rental car. The route is in the [Okinawa in summer](/viaggi/okinawa-estate) trip.

## How to spend less in Japan

- Travel in January-February or early June, avoiding April, Golden Week, Obon in mid-August and New Year; the calendar is in the guide on [when to visit Japan](/consigli/quando-andare-in-giappone).
- Do the JR Pass maths before buying.
- Eat lunch from set menus and konbini, and keep omakase for one evening.
- Withdraw cash at 7-Eleven and post office ATMs, which accept foreign cards; many small places take cash only.

## Frequently asked questions

**How much does a 2-week trip to Japan cost?**
On the ground about €1,200 per person on a budget and about €2,100 mid-range, sharing a double room, plus the flight, usually €710-1,100 from Milan to Tokyo.

**How much do you spend per day in Japan?**
About €85 per person on a budget, €150 mid-range, from €305 at the top end, with the JR Pass spread over the days.

**How much is a flight to Japan from Italy?**
Milan to Tokyo averages €873 return, usually between €708 and €1,106. January is the cheapest month, August and December the priciest.

**How much is the JR Pass?**
50,000 yen for 7 days and 80,000 for 14 days, bought online in 2026. It only pays off with several long Shinkansen legs in the same week.

**Is Japan expensive?**
Less than people think: with a weak yen, food, metro and tickets cost the same as in Italy or less. Accommodation, fast trains and sushi restaurants are the big items.

**Do you tip in Japan?**
No: not in bars, restaurants, taxis or hotels.

To compare with Korea, see [Japan or South Korea](/consigli/giappone-o-corea-del-sud); all the stops are on the [Japan](/destinazioni/giappone) page.`,
    },
    es: {
      titolo: 'Cuánto cuesta viajar a Japón: presupuesto, vuelos, JR Pass, comida',
      titoloSeo: 'Cuánto cuesta viajar a Japón: presupuesto 2027',
      descrizione:
        'Cuánto cuesta un viaje a Japón: vuelo desde 710 €, de 85 a más de 300 € al día por persona, presupuesto para 7, 10 y 14 días, JR Pass, templos, sushi e impuestos.',
      lead:
        'Sobre el terreno, Japón cuesta unos 85 € al día por persona en versión económica, 150 € en gama media y desde 300 € en gama alta, sin vuelos. El vuelo de Italia a Tokio suele costar 710-1.100 € ida y vuelta.',
      corpo: `Un viaje de dos semanas a Japón, para una persona en habitación doble, cuesta aproximadamente **85 € al día** en gama económica, **150 € al día** en gama media y **desde 305 € al día** en gama alta, más el vuelo. Con el yen débil, Japón cuesta menos de lo que se cree: comer y moverse por la ciudad cuesta lo mismo que en Italia o menos, mientras que el alojamiento y los trenes rápidos pesan más. Las cifras salen de los viajes de la web y de precios comprobados en diciembre de 2026.

El cambio, para orientarse: a finales de diciembre de 2026 **un euro vale unos 174 yenes** (173,6 según el BCE el 28 de diciembre). Así que 1.000 yenes son unos 5,80 €, y 10.000 yenes unos 58 €.

## ¿Cuánto cuesta Japón al día?

Gasto medio diario por persona, en habitación doble, sin vuelos:

| Partida | Económico | Medio | Confort |
|---|---|---|---|
| Alojamiento | 30 € | 55 € | 140 € |
| Comida | 20 € | 35 € | 70 € |
| Transporte | 20 € | 35 € | 50 € |
| Actividades y entradas | 15 € | 25 € | 45 € |
| **Total al día** | **85 €** | **150 €** | **305 €** |

En el transporte está incluido el JR Pass repartido entre los días del viaje. Para dar una idea concreta: en los 12 días de mi viaje, en abril de 2024, gasté **600-750 € por persona** entre comida, entradas y actividades, sin contar vuelos, alojamiento ni JR Pass. Depende mucho de los restaurantes que elijas.

## ¿Cuánto cuesta una semana, 10 días o dos semanas en Japón?

Multiplicando el gasto diario, por persona y sin el vuelo:

| Duración | Económico | Medio | Confort |
|---|---|---|---|
| 7 días | unos 595 € | unos 1.050 € | unos 2.135 € |
| 10 días | unos 850 € | unos 1.500 € | unos 3.050 € |
| 14 días | unos 1.190 € | unos 2.100 € | unos 4.270 € |

Con el vuelo, dos semanas en gama media rondan los **2.800-3.200 € por persona**.

## ¿Cuánto cuesta el vuelo a Japón?

Según los datos de KAYAK actualizados en diciembre de 2026, **Milán-Tokio** cuesta de media **873 €** ida y vuelta, con un precio típico entre **708 y 1.106 €**. El mes más barato es enero, los más caros agosto y diciembre.

En el billete va también el impuesto de salida de Japón, el International Tourist Tax: **desde el 1 de julio de 2026 subió de 1.000 a 3.000 yenes** por persona, unos 17 €. No se paga aparte: lo aplica la aerolínea.

## ¿Todavía compensa el JR Pass?

El JR Pass ordinario de **7 días cuesta 50.000 yenes** comprado online en 2026, unos 290 €; el de **14 días 80.000 yenes**. Cubre los Shinkansen Hikari y Sakura pero no los Nozomi y Mizuho, los más rápidos. Desde la subida de 2023 solo compensa si en los 7 días hay varios trayectos largos, por ejemplo Tokio-Kioto-Hiroshima y vuelta. Antes de comprarlo, suma los billetes sueltos de tus trayectos con las fechas reales: en el viaje [Classic Japan en 17 días](/viaggi/classic-japan) la cuenta está hecha tramo a tramo.

Yo lo usé en el [viaje de 12 días](/viaggi/giappone-itinerario), activado desde el cuarto día: los primeros días en Tokio se recorren con la tarjeta IC recargable, Suica o Pasmo.

## Transporte: aeropuerto, metro y trenes

- **Desde Narita:** Keisei Skyliner hasta Ueno unos **2.580 yenes**, unos 2.300 comprándolo online; Narita Express 3.100-3.300 yenes, cubierto por el JR Pass.
- **Desde Haneda:** Keikyu hasta Shinagawa unos 330 yenes, en 15 minutos.
- **Metro:** un viaje cuesta algo más de 1 € (Numbeo, diciembre de 2026).
- **Fuji Excursion** de Shinjuku a Kawaguchiko unos **4.130 yenes**, dos horas; los autobuses directos 2.000-2.500 yenes.
- **Taxis:** caros. De Narita al centro 20.000-30.000 yenes con tarifa fija.

## Entradas a templos y castillos

Las entradas cuestan poco, y muchos santuarios, como Fushimi Inari, son gratuitos.

- **Kinkaku-ji** unos 500 yenes, **Kiyomizudera** unos 500, **castillo Nijo** unos 800 (1.300 con el palacio Ninomaru).
- **Castillo de Himeji:** desde 2026 **2.500 yenes** para los extranjeros, 2.600 con los jardines Kokoen. Cuando fui yo, la entrada combinada costaba 1.060 yenes.
- **Kamakura:** Engaku-ji 400 yenes, Gran Buda unos 300.
- **Ceremonia del té en Kioto** con Camellia: 2.700 yenes por persona, más 3.000 por el kimono.

## Comer: de los konbini al omakase

Comer cuesta menos de lo que se piensa. En Tokio, según Numbeo en diciembre de 2026, una comida sencilla cuesta unos **7 €**, una cena para dos en un restaurante medio unos **35 €**, una cerveza unos 3,50 €. Ramen, curry, onigiri de los konbini y menús de mediodía mantienen la cuenta baja. En las izakaya suele haber otōshi, un pequeño entrante no pedido que hace de cubierto: 300-500 yenes por persona. El sushi omakase es lo que dispara la cuenta: desde **8.800 yenes** en Manten Sushi Marunouchi, desde 9.900 yenes por la noche en Sushi Tokyo Ten. Las direcciones están en las guías de dónde comer en [Tokio](/consigli/dove-mangiare-a-tokyo) y [Kioto](/consigli/dove-mangiare-a-kyoto). No se deja propina.

## Dormir: business hotels, ryokan y cápsulas

El alojamiento es la partida más variable. Los business hotels cerca de las estaciones son la opción más cómoda en gama media. Los ryokan con cena kaiseki y los hoteles de Kioto en primavera y otoño cuestan mucho más, y en abril hay que reservarlos con meses de antelación. Zonas y direcciones están en las guías de dónde alojarse en [Tokio](/consigli/dove-dormire-a-tokyo) y [Kioto](/consigli/dove-dormire-a-kyoto). Muchas ciudades cobran además una pequeña tasa turística por noche.

## Esquí en Hokkaido y playa en Okinawa

- **Hokkaido:** el forfait de Niseko United de 7 días cuesta **91.500 yenes** en temporada alta 2026-27; el autobús del aeropuerto a Rusutsu 5.000 yenes por trayecto. En Niseko, entre Navidad y Año Nuevo, el alojamiento está entre lo más caro de Japón. Todo en el viaje [Hokkaido y el esquí](/viaggi/hokkaido-sci-giappone).
- **Okinawa:** hay que sumar los vuelos internos a Miyako e Ishigaki, los ferris y el coche de alquiler. La ruta está en el viaje [Okinawa en verano](/viaggi/okinawa-estate).

## Cómo gastar menos en Japón

- Viajar en enero-febrero o a principios de junio, evitando abril, la Golden Week, el Obon de mediados de agosto y el Año Nuevo; el calendario está en la guía de [cuándo viajar a Japón](/consigli/quando-andare-in-giappone).
- Hacer la cuenta del JR Pass antes de comprarlo.
- Comer con menús de mediodía y konbini, y dejar el omakase para una noche.
- Sacar dinero en los cajeros de 7-Eleven y de Correos, que aceptan tarjetas extranjeras; muchos locales pequeños solo aceptan efectivo.

## Preguntas frecuentes

**¿Cuánto cuesta un viaje a Japón de 2 semanas?**
Sobre el terreno unos 1.200 € por persona en gama económica y unos 2.100 € en gama media, en habitación doble, más el vuelo, normalmente 710-1.100 € de Milán a Tokio.

**¿Cuánto se gasta al día en Japón?**
Unos 85 € por persona en versión económica, 150 € en gama media y desde 305 € en gama alta, con el JR Pass repartido entre los días.

**¿Cuánto cuesta el vuelo a Japón desde Italia?**
De Milán a Tokio, de media 873 € ida y vuelta, normalmente entre 708 y 1.106 €. Enero es el mes más barato, agosto y diciembre los más caros.

**¿Cuánto cuesta el JR Pass?**
50.000 yenes por 7 días y 80.000 por 14 días, comprado online en 2026. Solo compensa con varios trayectos largos en Shinkansen en la misma semana.

**¿Japón es caro?**
Menos de lo que se cree: con el yen débil, comida, metro y entradas cuestan lo mismo que en Italia o menos. Lo que pesa es el alojamiento, los trenes rápidos y los restaurantes de sushi.

**¿Se deja propina en Japón?**
No: ni en bares, restaurantes, taxis u hoteles.

Para comparar con Corea está la guía [Japón o Corea del Sur](/consigli/giappone-o-corea-del-sud); todas las etapas están en la página de [Japón](/destinazioni/giappone).`,
    },
  },
}
