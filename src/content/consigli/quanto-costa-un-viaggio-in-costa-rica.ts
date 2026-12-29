import type { Consiglio } from './tipi'

/*
 * Note di redazione (non visibili). Verifica: 29 dicembre 2026.
 *
 * Parole chiave: it «quanto costa un viaggio in Costa Rica», «budget viaggio Costa Rica», «quanto
 * costa andare in Costa Rica 2 settimane»; en «how much does a trip to Costa Rica cost», «Costa Rica
 * trip cost», «Costa Rica travel budget per day»; es «cuánto cuesta viajar a Costa Rica»,
 * «presupuesto viaje Costa Rica».
 *
 * Dati del sito: spesa al giorno a persona in tre fasce da src/content/paesi-mesi/costa-rica.ts
 * (85 / 165 / 315 €, le stesse del confronto messico-o-costa-rica); i budget per 7, 10 e 14 giorni
 * sono quelle cifre moltiplicate per i giorni, voli esclusi. Cifre di Rick, viaggio
 * costa-rica-itinerario, 16-28 novembre 2024 (prezzi pagati dal diario): circa 250 € a testa di
 * attività extra oltre a voli e alloggi; Uber dall'aeroporto circa 14 $; tour di Cahuita con guida
 * 50 $ in contanti; rafting sul Pacuaré 112 $; canyoning nel Lost Canyon 115-119 $; zipline circa
 * 60 $; whale watching a Uvita 70 $; tavole da surf circa 70 $ al giorno per quattro; mancia
 * all'autista circa 25 $ a persona; SIM 5 GB circa 5 $. Prezzi indicativi dallo stesso viaggio:
 * Cascada de La Fortuna 18-20 $, tour combo 90-120 $, Kinkajou Night Walk 28 $, Tortuguero e
 * Corcovado circa 15 $ più guida, Manuel Antonio circa 18 $ (biglietto online SINAC), tartarughe
 * circa 40 $, Uber 15-25 $ e taxi arancioni 25-35 $ dall'aeroporto, bus TUASA circa 700 colones,
 * tassa di uscita via terra 8 $.
 *
 * Fonti dei fatti non personali:
 * - Cambio: BCE 28/12/2026 1 € = 1,0677 $ https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml ;
 *   dollaro a 448,06 colones il 23/12/2026 (BCCR, via Infobae 27/12/2026
 *   https://www.infobae.com/costa-rica/2026/12/27/el-colon-costarricense-cerro-2026-como-la-moneda-mas-fuerte-de-america-latina-tras-apreciarse-un-1278/ ),
 *   quindi circa 478 colones per euro.
 * - Voli A/R Milano-San José: KAYAK, aggiornato 26/12/2026: media 1.162 €, tipico 955-1.401 €,
 *   giugno il mese più economico (891 €), agosto il più caro (1.380 €)
 *   https://www.kayak.it/voli/Milano-MIL/San-Jose-SJO
 * - Numbeo San José, aggiornato 26/12/2026: pasto economico 10,56 €, cena per due in ristorante medio
 *   64,42 €, birra 0,5 l 3,38 € https://www.numbeo.com/cost-of-living/in/San-Jose-Costa-Rica
 * Lasciati fuori: tariffa ufficiale 2026-27 dei parchi SINAC (non trovata su fonte ufficiale) e
 * tassa di uscita per via aerea.
 */
export const consiglioCostoCostaRica: Consiglio = {
  slug: 'quanto-costa-un-viaggio-in-costa-rica',
  aggiornato: '2026-12-29',
  immagine: '/images/costa-rica/scimmia-cappuccina-riccardo.jpg',
  imageAlt: {
    it: 'Una scimmia cappuccina dalla faccia bianca tra le grandi foglie verdi della giungla caraibica',
    en: 'A white-faced capuchin monkey among the large green leaves of the Caribbean jungle',
    es: 'Un mono capuchino carablanca entre las grandes hojas verdes de la selva caribeña',
  },
  viaggi: ['costa-rica-itinerario'],
  testi: {
    it: {
      titolo: 'Quanto costa un viaggio in Costa Rica: budget, voli, attività, parchi',
      titoloSeo: 'Quanto costa un viaggio in Costa Rica: budget 2027',
      descrizione:
        'Quanto costa un viaggio in Costa Rica: volo da 950 €, da 85 a oltre 300 € al giorno a persona, budget per 7, 10 e 14 giorni, attività, parchi e prezzi reali.',
      lead:
        "Sul posto il Costa Rica costa circa 85 € al giorno a persona in versione economica, 165 € in fascia media e da 315 € in fascia alta, voli esclusi. Il volo dall'Italia a San José costa di solito 950-1.400 € andata e ritorno.",
      corpo: `Un viaggio in Costa Rica di due settimane, per una persona in camera doppia, costa indicativamente **85 € al giorno** in fascia economica, **165 € al giorno** in fascia media e **da 315 € al giorno** in fascia alta, più il volo. È il Paese più caro del Centro America continentale, e la voce che pesa di più sono le **attività**: rafting, zipline, canyoning e uscite in barca si pagano quasi sempre in dollari e costano come negli Stati Uniti. Le cifre vengono dal mio viaggio di novembre 2024, con i prezzi pagati, e dai prezzi controllati a dicembre 2026.

Il cambio, per orientarsi: a fine dicembre 2026 **un euro vale circa 1,07 dollari** (BCE, 28 dicembre) e **un dollaro circa 448 colones** (Banca centrale del Costa Rica, 23 dicembre), quindi un euro vale circa 478 colones. In pratica si ragiona in dollari: 100 $ sono circa 94 €.

## Quanto costa al giorno il Costa Rica?

Spesa media al giorno a persona, in camera doppia, voli esclusi:

| Voce | Economico | Medio | Comfort |
|---|---|---|---|
| Dormire | 25 € | 55 € | 120 € |
| Mangiare | 25 € | 40 € | 75 € |
| Trasporti | 15 € | 30 € | 50 € |
| Attività e ingressi | 20 € | 40 € | 70 € |
| **Totale al giorno** | **85 €** | **165 €** | **315 €** |

Nel nostro giro di tredici giorni, con un gruppetto di amici e un van con autista, oltre a voli e alloggi abbiamo speso **circa 250 € a testa** di attività extra. Lo confermo: le attività sono carissime, e si paga quasi sempre in dollari.

## Quanto costa una settimana, 10 giorni o due settimane in Costa Rica?

Moltiplicando le spese al giorno, sempre a persona e senza il volo:

| Durata | Economico | Medio | Comfort |
|---|---|---|---|
| 7 giorni | circa 595 € | circa 1.155 € | circa 2.205 € |
| 10 giorni | circa 850 € | circa 1.650 € | circa 3.150 € |
| 14 giorni | circa 1.190 € | circa 2.310 € | circa 4.410 € |

Con il volo, due settimane in fascia media stanno intorno ai **3.300-3.700 € a persona**.

## Quanto costa il volo per il Costa Rica?

Secondo i dati di KAYAK aggiornati a dicembre 2026, **Milano-San José** costa in media **1.162 €** andata e ritorno, con un prezzo tipico tra **955 e 1.401 €**. Il mese più economico è giugno, sotto i 900 €, il più caro agosto. Si vola con uno scalo, in circa 14-16 ore. Il biglietto di uscita dal Paese è una condizione d'ingresso: in aeroporto lo controllano.

## Le attività: i prezzi che abbiamo pagato

Sono la voce che fa la differenza, e anche le esperienze più belle del viaggio:

- **Tour del Parco Nazionale di Cahuita** con la guida locale: **50 $** a persona, in contanti. È la giornata che consiglio di più.
- **Rafting sul Pacuaré**, giornata intera: **112 $**. Bellissimo.
- **Canyoning nel Lost Canyon**, a La Fortuna: **115-119 $**, pranzo incluso. L'attività che consiglio di più a La Fortuna.
- **Zipline** a Monteverde: circa **60 $**.
- **Surf a Uvita:** tavole a noleggio circa 70 $ al giorno per quattro.

Altri prezzi dello stesso giro: il whale watching a Uvita 70 $, la Cascada de La Fortuna 18-20 $, il tour combo con cascata, vulcano e pranzo 90-120 $, la camminata notturna a Monteverde circa 28 $, l'escursione serale per le tartarughe a Tortuguero circa 40 $.

## I parchi nazionali

- **Manuel Antonio:** circa **18 $**, solo con biglietto online sul portale del SINAC, chiuso il martedì. Bello, ma affollatissimo.
- **Tortuguero:** ingresso intorno ai 15 $, da comprare online.
- **Corcovado:** circa 15 $ più la **guida obbligatoria**, da prenotare con mesi di anticipo. Noi ci siamo andati da Bahía Drake, ed è super.

## Trasporti: aeroporto, van e Uber

- **Dall'aeroporto Juan Santamaría:** Uber circa **15-25 $** (noi circa 14 $), taxi arancioni a tassametro 25-35 $, bus TUASA circa 700 colones.
- **In città:** Uber costa circa un terzo in meno dei taxi ed è più sicuro, perché si controlla la targa.
- **Van con autista** per tutto il giro: la soluzione che abbiamo scelto noi, comoda per un gruppo, da dividere tra chi viaggia. A fine viaggio all'autista abbiamo lasciato circa **25 $ a persona**.
- **SIM locale** da 5 GB: circa 5 $.

## Mangiare: casado e sode

Il piatto base è il **casado**, riso, fagioli, carne o pesce, verdure e platano fritto, nelle sode, i ristoranti tipici economici: è il modo per spendere poco. Per il resto mangiare costa quasi come in Italia: a San José, secondo Numbeo a dicembre 2026, un pasto semplice costa circa **10,50 €**, una cena per due in un ristorante medio circa **64 €**, una birra circa 3,40 €. Al ristorante il **10% di servizio** è già nel conto; alle guide si lasciano 5-10 $ a persona. La crema solare in loco costa carissima: meglio portarla da casa.

## Come spendere meno in Costa Rica

- Partire nella **stagione verde**, da maggio a novembre, evitando ottobre; il calendario è nella guida su [quando andare in Costa Rica](/consigli/quando-andare-in-costa-rica).
- Evitare Natale, Capodanno e la Settimana Santa.
- Scegliere due o tre attività davvero importanti, invece di farle tutte.
- Mangiare nelle sode e portare dollari, cambiando solo in banca: per strada girano banconote false.

## Domande frequenti

**Quanto costa un viaggio in Costa Rica di 2 settimane?**
Sul posto circa 1.190 € a persona in fascia economica e circa 2.300 € in fascia media, in camera doppia, più il volo, di solito 950-1.400 € da Milano a San José.

**Quanto si spende al giorno in Costa Rica?**
Circa 85 € a persona in versione economica, 165 € in fascia media, da 315 € in fascia alta. Le attività fanno la differenza.

**Quanto costa il volo per il Costa Rica dall'Italia?**
Da Milano a San José in media 1.162 € andata e ritorno, di solito tra 955 e 1.401 €. Giugno è il mese più economico, agosto il più caro.

**Quanto costano le attività in Costa Rica?**
Da 50 a 120 $ a persona l'una: noi abbiamo pagato 50 $ il tour di Cahuita, 112 $ il rafting sul Pacuaré, 115-119 $ il canyoning e circa 60 $ la zipline.

**Il Costa Rica è caro?**
Sì, per il Centro America: le attività costano come negli Stati Uniti e si pagano in dollari. Si risparmia su cibo e alloggi locali.

**Meglio portare euro o dollari in Costa Rica?**
Dollari: circolano accanto al colón e sono accettati quasi ovunque. Gli euro si cambiano a tassi penalizzanti.

Per confrontare la spesa con il Messico c'è la guida [Messico o Costa Rica](/consigli/messico-o-costa-rica); tutte le tappe, da [Puerto Viejo](/destinazioni/costa-rica/puerto-viejo) a [Uvita](/destinazioni/costa-rica/uvita), sono nella pagina del [Costa Rica](/destinazioni/costa-rica). Il giro completo è nel viaggio [Costa Rica in due settimane](/viaggi/costa-rica-itinerario).`,
    },
    en: {
      titolo: 'How much does a trip to Costa Rica cost? Budget, flights, activities',
      titoloSeo: 'How much does a trip to Costa Rica cost? 2027 budget',
      descrizione:
        'How much a trip to Costa Rica costs: flights from €950, €85 to over €300 a day per person, budgets for 7, 10 and 14 days, activities, parks and real prices.',
      lead:
        'On the ground, Costa Rica costs about €85 a day per person on a budget, €165 mid-range and from €315 at the top end, flights excluded. A return flight from Italy to San José usually costs €950-1,400.',
      corpo: `A two-week trip to Costa Rica, for one person sharing a double room, costs roughly **€85 a day** on a budget, **€165 a day** mid-range and **from €315 a day** at the top end, plus the flight. It is the most expensive country in mainland Central America, and the heaviest item is **activities**: rafting, ziplining, canyoning and boat trips are almost always paid in dollars and cost as much as in the United States. The figures come from my November 2024 trip, with the prices we paid, and from prices checked in December 2026.

The exchange rate, to get your bearings: at the end of December 2026 **one euro buys about 1.07 dollars** (ECB, 28 December) and **one dollar about 448 colones** (Central Bank of Costa Rica, 23 December), so one euro is about 478 colones. In practice you think in dollars: $100 is about €94.

## How much does Costa Rica cost per day?

Average daily spend per person, sharing a double room, flights excluded:

| Item | Budget | Mid-range | Comfort |
|---|---|---|---|
| Accommodation | €25 | €55 | €120 |
| Food | €25 | €40 | €75 |
| Transport | €15 | €30 | €50 |
| Activities and tickets | €20 | €40 | €70 |
| **Total per day** | **€85** | **€165** | **€315** |

On our thirteen-day trip, with a small group of friends and a van with a driver, on top of flights and accommodation we spent **about €250 each** on extra activities. I can confirm it: activities are very expensive, and you almost always pay in dollars.

## How much do a week, 10 days or two weeks in Costa Rica cost?

Multiplying the daily figures, per person and without the flight:

| Length | Budget | Mid-range | Comfort |
|---|---|---|---|
| 7 days | about €595 | about €1,155 | about €2,205 |
| 10 days | about €850 | about €1,650 | about €3,150 |
| 14 days | about €1,190 | about €2,310 | about €4,410 |

With the flight, two mid-range weeks come to around **€3,300-3,700 per person**.

## How much is the flight to Costa Rica?

According to KAYAK data updated in December 2026, **Milan-San José** costs on average **€1,162** return, with a typical price between **€955 and €1,401**. June is the cheapest month, under €900, August the priciest. You fly with one stop, in about 14-16 hours. An onward ticket out of the country is an entry requirement: it is checked at the airport.

## Activities: the prices we paid

They are the item that makes the difference, and also the best experiences of the trip:

- **Cahuita National Park tour** with a local guide: **$50** per person, in cash. It is the day I recommend most.
- **Rafting on the Pacuare**, full day: **$112**. Wonderful.
- **Canyoning in Lost Canyon**, at La Fortuna: **$115-119**, lunch included. The activity I recommend most at La Fortuna.
- **Zipline** at Monteverde: about **$60**.
- **Surfing at Uvita:** board rental about $70 a day for four.

Other prices from the same trip: whale watching at Uvita $70, La Fortuna Waterfall $18-20, the combo tour with waterfall, volcano and lunch $90-120, the night walk at Monteverde about $28, the evening turtle outing at Tortuguero about $40.

## National parks

- **Manuel Antonio:** about **$18**, online tickets only on the SINAC portal, closed on Tuesdays. Beautiful but extremely crowded.
- **Tortuguero:** entry around $15, bought online.
- **Corcovado:** about $15 plus a **compulsory guide**, to be booked months ahead. We went from Bahía Drake, and it is superb.

## Transport: airport, van and Uber

- **From Juan Santamaría airport:** Uber about **$15-25** (we paid about $14), orange metered taxis $25-35, TUASA bus about 700 colones.
- **In town:** Uber costs about a third less than taxis and is safer, because you can check the plate.
- **Van with driver** for the whole trip: what we chose, convenient for a group, split between travellers. At the end we left the driver about **$25 each**.
- **Local SIM** with 5 GB: about $5.

## Food: casado and sodas

The staple dish is the **casado**, rice, beans, meat or fish, vegetables and fried plantain, in the sodas, the cheap local restaurants: that is how to spend little. Otherwise eating costs almost as much as in Italy: in San José, according to Numbeo in December 2026, a simple meal costs about **€10.50**, dinner for two in a mid-range restaurant about **€64**, a beer about €3.40. In restaurants the **10% service charge** is already on the bill; guides get $5-10 per person. Sunscreen is very expensive locally: bring it from home.

## How to spend less in Costa Rica

- Travel in the **green season**, May to November, avoiding October; the calendar is in the guide on [when to visit Costa Rica](/consigli/quando-andare-in-costa-rica).
- Avoid Christmas, New Year and Holy Week.
- Pick two or three activities that really matter, instead of doing them all.
- Eat in sodas and bring dollars, changing money only at banks: fake notes circulate on the street.

## Frequently asked questions

**How much does a 2-week trip to Costa Rica cost?**
On the ground about €1,190 per person on a budget and about €2,300 mid-range, sharing a double room, plus the flight, usually €950-1,400 from Milan to San José.

**How much do you spend per day in Costa Rica?**
About €85 per person on a budget, €165 mid-range, from €315 at the top end. Activities make the difference.

**How much is a flight to Costa Rica from Italy?**
Milan to San José averages €1,162 return, usually between €955 and €1,401. June is the cheapest month, August the priciest.

**How much do activities cost in Costa Rica?**
$50 to $120 per person each: we paid $50 for the Cahuita tour, $112 for Pacuare rafting, $115-119 for canyoning and about $60 for the zipline.

**Is Costa Rica expensive?**
Yes, for Central America: activities cost as much as in the United States and are paid in dollars. You save on food and local accommodation.

**Should you bring euros or dollars to Costa Rica?**
Dollars: they circulate alongside the colón and are accepted almost everywhere. Euros are changed at poor rates.

To compare costs with Mexico, see [Mexico or Costa Rica](/consigli/messico-o-costa-rica); every stop, from [Puerto Viejo](/destinazioni/costa-rica/puerto-viejo) to [Uvita](/destinazioni/costa-rica/uvita), is on the [Costa Rica](/destinazioni/costa-rica) page. The full route is in the [Costa Rica in two weeks](/viaggi/costa-rica-itinerario) trip.`,
    },
    es: {
      titolo: 'Cuánto cuesta viajar a Costa Rica: presupuesto, vuelos, actividades',
      titoloSeo: 'Cuánto cuesta viajar a Costa Rica: presupuesto 2027',
      descrizione:
        'Cuánto cuesta un viaje a Costa Rica: vuelo desde 950 €, de 85 a más de 300 € al día por persona, presupuesto para 7, 10 y 14 días, actividades, parques y precios reales.',
      lead:
        'Sobre el terreno, Costa Rica cuesta unos 85 € al día por persona en versión económica, 165 € en gama media y desde 315 € en gama alta, sin vuelos. El vuelo de Italia a San José suele costar 950-1.400 € ida y vuelta.',
      corpo: `Un viaje de dos semanas a Costa Rica, para una persona en habitación doble, cuesta aproximadamente **85 € al día** en gama económica, **165 € al día** en gama media y **desde 315 € al día** en gama alta, más el vuelo. Es el país más caro de Centroamérica continental, y la partida que más pesa son las **actividades**: rafting, tirolesa, canyoning y salidas en barco se pagan casi siempre en dólares y cuestan como en Estados Unidos. Las cifras salen de mi viaje de noviembre de 2024, con los precios que pagamos, y de precios comprobados en diciembre de 2026.

El cambio, para orientarse: a finales de diciembre de 2026 **un euro vale unos 1,07 dólares** (BCE, 28 de diciembre) y **un dólar unos 448 colones** (Banco Central de Costa Rica, 23 de diciembre), así que un euro son unos 478 colones. En la práctica se piensa en dólares: 100 $ son unos 94 €.

## ¿Cuánto cuesta Costa Rica al día?

Gasto medio diario por persona, en habitación doble, sin vuelos:

| Partida | Económico | Medio | Confort |
|---|---|---|---|
| Alojamiento | 25 € | 55 € | 120 € |
| Comida | 25 € | 40 € | 75 € |
| Transporte | 15 € | 30 € | 50 € |
| Actividades y entradas | 20 € | 40 € | 70 € |
| **Total al día** | **85 €** | **165 €** | **315 €** |

En nuestro viaje de trece días, con un grupo de amigos y una furgoneta con chófer, además de vuelos y alojamiento gastamos **unos 250 € por persona** en actividades extra. Lo confirmo: las actividades son carísimas, y se paga casi siempre en dólares.

## ¿Cuánto cuesta una semana, 10 días o dos semanas en Costa Rica?

Multiplicando el gasto diario, por persona y sin el vuelo:

| Duración | Económico | Medio | Confort |
|---|---|---|---|
| 7 días | unos 595 € | unos 1.155 € | unos 2.205 € |
| 10 días | unos 850 € | unos 1.650 € | unos 3.150 € |
| 14 días | unos 1.190 € | unos 2.310 € | unos 4.410 € |

Con el vuelo, dos semanas en gama media rondan los **3.300-3.700 € por persona**.

## ¿Cuánto cuesta el vuelo a Costa Rica?

Según los datos de KAYAK actualizados en diciembre de 2026, **Milán-San José** cuesta de media **1.162 €** ida y vuelta, con un precio típico entre **955 y 1.401 €**. El mes más barato es junio, por debajo de 900 €, el más caro agosto. Se vuela con una escala, en unas 14-16 horas. El billete de salida del país es un requisito de entrada: en el aeropuerto lo comprueban.

## Las actividades: los precios que pagamos

Son la partida que marca la diferencia, y también las mejores experiencias del viaje:

- **Tour del Parque Nacional Cahuita** con el guía local: **50 $** por persona, en efectivo. Es el día que más recomiendo.
- **Rafting en el Pacuare**, jornada completa: **112 $**. Precioso.
- **Canyoning en el Lost Canyon**, en La Fortuna: **115-119 $**, almuerzo incluido. La actividad que más recomiendo en La Fortuna.
- **Tirolesa** en Monteverde: unos **60 $**.
- **Surf en Uvita:** alquiler de tablas unos 70 $ al día para cuatro.

Otros precios del mismo viaje: el avistamiento de ballenas en Uvita 70 $, la catarata de La Fortuna 18-20 $, el tour combinado con catarata, volcán y almuerzo 90-120 $, la caminata nocturna en Monteverde unos 28 $, la salida nocturna para ver tortugas en Tortuguero unos 40 $.

## Los parques nacionales

- **Manuel Antonio:** unos **18 $**, solo con entrada online en el portal del SINAC, cerrado los martes. Bonito, pero abarrotado.
- **Tortuguero:** entrada de unos 15 $, que se compra online.
- **Corcovado:** unos 15 $ más el **guía obligatorio**, que hay que reservar con meses de antelación. Nosotros fuimos desde Bahía Drake, y es una maravilla.

## Transporte: aeropuerto, furgoneta y Uber

- **Desde el aeropuerto Juan Santamaría:** Uber unos **15-25 $** (nosotros unos 14 $), taxis naranjas con taxímetro 25-35 $, autobús TUASA unos 700 colones.
- **En la ciudad:** Uber cuesta alrededor de un tercio menos que el taxi y es más seguro, porque se comprueba la matrícula.
- **Furgoneta con chófer** para todo el viaje: la opción que elegimos, cómoda para un grupo y a repartir entre los viajeros. Al final le dejamos al chófer unos **25 $ por persona**.
- **SIM local** de 5 GB: unos 5 $.

## Comer: casado y sodas

El plato básico es el **casado**, arroz, frijoles, carne o pescado, verduras y plátano frito, en las sodas, los restaurantes típicos baratos: así se gasta poco. Por lo demás, comer cuesta casi como en Italia: en San José, según Numbeo en diciembre de 2026, una comida sencilla cuesta unos **10,50 €**, una cena para dos en un restaurante medio unos **64 €**, una cerveza unos 3,40 €. En los restaurantes el **10% de servicio** ya va en la cuenta; a los guías se les dejan 5-10 $ por persona. El protector solar allí es carísimo: mejor llevarlo de casa.

## Cómo gastar menos en Costa Rica

- Viajar en la **temporada verde**, de mayo a noviembre, evitando octubre; el calendario está en la guía de [cuándo viajar a Costa Rica](/consigli/quando-andare-in-costa-rica).
- Evitar Navidad, Año Nuevo y Semana Santa.
- Elegir dos o tres actividades que de verdad importen, en lugar de hacerlas todas.
- Comer en sodas y llevar dólares, cambiando solo en bancos: en la calle circulan billetes falsos.

## Preguntas frecuentes

**¿Cuánto cuesta un viaje a Costa Rica de 2 semanas?**
Sobre el terreno unos 1.190 € por persona en gama económica y unos 2.300 € en gama media, en habitación doble, más el vuelo, normalmente 950-1.400 € de Milán a San José.

**¿Cuánto se gasta al día en Costa Rica?**
Unos 85 € por persona en versión económica, 165 € en gama media y desde 315 € en gama alta. Las actividades marcan la diferencia.

**¿Cuánto cuesta el vuelo a Costa Rica desde Italia?**
De Milán a San José, de media 1.162 € ida y vuelta, normalmente entre 955 y 1.401 €. Junio es el mes más barato, agosto el más caro.

**¿Cuánto cuestan las actividades en Costa Rica?**
De 50 a 120 $ por persona cada una: pagamos 50 $ por el tour de Cahuita, 112 $ por el rafting en el Pacuare, 115-119 $ por el canyoning y unos 60 $ por la tirolesa.

**¿Costa Rica es cara?**
Sí, para Centroamérica: las actividades cuestan como en Estados Unidos y se pagan en dólares. Se ahorra en comida y alojamiento local.

**¿Mejor llevar euros o dólares a Costa Rica?**
Dólares: circulan junto al colón y se aceptan casi en todas partes. Los euros se cambian a un tipo desfavorable.

Para comparar el gasto con México está la guía [México o Costa Rica](/consigli/messico-o-costa-rica); todas las etapas, de [Puerto Viejo](/destinazioni/costa-rica/puerto-viejo) a [Uvita](/destinazioni/costa-rica/uvita), están en la página de [Costa Rica](/destinazioni/costa-rica). La ruta completa está en el viaje [Costa Rica en dos semanas](/viaggi/costa-rica-itinerario).`,
    },
  },
}
