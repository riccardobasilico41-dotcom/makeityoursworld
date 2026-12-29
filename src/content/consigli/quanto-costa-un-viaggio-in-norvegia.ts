import type { Consiglio } from './tipi'

/*
 * Note di redazione (non visibili). Verifica: 29 dicembre 2026.
 *
 * Parole chiave: it «quanto costa un viaggio in Norvegia», «quanto costa una settimana alle
 * Lofoten», «quanto costa Tromsø», «Norvegia budget»; en «how much does a trip to Norway cost»,
 * «Lofoten trip cost», «Tromsø trip cost», «Norway budget per day»; es «cuánto cuesta viajar a
 * Noruega», «presupuesto Lofoten», «cuánto cuesta Tromsø».
 *
 * Dati del sito: spesa al giorno a persona in tre fasce da src/content/paesi-mesi/norvegia.ts
 * (130 / 265 / 470 €); i budget per 5, 7 e 10 giorni sono quelle cifre moltiplicate per i
 * giorni, voli esclusi. Prima persona di Rick: viaggio lofoten-estate-2025 (6-13 luglio 2025, con
 * amici, volo su Oslo, volo interno Oslo-Bodø, auto a noleggio condivisa, traghetti; «500-600 € a
 * testa solo per i pasti», prezzi di voli, auto e alloggi non dati) e viaggio tromso (gennaio
 * 2026, con amici: aurora chase in minibus due volte, husky, esperienza sami; prezzi delle
 * attività ricercati per la pagina, non pagati in prima persona). Prezzi pratici dalle schede:
 * Flytoget 276 NOK (flytoget.no, 15/11/2026), Vy circa metà prezzo, taxi da Gardermoen 700-1.000
 * NOK; parcheggio a Reine 200 NOK per tre ore; traghetto Moskenes-Bodø circa 600 NOK per l'auto
 * più la prenotazione, passeggeri gratis; Lofotr Viking Museum circa 250 NOK in alta stagione;
 * Flybussen di Tromsø 125 NOK; doppia centrale a Tromsø 140-170 € a notte in alta stagione;
 * Fjellheisen 645 NOK A/R; Polaria 400-450 NOK; Polar Museum 130 NOK; aurora chase 1.200-2.200
 * NOK; husky 170-320 €; esperienza sami da circa 1.900 NOK.
 *
 * Fonti dei fatti non personali:
 * - Cambio BCE 28/12/2026: 1 € = 10,6288 NOK
 *   https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html
 * - Contributo dei visitatori del 3% sull'alloggio (3,36% con l'IVA) dal 1/1/2027 a Tromsø, Lyngen
 *   e Vågan, previsto dal 1/1/2027 anche a Vestvågøy, Flakstad, Moskenes, Værøy, Røst e Vega; non
 *   nel 2027 a Stranda: Visit Norway, pagina aggiornata il 21/12/2026
 *   https://www.visitnorway.com/travel-trade/visitor-contribution-accommodation-tax/
 * - Voli Italia-Tromsø: KAYAK aggiornato 28/12/2026, media 362 € A/R, da Bergamo 283 €, gennaio
 *   291 €, giugno 469 €, agosto 431 €; diretti easyJet e Wizz Air
 *   https://www.kayak.it/voli/Italia-IT0/Tromso-Langnes-TOS ; Italia-Norvegia media 289 €,
 *   Oslo-Gardermoen 247 €, maggio 234 € https://www.kayak.it/voli/Italia-IT0/Norvegia-NO0
 * - Numbeo Tromsø (aggiornato 14/12/2026): pasto in un locale economico 325 NOK, cena per due in
 *   ristorante medio 1.390 NOK, birra alla spina 140 NOK, cappuccino 62,50 NOK
 *   https://www.numbeo.com/cost-of-living/in/Tromso
 * - Non dati perché non verificati: prezzi del noleggio auto, del volo Oslo-Bodø, dei rorbu
 *   2027, dei traghetti dei fiordi dell'ovest, degli alcolici al Vinmonopolet.
 */
export const consiglioCostoNorvegia: Consiglio = {
  slug: 'quanto-costa-un-viaggio-in-norvegia',
  aggiornato: '2026-12-29',
  immagine: '/images/norvegia/henningsvaer-faro-montagne-riccardo.jpg',
  imageAlt: {
    it: "Gli scogli e il faro di Henningsvær, con le montagne delle Lofoten all'orizzonte",
    en: 'The rocks and lighthouse of Henningsvær, with the Lofoten mountains on the horizon',
    es: 'Las rocas y el faro de Henningsvær, con las montañas de las Lofoten en el horizonte',
  },
  viaggi: ['lofoten-estate-2025', 'tromso'],
  testi: {
    it: {
      titolo: 'Quanto costa un viaggio in Norvegia: Lofoten, Tromsø, aurora, cibo',
      titoloSeo: 'Quanto costa un viaggio in Norvegia: budget 2027',
      descrizione:
        'Quanto costa un viaggio in Norvegia: volo da circa 240 €, da 130 a 470 € al giorno a persona, budget per Lofoten e Tromsø, escursioni artiche e cibo.',
      lead:
        "Sul posto la Norvegia costa circa 130 € al giorno a persona in versione economica, 265 € in fascia media e da 470 € in fascia alta, voli esclusi. Il volo è la parte economica: dall'Italia a Tromsø costa in media circa 360 € andata e ritorno, a Oslo meno di 250 €.",
      corpo: `Un viaggio in Norvegia di una settimana, per una persona in camera doppia, costa indicativamente **130 € al giorno** in fascia economica, **265 € al giorno** in fascia media e **da 470 € al giorno** in fascia alta, più il volo. È uno dei Paesi più cari d'Europa: pesano soprattutto il cibo, gli alloggi, l'auto a noleggio e le escursioni artiche, che costano tra 110 e 320 € l'una. Le cifre vengono dai dati del sito e dai prezzi controllati a dicembre 2026; dove scrivo in prima persona sono i miei viaggi alle Lofoten, a luglio 2025, e a Tromsø, a gennaio 2026.

Il cambio, per orientarsi: a fine dicembre 2026 **un euro vale circa 10,6 corone norvegesi** (10,63 secondo la BCE il 28 dicembre). Il conto veloce: **100 corone sono circa 9,40 €**.

## Quanto costa la Norvegia al giorno?

Spesa media al giorno a persona, in camera doppia, voli esclusi:

| Voce | Economico | Medio | Comfort |
|---|---|---|---|
| Dormire | 45 € | 80 € | 150 € |
| Mangiare | 40 € | 75 € | 120 € |
| Trasporti | 25 € | 50 € | 80 € |
| Attività e ingressi | 20 € | 60 € | 120 € |
| **Totale al giorno** | **130 €** | **265 €** | **470 €** |

La voce mangiare pesa quasi quanto quella per dormire: è la prima differenza rispetto al resto d'Europa.

## Quanto costano 5 giorni a Tromsø, una settimana alle Lofoten o dieci giorni?

Moltiplicando le spese al giorno, a persona e senza il volo:

| Durata | Economico | Medio | Comfort |
|---|---|---|---|
| 5 giorni (Tromsø) | circa 650 € | circa 1.325 € | circa 2.350 € |
| 7 giorni (Lofoten) | circa 910 € | circa 1.855 € | circa 3.290 € |
| 10 giorni | circa 1.300 € | circa 2.650 € | circa 4.700 € |

Una settimana in fascia media, volo compreso, sta intorno ai **2.200 € a persona**.

## Quanto ho speso io per mangiare

Alle Lofoten, nella settimana di luglio 2025, **solo per i pasti** ho speso **500-600 € a testa**, senza contare voli, auto, traghetti e alloggi. È la cifra che sorprende di più chi parte. Per avere un riferimento: a Tromsø, secondo Numbeo, un pasto in un locale semplice costa circa **325 corone** (31 €), una cena per due in un ristorante medio circa **1.390 corone** (131 €), una birra alla spina **140 corone** (13 €), un cappuccino oltre 60 corone. Fare la spesa al supermercato e cucinare nei rorbu, le casette dei pescatori con l'angolo cottura, abbassa molto il conto.

## Quanto costa il volo per la Norvegia?

Poco, per fortuna. Secondo KAYAK, a dicembre 2026 il volo andata e ritorno dall'Italia a **Tromsø** costava in media **362 €**, da Bergamo 283 €; ci sono voli diretti easyJet e Wizz Air. **Gennaio** è il mese più economico (circa 291 €), **giugno** e **agosto** i più cari (oltre 430 €). Per la Norvegia in generale la media è di 289 €, per Oslo-Gardermoen 247 €, e **maggio** è il mese più economico. Per le Lofoten io sono volato su Oslo e poi a Bodø con un volo interno.

## Dall'aeroporto e muoversi

- **Oslo:** il treno Flytoget porta in centro in una ventina di minuti per **276 corone**; i treni regionali Vy fanno la stessa tratta a circa metà prezzo. Il taxi costa 700-1.000 corone.
- **Tromsø:** il Flybussen costa **125 corone** e in 15-20 minuti è in centro; il taxi 250-350 corone.
- **Lofoten:** serve l'auto a noleggio, ed è una delle voci più pesanti: va prenotata presto in estate. Il traghetto tra Moskenes e Bodø costa circa **600 corone** per l'auto, più la prenotazione del posto; i passeggeri viaggiano gratis. A Reine il parcheggio per il Reinebringen costa 200 corone per tre ore.

## Le escursioni artiche: i prezzi veri

A Tromsø le attività organizzate sono la voce che fa saltare il budget. Prezzi a persona nel 2026:

- **Aurora chase in minibus:** 1.200-2.200 corone (110-210 €), uscita serale di 6-8 ore. Io l'ho fatta due volte.
- **Slitta con gli husky:** 170-320 € secondo la formula, mezza giornata.
- **Esperienza sami con le renne:** da circa 1.900 corone (circa 180 €), cena nella tenda tradizionale compresa.
- **Funivia Fjellheisen:** 645 corone andata e ritorno (circa 60 €).
- **Polaria:** 400-450 corone; **Polar Museum:** 130 corone.

A Tromsø una doppia in un hotel del centro in alta stagione costa intorno ai **140-170 € a notte**. Alle Lofoten il **Lofotr Viking Museum** costa circa 250 corone in alta stagione, mentre i trekking, Reinebringen compreso, sono gratuiti.

Meglio sceglierne due o tre e farle bene che inseguirle tutte.

## La tassa di soggiorno dal 2027

Dal **1° gennaio 2027** alcuni comuni norvegesi applicano un **contributo dei visitatori del 3%** sul prezzo dell'alloggio (3,36% con l'IVA). È già in vigore a **Tromsø**, a **Lyngen** e a **Vågan**, il comune di Svolvær e Henningsvær, ed è previsto dalla stessa data negli altri comuni delle Lofoten: Vestvågøy, Flakstad, Moskenes, Værøy e Røst. Di solito si paga insieme all'alloggio.

## Come spendere meno in Norvegia

- Partire a **gennaio** per Tromsø o a **maggio** per il sud, quando i voli costano meno: il calendario è nella guida su [quando andare in Norvegia](/consigli/quando-andare-in-norvegia).
- Dormire in rorbu o appartamenti con la cucina e fare la spesa al supermercato.
- Dividere auto e alloggio in tre o quattro.
- Usare i treni Vy invece del Flytoget a Oslo.
- Scegliere due o tre escursioni artiche, non tutte.

## Domande frequenti

**Quanto costa una settimana in Norvegia?**
Sul posto circa 910 € a persona in fascia economica e circa 1.855 € in fascia media, in camera doppia, più il volo, in media sotto i 300 € dall'Italia per Oslo e circa 360 € per Tromsø.

**Quanto si spende al giorno in Norvegia?**
Circa 130 € a persona in versione economica, 265 € in fascia media, da 470 € in fascia alta. Cibo, alloggi e auto sono le voci più pesanti.

**Quanto costa una settimana alle Lofoten?**
In fascia media circa 1.850 € a persona sul posto, più volo e auto. Io, a luglio 2025, solo per mangiare ho speso 500-600 € a testa.

**Quanto costa un viaggio a Tromsø per l'aurora?**
Cinque giorni in fascia media costano circa 1.325 € a persona sul posto, più il volo, intorno ai 360 €. Un'uscita per l'aurora in minibus costa 110-210 €, gli husky 170-320 €.

**Quanto costa mangiare in Norvegia?**
Tanto: un pasto in un locale semplice a Tromsø costa circa 31 €, una birra 13 €. Alle Lofoten io ho speso 500-600 € a testa a settimana solo per i pasti.

**C'è una tassa di soggiorno in Norvegia?**
Dal 1° gennaio 2027 sì, in alcuni comuni: il 3% sul prezzo dell'alloggio a Tromsø, Lyngen e Vågan, e nel resto delle Lofoten.

Per confrontare la spesa con l'Islanda c'è la guida [Islanda o Norvegia](/consigli/islanda-o-norvegia), e per l'aurora la guida [aurora boreale: dove e quando](/consigli/aurora-boreale-dove-quando). I viaggi completi sono [Lofoten in 7 giorni](/viaggi/lofoten-estate-2025) e [Tromsø](/viaggi/tromso), e tutte le tappe sono nella pagina della [Norvegia](/destinazioni/norvegia).`,
    },
    en: {
      titolo: 'How much does a trip to Norway cost? Lofoten, Tromsø, aurora, food',
      titoloSeo: 'How much does a trip to Norway cost? 2027 budget',
      descrizione:
        'How much a trip to Norway costs: flights from about €240, €130 to €470 a day per person, budgets for Lofoten and Tromsø, Arctic excursions and food.',
      lead:
        'On the ground Norway costs about €130 a day per person on a budget, €265 mid-range and from €470 at the top end, flights excluded. The flight is the cheap part: from Italy to Tromsø it averages about €360 return, to Oslo under €250.',
      corpo: `A one-week trip to Norway, for one person sharing a double room, costs roughly **€130 a day** on a budget, **€265 a day** mid-range and **from €470 a day** at the top end, plus the flight. It is one of the most expensive countries in Europe: what weighs most is food, accommodation, a rental car and the Arctic excursions, which cost €110-320 each. The figures come from this site's data and prices checked in December 2026; where I write in the first person, it is my trips to Lofoten in July 2025 and to Tromsø in January 2026.

For reference: at the end of December 2026 **one euro buys about 10.6 Norwegian kroner** (10.63 at the ECB rate of 28 December). Quick maths: **100 kroner is about €9.40**.

## How much does Norway cost per day?

Average daily spend per person, sharing a double room, flights excluded:

| Item | Budget | Mid-range | Comfort |
|---|---|---|---|
| Accommodation | €45 | €80 | €150 |
| Food | €40 | €75 | €120 |
| Transport | €25 | €50 | €80 |
| Activities and tickets | €20 | €60 | €120 |
| **Total per day** | **€130** | **€265** | **€470** |

Food costs almost as much as accommodation: that is the first difference from the rest of Europe.

## How much do 5 days in Tromsø, a week in Lofoten or ten days cost?

Multiplying the daily figures, per person and without the flight:

| Length | Budget | Mid-range | Comfort |
|---|---|---|---|
| 5 days (Tromsø) | about €650 | about €1,325 | about €2,350 |
| 7 days (Lofoten) | about €910 | about €1,855 | about €3,290 |
| 10 days | about €1,300 | about €2,650 | about €4,700 |

A mid-range week, flight included, comes to around **€2,200 per person**.

## What I spent on food

In Lofoten, during my week in July 2025, I spent **€500-600 per person on meals alone**, not counting flights, car, ferries and accommodation. It is the figure that surprises people most. For reference: in Tromsø, according to Numbeo, a meal at a simple place costs about **325 kroner** (€31), dinner for two at a mid-range restaurant about **1,390 kroner** (€131), a draught beer **140 kroner** (€13), a cappuccino over 60 kroner. Shopping at the supermarket and cooking in the rorbu, the fishermen's cabins with a kitchenette, brings the bill down a lot.

## How much is the flight to Norway?

Not much, luckily. According to KAYAK, in December 2026 a return flight from Italy to **Tromsø** averaged **€362**, €283 from Bergamo; easyJet and Wizz Air fly direct. **January** is the cheapest month (about €291), **June** and **August** the dearest (over €430). For Norway in general the average is €289, for Oslo Gardermoen €247, and **May** is the cheapest month. For Lofoten I flew to Oslo and then to Bodø on a domestic flight.

## From the airport and getting around

- **Oslo:** the Flytoget train reaches the centre in about twenty minutes for **276 kroner**; Vy regional trains do the same trip for about half the price. A taxi costs 700-1,000 kroner.
- **Tromsø:** the Flybussen costs **125 kroner** and takes 15-20 minutes to the centre; a taxi 250-350 kroner.
- **Lofoten:** you need a rental car, and it is one of the biggest costs: book early in summer. The Moskenes-Bodø ferry costs about **600 kroner** for the car, plus the space reservation; foot passengers travel free. In Reine, parking for the Reinebringen costs 200 kroner for three hours.

## Arctic excursions: real prices

In Tromsø organised activities are what blow the budget. Prices per person in 2026:

- **Aurora chase by minibus:** 1,200-2,200 kroner (€110-210), an evening trip of 6-8 hours. I went twice.
- **Husky sledding:** €170-320 depending on the format, half a day.
- **Sami experience with reindeer:** from about 1,900 kroner (about €180), dinner in the traditional tent included.
- **Fjellheisen cable car:** 645 kroner return (about €60).
- **Polaria:** 400-450 kroner; **Polar Museum:** 130 kroner.

In Tromsø a double room in a central hotel in high season costs around **€140-170 a night**. In Lofoten the **Lofotr Viking Museum** costs about 250 kroner in high season, while the hikes, the Reinebringen included, are free.

Better to pick two or three and do them well than chase them all.

## The tourist tax from 2027

From **1 January 2027** some Norwegian municipalities charge a **3% visitor contribution** on the price of accommodation (3.36% including VAT). It applies in **Tromsø**, **Lyngen** and **Vågan**, the municipality of Svolvær and Henningsvær, and is planned from the same date in the other Lofoten municipalities: Vestvågøy, Flakstad, Moskenes, Værøy and Røst. It is usually paid together with the accommodation.

## How to spend less in Norway

- Go to Tromsø in **January** or to the south in **May**, when flights are cheaper: the calendar is in the guide to [the best time to visit Norway](/consigli/quando-andare-in-norvegia).
- Stay in rorbu or apartments with a kitchen and shop at the supermarket.
- Share the car and accommodation among three or four.
- Take Vy trains instead of the Flytoget in Oslo.
- Choose two or three Arctic excursions, not all of them.

## Frequently asked questions

**How much does a week in Norway cost?**
On the ground about €910 per person on a budget and about €1,855 mid-range, sharing a double room, plus the flight, on average under €300 from Italy to Oslo and about €360 to Tromsø.

**How much do you spend per day in Norway?**
About €130 per person on a budget, €265 mid-range, from €470 at the top end. Food, accommodation and the car are the biggest items.

**How much does a week in Lofoten cost?**
Mid-range about €1,850 per person on the ground, plus flight and car. In July 2025 I spent €500-600 a head on food alone.

**How much does a northern lights trip to Tromsø cost?**
Five mid-range days cost about €1,325 per person on the ground, plus the flight, around €360. An aurora minibus tour costs €110-210, husky sledding €170-320.

**How much does food cost in Norway?**
A lot: a meal at a simple place in Tromsø costs about €31, a beer €13. In Lofoten I spent €500-600 a head per week on meals alone.

**Is there a tourist tax in Norway?**
From 1 January 2027, yes, in some municipalities: 3% on the price of accommodation in Tromsø, Lyngen and Vågan, and in the rest of Lofoten.

To compare costs with Iceland, see [Iceland or Norway](/consigli/islanda-o-norvegia), and for the aurora the guide [northern lights: where and when](/consigli/aurora-boreale-dove-quando). The full trips are [Lofoten in 7 days](/viaggi/lofoten-estate-2025) and [Tromsø](/viaggi/tromso), and every stop is on the [Norway](/destinazioni/norvegia) page.`,
    },
    es: {
      titolo: 'Cuánto cuesta viajar a Noruega: Lofoten, Tromsø, auroras, comida',
      titoloSeo: 'Cuánto cuesta viajar a Noruega: presupuesto 2027',
      descrizione:
        'Cuánto cuesta un viaje a Noruega: vuelo desde unos 240 €, de 130 a 470 € al día por persona, presupuesto para Lofoten y Tromsø, excursiones árticas y comida.',
      lead:
        'Sobre el terreno Noruega cuesta unos 130 € al día por persona en versión económica, 265 € en gama media y desde 470 € en gama alta, sin vuelos. El vuelo es la parte barata: desde Italia a Tromsø cuesta de media unos 360 € ida y vuelta, a Oslo menos de 250 €.',
      corpo: `Un viaje de una semana a Noruega, para una persona en habitación doble, cuesta más o menos **130 € al día** en gama económica, **265 € al día** en gama media y **desde 470 € al día** en gama alta, más el vuelo. Es uno de los países más caros de Europa: pesan sobre todo la comida, el alojamiento, el coche de alquiler y las excursiones árticas, que cuestan entre 110 y 320 € cada una. Las cifras salen de los datos de este sitio y de precios comprobados en diciembre de 2026; donde escribo en primera persona son mis viajes a las Lofoten, en julio de 2025, y a Tromsø, en enero de 2026.

El cambio, para orientarse: a finales de diciembre de 2026 **un euro vale unas 10,6 coronas noruegas** (10,63 según el BCE el 28 de diciembre). La cuenta rápida: **100 coronas son unos 9,40 €**.

## ¿Cuánto cuesta Noruega al día?

Gasto medio al día por persona, en habitación doble, sin vuelos:

| Partida | Económico | Medio | Confort |
|---|---|---|---|
| Alojamiento | 45 € | 80 € | 150 € |
| Comida | 40 € | 75 € | 120 € |
| Transporte | 25 € | 50 € | 80 € |
| Actividades y entradas | 20 € | 60 € | 120 € |
| **Total al día** | **130 €** | **265 €** | **470 €** |

La comida pesa casi tanto como el alojamiento: es la primera diferencia con el resto de Europa.

## ¿Cuánto cuestan 5 días en Tromsø, una semana en las Lofoten o diez días?

Multiplicando el gasto diario, por persona y sin el vuelo:

| Duración | Económico | Medio | Confort |
|---|---|---|---|
| 5 días (Tromsø) | unos 650 € | unos 1.325 € | unos 2.350 € |
| 7 días (Lofoten) | unos 910 € | unos 1.855 € | unos 3.290 € |
| 10 días | unos 1.300 € | unos 2.650 € | unos 4.700 € |

Una semana en gama media, con el vuelo, ronda los **2.200 € por persona**.

## Cuánto gasté yo en comida

En las Lofoten, en mi semana de julio de 2025, gasté **solo en comidas 500-600 € por cabeza**, sin contar vuelos, coche, ferris ni alojamiento. Es la cifra que más sorprende a quien va. Como referencia: en Tromsø, según Numbeo, una comida en un local sencillo cuesta unas **325 coronas** (31 €), una cena para dos en un restaurante medio unas **1.390 coronas** (131 €), una cerveza de barril **140 coronas** (13 €), un capuchino más de 60 coronas. Hacer la compra en el supermercado y cocinar en los rorbu, las cabañas de pescadores con cocina, baja mucho la cuenta.

## ¿Cuánto cuesta el vuelo a Noruega?

Poco, por suerte. Según KAYAK, en diciembre de 2026 el vuelo de ida y vuelta desde Italia a **Tromsø** costaba de media **362 €**, 283 € desde Bérgamo; hay vuelos directos de easyJet y Wizz Air. **Enero** es el mes más barato (unos 291 €), **junio** y **agosto** los más caros (más de 430 €). Para Noruega en general la media es de 289 €, para Oslo-Gardermoen 247 €, y **mayo** es el mes más barato. Para las Lofoten yo volé a Oslo y luego a Bodø con un vuelo interno.

## Desde el aeropuerto y moverse

- **Oslo:** el tren Flytoget llega al centro en unos veinte minutos por **276 coronas**; los regionales de Vy hacen el mismo trayecto a mitad de precio más o menos. El taxi cuesta 700-1.000 coronas.
- **Tromsø:** el Flybussen cuesta **125 coronas** y en 15-20 minutos está en el centro; el taxi 250-350 coronas.
- **Lofoten:** hace falta coche de alquiler, y es una de las partidas más pesadas: en verano se reserva pronto. El ferri entre Moskenes y Bodø cuesta unas **600 coronas** por el coche, más la reserva de plaza; los pasajeros a pie viajan gratis. En Reine el aparcamiento para el Reinebringen cuesta 200 coronas por tres horas.

## Las excursiones árticas: los precios reales

En Tromsø las actividades organizadas son lo que dispara el presupuesto. Precios por persona en 2026:

- **Caza de auroras en minibús:** 1.200-2.200 coronas (110-210 €), salida nocturna de 6-8 horas. Yo la hice dos veces.
- **Trineo de huskies:** 170-320 € según la fórmula, media jornada.
- **Experiencia sami con renos:** desde unas 1.900 coronas (unos 180 €), cena en la tienda tradicional incluida.
- **Teleférico Fjellheisen:** 645 coronas ida y vuelta (unos 60 €).
- **Polaria:** 400-450 coronas; **Polar Museum:** 130 coronas.

En Tromsø una doble en un hotel del centro en temporada alta cuesta unos **140-170 € la noche**. En las Lofoten el **Lofotr Viking Museum** cuesta unas 250 coronas en temporada alta, mientras que las rutas a pie, Reinebringen incluido, son gratis.

Mejor elegir dos o tres y hacerlas bien que perseguirlas todas.

## La tasa turística desde 2027

Desde el **1 de enero de 2027** algunos municipios noruegos cobran una **contribución de visitantes del 3%** sobre el precio del alojamiento (3,36% con el IVA). Se aplica en **Tromsø**, **Lyngen** y **Vågan**, el municipio de Svolvær y Henningsvær, y está prevista desde la misma fecha en los demás municipios de las Lofoten: Vestvågøy, Flakstad, Moskenes, Værøy y Røst. Normalmente se paga junto con el alojamiento.

## Cómo gastar menos en Noruega

- Ir a Tromsø en **enero** o al sur en **mayo**, cuando los vuelos cuestan menos: el calendario está en la guía de [cuándo viajar a Noruega](/consigli/quando-andare-in-norvegia).
- Dormir en rorbu o apartamentos con cocina y hacer la compra en el supermercado.
- Repartir coche y alojamiento entre tres o cuatro.
- Usar los trenes Vy en lugar del Flytoget en Oslo.
- Elegir dos o tres excursiones árticas, no todas.

## Preguntas frecuentes

**¿Cuánto cuesta una semana en Noruega?**
Sobre el terreno unos 910 € por persona en gama económica y unos 1.855 € en gama media, en habitación doble, más el vuelo, de media menos de 300 € desde Italia a Oslo y unos 360 € a Tromsø.

**¿Cuánto se gasta al día en Noruega?**
Unos 130 € por persona en versión económica, 265 € en gama media, desde 470 € en gama alta. Comida, alojamiento y coche son las partidas más pesadas.

**¿Cuánto cuesta una semana en las Lofoten?**
En gama media unos 1.850 € por persona sobre el terreno, más vuelo y coche. Yo, en julio de 2025, solo en comida gasté 500-600 € por cabeza.

**¿Cuánto cuesta un viaje a Tromsø para ver auroras?**
Cinco días en gama media cuestan unos 1.325 € por persona sobre el terreno, más el vuelo, unos 360 €. Una salida de auroras en minibús cuesta 110-210 €, los huskies 170-320 €.

**¿Cuánto cuesta comer en Noruega?**
Mucho: una comida en un local sencillo en Tromsø cuesta unos 31 €, una cerveza 13 €. En las Lofoten gasté 500-600 € por cabeza a la semana solo en comidas.

**¿Hay tasa turística en Noruega?**
Desde el 1 de enero de 2027 sí, en algunos municipios: el 3% sobre el precio del alojamiento en Tromsø, Lyngen y Vågan, y en el resto de las Lofoten.

Para comparar el gasto con Islandia está la guía [Islandia o Noruega](/consigli/islanda-o-norvegia), y para la aurora la guía [aurora boreal: dónde y cuándo](/consigli/aurora-boreale-dove-quando). Los viajes completos son [Lofoten en 7 días](/viaggi/lofoten-estate-2025) y [Tromsø](/viaggi/tromso), y todas las etapas están en la página de [Noruega](/destinazioni/norvegia).`,
    },
  },
}
