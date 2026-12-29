import type { Consiglio } from './tipi'

/*
 * Note di redazione (non visibili). Verifica: 29 dicembre 2026.
 *
 * Parole chiave: it «quanto costa un viaggio in Sri Lanka», «budget Sri Lanka», «quanto costa
 * lo Sri Lanka due settimane», «Sri Lanka autista prezzo»; en «how much does a trip to Sri Lanka
 * cost», «Sri Lanka trip cost», «Sri Lanka budget per day»; es «cuánto cuesta viajar a Sri Lanka»,
 * «presupuesto viaje Sri Lanka».
 *
 * Dati del sito: spesa al giorno a persona in tre fasce da src/content/paesi-mesi/sri-lanka.ts
 * (45 / 90 / 195 €); i budget per 7, 10 e 14 giorni sono quelle cifre moltiplicate per i giorni,
 * voli esclusi. Prima persona di Rick solo dal viaggio sri-lanka-2023 (11-22 novembre 2023, van
 * privato con autista e hotel organizzati dal DMC WanderlustAsia, prezzo del pacchetto non dato):
 * 250 € a persona di spese sul posto alla partenza più altri 200 € durante il viaggio; autista
 * aeroporto-Negombo circa 6.000 LKR a macchina, ritorno circa 5.000; guida ad Anuradhapura
 * 6.500 LKR (19 €) più mancia; Mihintale 500 LKR, sarong 50 LKR; safari a Minneriya circa
 * 12.000 LKR a jeep (6-7 persone) più ingresso; pranzo tipico 2.000 LKR; Pidurangala 1.000 LKR;
 * bici a Polonnaruwa 1.000 LKR; Tempio del Dente 2.000 LKR; safari a Yala 12.000-16.000 LKR a
 * jeep più ingresso 27-30 € a persona e mancia; zip line di Ella circa 20 €; cena di pesce a
 * Negombo circa 12 € a testa; ETA pagata circa 70 € nel 2023. Sigiriya «da 10.000 LKR a 30 USD
 * secondo la tariffa applicata»; ingresso di Anuradhapura circa 25-30 USD; prezzi dei taxi
 * dall'aeroporto (banco ufficiale circa 8.000 LKR per Colombo Fort, PickMe/Uber 2.500-4.000 LKR,
 * bus 187 circa 350 LKR) dalla scheda del viaggio.
 *
 * Fonti dei fatti non personali:
 * - Cambio: tasso indicativo della Central Bank of Sri Lanka intorno a 333 LKR per dollaro a metà
 *   dicembre 2026 (EconomyNext, 13/12/2026), con l'euro a 1,0677 dollari (BCE, 28/12/2026): circa
 *   355 LKR per euro; coerente con il cambio implicito di Numbeo (circa 357). Arrotondato in pagina.
 * - ETA gratuita dal 25/5/2026 per 40 Paesi tra cui Italia, Spagna, Regno Unito, Stati Uniti:
 *   https://www.immigration.gov.lk/content/files/visa/Free%20Tourist%20Visas%20for%20Nationals%20of%2040%20Selected%20Countries.pdf
 * - Voli Italia-Colombo: KAYAK aggiornato 26/12/2026, media 797 € A/R, maggio il mese più
 *   economico (666 €), dicembre 984 € e agosto 964 €; da Bergamo trovati 531 €
 *   https://www.kayak.it/voli/Italia-IT0/Colombo-Bandaranaike-CMB
 * - Numbeo Colombo (aggiornato 26/12/2026): pasto in un locale economico 1.450 LKR, cena per due
 *   in ristorante medio 8.000 LKR https://www.numbeo.com/cost-of-living/in/Colombo
 * - Permesso locale per guidare il tuk tuk circa 30-40 $ (scheda del viaggio, Holiday Tuk Tuk).
 * - Non dati perché non verificati su fonte ufficiale: prezzo 2026 di Sigiriya (le fonti danno
 *   30 o 36 $, il Central Cultural Fund non pubblica un listino leggibile), tariffe dei treni,
 *   prezzo giornaliero di un'auto con autista.
 */
export const consiglioCostoSriLanka: Consiglio = {
  slug: 'quanto-costa-un-viaggio-in-sri-lanka',
  aggiornato: '2026-12-29',
  immagine: '/images/sri-lanka/yala-elefante-jeep-riccardo.jpg',
  imageAlt: {
    it: 'Un elefante selvatico avanza sulla pista rossa di Yala davanti alle jeep del safari ferme',
    en: 'A wild elephant walking down the red track at Yala in front of the stopped safari jeeps',
    es: 'Un elefante salvaje avanza por el camino rojo de Yala frente a los jeeps de safari parados',
  },
  viaggi: ['sri-lanka-2023'],
  testi: {
    it: {
      titolo: 'Quanto costa un viaggio in Sri Lanka: budget, autista, safari, ingressi',
      titoloSeo: 'Quanto costa un viaggio in Sri Lanka: budget 2027',
      descrizione:
        'Quanto costa un viaggio in Sri Lanka: volo da circa 670 €, da 45 a 195 € al giorno a persona, budget per 7, 10 e 14 giorni, autista, safari e ingressi.',
      lead:
        "Sul posto lo Sri Lanka costa circa 45 € al giorno a persona in versione economica, 90 € in fascia media e da 195 € in fascia alta, voli esclusi. Il volo dall'Italia a Colombo, con uno scalo, costa in media circa 800 € andata e ritorno.",
      corpo: `Un viaggio in Sri Lanka di dieci giorni, per una persona in camera doppia, costa indicativamente **45 € al giorno** in fascia economica, **90 € al giorno** in fascia media e **da 195 € al giorno** in fascia alta, più il volo, che è la voce più pesante. Sull'isola si spende poco per dormire e mangiare: a far salire il conto sono l'auto con autista, gli ingressi ai siti antichi e i safari, che per gli stranieri si pagano in dollari. Le cifre vengono dai dati del sito e dai prezzi controllati a dicembre 2026; dove scrivo in prima persona è il mio viaggio di 12 giorni, a novembre 2023.

Il cambio, per orientarsi: a fine 2026 **un euro vale circa 355 rupie srilankesi**. Quindi 1.000 rupie sono poco meno di 3 €, e 10.000 rupie circa 28 €.

## Quanto costa lo Sri Lanka al giorno?

Spesa media al giorno a persona, in camera doppia, voli esclusi:

| Voce | Economico | Medio | Comfort |
|---|---|---|---|
| Dormire | 10 € | 30 € | 90 € |
| Mangiare | 10 € | 15 € | 30 € |
| Trasporti | 10 € | 20 € | 35 € |
| Attività e ingressi | 15 € | 25 € | 40 € |
| **Totale al giorno** | **45 €** | **90 €** | **195 €** |

La voce attività pesa più che altrove in Asia: Sigiriya, Anuradhapura e i parchi nazionali hanno tariffe da stranieri, in dollari. L'auto con autista conviene in due o più.

## Quanto costa una settimana, 10 giorni o due settimane in Sri Lanka?

Moltiplicando le spese al giorno, a persona e senza il volo:

| Durata | Economico | Medio | Comfort |
|---|---|---|---|
| 7 giorni | circa 315 € | circa 630 € | circa 1.365 € |
| 10 giorni | circa 450 € | circa 900 € | circa 1.950 € |
| 14 giorni | circa 630 € | circa 1.260 € | circa 2.730 € |

Una settimana in fascia media, volo compreso, sta intorno ai **1.450 € a persona**; due settimane intorno ai 2.050 €.

## Quanto ho speso io

Il mio viaggio era un pacchetto con van privato, autista e alberghi organizzati da un'agenzia locale. Oltre al pacchetto, il consiglio che dò è partire con **250 € a persona** per le spese sul posto, che bastano anche con qualche attività extra, e mettere in conto **altri 200 € a persona** durante il viaggio per cibo, bevande, acqua, souvenir e massaggi. Nel 2023 l'ETA, l'autorizzazione d'ingresso, mi era costata circa 70 €: oggi per gli italiani è gratuita.

## Quanto costa il volo per lo Sri Lanka?

È la spesa più grande. Secondo KAYAK, a dicembre 2026 il volo andata e ritorno dall'Italia a **Colombo** costava in media **797 €**, sempre con almeno uno scalo nel Golfo o a Istanbul: le compagnie più scelte sono Etihad, Turkish, Air Arabia e Qatar. **Maggio** è il mese più economico (circa 666 €), **dicembre** e **agosto** i più cari (oltre 960 €). Da Bergamo si sono trovati voli intorno ai 530 €.

Per entrare serve l'**ETA** online: dal 25 maggio 2026 è gratuita per i cittadini italiani, spagnoli e britannici e vale 30 giorni.

## Dall'aeroporto e in città

Si atterra a **Katunayake**, a 20-30 minuti da Negombo e a 40-60 da Colombo. Il taxi del banco ufficiale per Colombo Fort costa circa **8.000 rupie**; con PickMe o Uber circa 2.500-4.000, più il pedaggio. Il bus 187 costa circa 350 rupie. Io dall'aeroporto a Negombo ho pagato circa 6.000 rupie a macchina con un autista di fiducia, e circa 5.000 al ritorno. Per i tuk tuk in città conviene l'app o il prezzo fissato prima di salire.

## Autista, treno o tuk tuk?

È la scelta che cambia di più il budget.

- **Auto o van con autista:** è come ho viaggiato io, per tutto il giro. È il modo più comodo, e in Sri Lanka guidare da soli è molto sconsigliato. Il costo si divide tra chi viaggia: in quattro o sei conviene, in due porta verso la fascia alta.
- **Treni:** il tratto panoramico tra Nanu Oya ed Ella costa poco, ma i posti prenotati finiscono presto e i ritardi sono la norma.
- **Tuk tuk a noleggio:** chi vuole guidare da solo può noleggiarlo con un permesso locale temporaneo, circa 30-40 dollari, più la patente internazionale. Serve sapersela cavare nel traffico.
- **Bus locali:** i più economici, ma affollati e lenti.

## Ingressi e safari: i prezzi veri

I siti antichi e i parchi sono la voce che sorprende. I prezzi che ho trovato io nel 2023, da ricontrollare prima di partire:

- **Sigiriya:** intorno ai 30 dollari a persona per gli stranieri, con la salita di un'ora e mezza o due.
- **Anuradhapura:** circa 25-30 dollari, più la guida, che io ho pagato 6.500 rupie (19 €) più la mancia.
- **Pidurangala**, la roccia davanti a Sigiriya, per il tramonto: 1.000 rupie. **Mihintale:** 500 rupie, più 50 per il sarong.
- **Tempio del Dente** a Kandy: 2.000 rupie.
- **Polonnaruwa:** bici a noleggio 1.000 rupie.
- **Safari a Minneriya:** circa 12.000 rupie a jeep, da dividere in sei o sette, più l'ingresso.
- **Safari a Yala:** 12.000-16.000 rupie a jeep, più l'ingresso, 27-30 € a persona, e la mancia.
- **Zip line Flying Ravana** a Ella: circa 20 €.

## Mangiare: dal rice and curry al pesce sulla spiaggia

Mangiare costa poco. A Colombo, secondo Numbeo, un pasto in un locale semplice costa circa **1.450 rupie**, una cena per due in un ristorante medio circa **8.000 rupie**. Un pranzo tipico lungo la strada l'ho pagato circa 2.000 rupie; una cena di pesce sul mare a Negombo circa 12 € a testa. Nei ristoranti turistici della costa sud e nei resort i prezzi salgono.

## Contanti, mance e Poya

- **Rupie in contanti:** si prelevano in aeroporto. Guide, jeep dei safari, piccoli ristoranti e tuk tuk spesso prendono solo contanti.
- **Mance:** a guide, autisti e jeep dei safari si lasciano quasi sempre.
- **SIM:** conviene comprarla dopo il controllo passaporti, non ai banchi prima, dove gli stessi pacchetti costano molto di più.
- **Poya:** nei giorni di luna piena non si vendono alcolici.
- **Rupie avanzate:** vanno spese prima dei controlli in aeroporto: dopo, i prezzi sono in dollari e il cambio è sfavorevole.

## Come spendere meno in Sri Lanka

- Partire a **maggio** o a **novembre**, quando voli e alberghi costano meno: il calendario è nella guida su [quando andare in Sri Lanka](/consigli/quando-andare-in-sri-lanka).
- Viaggiare in quattro o più per dividere l'autista.
- Scegliere uno o due safari, non tutti i parchi.
- Mangiare rice and curry nei locali dove mangiano gli srilankesi.
- Usare il treno sull'altopiano, prenotandolo per tempo.

## Domande frequenti

**Quanto costa una settimana in Sri Lanka?**
Sul posto circa 315 € a persona in fascia economica e circa 630 € in fascia media, in camera doppia, più il volo, in media circa 800 € dall'Italia.

**Quanto si spende al giorno in Sri Lanka?**
Circa 45 € a persona in versione economica, 90 € in fascia media, da 195 € in fascia alta. Ingressi, safari e autista sono le voci che pesano di più.

**Quanto costa un autista in Sri Lanka?**
Dipende dai giorni e dal mezzo: il costo si divide tra chi viaggia, e in gruppo conviene. Io avevo il van con autista compreso nel pacchetto, quindi non ho un prezzo a giornata da darti.

**Quanto costa il volo per lo Sri Lanka dall'Italia?**
In media circa 800 € andata e ritorno, con uno scalo. Maggio è il mese più economico, dicembre e agosto i più cari.

**Quanti contanti portare in Sri Lanka?**
Io consiglio 250 € a persona di spese sul posto alla partenza, più circa 200 € durante il viaggio. Le rupie si prelevano all'arrivo; servono contanti per guide, safari, tuk tuk e mance.

**Lo Sri Lanka è caro?**
Per dormire e mangiare no. Diventano care le tariffe da stranieri di siti e parchi, i resort sulla costa e l'autista, se si viaggia in due.

Per confrontare la spesa con le Maldive c'è la guida [Sri Lanka o Maldive](/consigli/sri-lanka-o-maldive); il giro completo è nel viaggio [Sri Lanka in 12 giorni](/viaggi/sri-lanka-2023), e tutte le tappe sono nella pagina dello [Sri Lanka](/destinazioni/sri-lanka).`,
    },
    en: {
      titolo: 'How much does a trip to Sri Lanka cost? Budget, driver, safaris',
      titoloSeo: 'How much does a trip to Sri Lanka cost? 2027 budget',
      descrizione:
        'How much a trip to Sri Lanka costs: flights from about €670, €45 to €195 a day per person, budgets for 7, 10 and 14 days, driver, safaris and entry fees.',
      lead:
        'On the ground Sri Lanka costs about €45 a day per person on a budget, €90 mid-range and from €195 at the top end, flights excluded. A return flight from Italy to Colombo, with one stop, averages about €800.',
      corpo: `A ten-day trip to Sri Lanka, for one person sharing a double room, costs roughly **€45 a day** on a budget, **€90 a day** mid-range and **from €195 a day** at the top end, plus the flight, which is the biggest single cost. Sleeping and eating are cheap on the island: what pushes the bill up is a car with a driver, entry to the ancient sites and the safaris, which foreigners pay in dollars. The figures come from this site's data and prices checked in December 2026; where I write in the first person, it is my 12-day trip in November 2023.

For reference: at the end of 2026 **one euro buys about 355 Sri Lankan rupees**. So 1,000 rupees is just under €3, and 10,000 rupees about €28.

## How much does Sri Lanka cost per day?

Average daily spend per person, sharing a double room, flights excluded:

| Item | Budget | Mid-range | Comfort |
|---|---|---|---|
| Accommodation | €10 | €30 | €90 |
| Food | €10 | €15 | €30 |
| Transport | €10 | €20 | €35 |
| Activities and tickets | €15 | €25 | €40 |
| **Total per day** | **€45** | **€90** | **€195** |

Activities weigh more than elsewhere in Asia: Sigiriya, Anuradhapura and the national parks have foreigner rates, in dollars. A car with a driver pays off for two or more.

## How much does a week, 10 days or two weeks in Sri Lanka cost?

Multiplying the daily figures, per person and without the flight:

| Length | Budget | Mid-range | Comfort |
|---|---|---|---|
| 7 days | about €315 | about €630 | about €1,365 |
| 10 days | about €450 | about €900 | about €1,950 |
| 14 days | about €630 | about €1,260 | about €2,730 |

A mid-range week, flight included, comes to around **€1,450 per person**; two weeks around €2,050.

## What I spent

My trip was a package with a private van, driver and hotels arranged by a local agency. On top of the package, my advice is to leave with **€250 per person** for spending on the ground, which covers a few extra activities too, and to allow **another €200 per person** during the trip for food, drinks, water, souvenirs and massages. In 2023 the ETA, the entry authorisation, cost me about €70: today it is free for Italians and many other nationalities.

## How much is the flight to Sri Lanka?

It is the biggest expense. According to KAYAK, in December 2026 a return flight from Italy to **Colombo** averaged **€797**, always with at least one stop in the Gulf or Istanbul: the most popular airlines are Etihad, Turkish, Air Arabia and Qatar. **May** is the cheapest month (about €666), **December** and **August** the dearest (over €960). From Bergamo fares of around €530 turned up.

To enter you need an online **ETA**: since 25 May 2026 it is free for Italian, Spanish, British and US citizens, among others, and valid for 30 days.

## From the airport and around town

You land at **Katunayake**, 20-30 minutes from Negombo and 40-60 from Colombo. The official taxi desk charges about **8,000 rupees** to Colombo Fort; PickMe or Uber about 2,500-4,000, plus the toll. Bus 187 costs about 350 rupees. From the airport to Negombo I paid about 6,000 rupees per car with a trusted driver, and about 5,000 on the way back. For tuk tuks in town, use the app or agree the price before getting in.

## Driver, train or tuk tuk?

This is the choice that changes the budget most.

- **Car or van with a driver:** this is how I travelled, for the whole route. It is the most comfortable option, and driving yourself in Sri Lanka is strongly discouraged. The cost is shared between travellers: worth it for four to six, top-end for two.
- **Trains:** the scenic stretch between Nanu Oya and Ella is cheap, but reserved seats sell out early and delays are the norm.
- **Rented tuk tuk:** if you want to drive yourself you can rent one with a temporary local permit, about $30-40, plus an international driving permit. You need to cope with the traffic.
- **Local buses:** the cheapest, but crowded and slow.

## Entry fees and safaris: real prices

The ancient sites and the parks are the surprise item. The prices I found in 2023, to be rechecked before you go:

- **Sigiriya:** around $30 per person for foreigners, with a climb of an hour and a half to two hours.
- **Anuradhapura:** about $25-30, plus the guide, who cost me 6,500 rupees (€19) plus a tip.
- **Pidurangala**, the rock facing Sigiriya, for sunset: 1,000 rupees. **Mihintale:** 500 rupees, plus 50 for the sarong.
- **Temple of the Tooth** in Kandy: 2,000 rupees.
- **Polonnaruwa:** bike rental 1,000 rupees.
- **Minneriya safari:** about 12,000 rupees per jeep, shared by six or seven, plus entry.
- **Yala safari:** 12,000-16,000 rupees per jeep, plus entry, €27-30 per person, and a tip.
- **Flying Ravana zip line** in Ella: about €20.

## Food: from rice and curry to fish on the beach

Eating is cheap. In Colombo, according to Numbeo, a meal at a simple place costs about **1,450 rupees**, dinner for two at a mid-range restaurant about **8,000 rupees**. I paid about 2,000 rupees for a typical lunch on the road, and about €12 a head for a seafood dinner by the sea in Negombo. Tourist restaurants on the south coast and resorts charge more.

## Cash, tips and Poya days

- **Rupees in cash:** withdraw them at the airport. Guides, safari jeeps, small restaurants and tuk tuks often take cash only.
- **Tips:** almost always expected by guides, drivers and safari jeeps.
- **SIM card:** buy it after passport control, not at the desks before it, where the same packages cost much more.
- **Poya days:** no alcohol is sold on full-moon days.
- **Leftover rupees:** spend them before airport security: after that, prices are in dollars at a poor rate.

## How to spend less in Sri Lanka

- Go in **May** or **November**, when flights and hotels cost less: the calendar is in the guide to [the best time to visit Sri Lanka](/consigli/quando-andare-in-sri-lanka).
- Travel as a group of four or more to share the driver.
- Pick one or two safaris, not every park.
- Eat rice and curry where Sri Lankans eat.
- Use the train in the hills, booked well ahead.

## Frequently asked questions

**How much does a week in Sri Lanka cost?**
On the ground about €315 per person on a budget and about €630 mid-range, sharing a double room, plus the flight, on average about €800 from Italy.

**How much do you spend per day in Sri Lanka?**
About €45 per person on a budget, €90 mid-range, from €195 at the top end. Entry fees, safaris and the driver are the biggest items.

**How much does a driver cost in Sri Lanka?**
It depends on the days and the vehicle: the cost is shared, and it pays off in a group. My van and driver were included in a package, so I do not have a daily rate to give you.

**How much is a flight to Sri Lanka from Italy?**
On average about €800 return, with one stop. May is the cheapest month, December and August the dearest.

**How much cash should you bring to Sri Lanka?**
I suggest €250 per person for spending on the ground at the start, plus about €200 during the trip. Withdraw rupees on arrival; you need cash for guides, safaris, tuk tuks and tips.

**Is Sri Lanka expensive?**
Not for sleeping and eating. What gets expensive is the foreigner rates at sites and parks, coastal resorts and a driver if there are only two of you.

To compare costs with the Maldives, see [Sri Lanka or the Maldives](/consigli/sri-lanka-o-maldive); the full route is in the [Sri Lanka in 12 days](/viaggi/sri-lanka-2023) trip, and every stop is on the [Sri Lanka](/destinazioni/sri-lanka) page.`,
    },
    es: {
      titolo: 'Cuánto cuesta viajar a Sri Lanka: presupuesto, chófer, safaris',
      titoloSeo: 'Cuánto cuesta viajar a Sri Lanka: presupuesto 2027',
      descrizione:
        'Cuánto cuesta un viaje a Sri Lanka: vuelo desde unos 670 €, de 45 a 195 € al día por persona, presupuesto para 7, 10 y 14 días, chófer, safaris y entradas.',
      lead:
        'Sobre el terreno Sri Lanka cuesta unos 45 € al día por persona en versión económica, 90 € en gama media y desde 195 € en gama alta, sin vuelos. El vuelo de ida y vuelta desde Italia a Colombo, con una escala, cuesta de media unos 800 €.',
      corpo: `Un viaje de diez días a Sri Lanka, para una persona en habitación doble, cuesta más o menos **45 € al día** en gama económica, **90 € al día** en gama media y **desde 195 € al día** en gama alta, más el vuelo, que es el gasto mayor. En la isla dormir y comer cuesta poco: lo que sube la cuenta es el coche con chófer, las entradas a los sitios antiguos y los safaris, que los extranjeros pagan en dólares. Las cifras salen de los datos de este sitio y de precios comprobados en diciembre de 2026; donde escribo en primera persona es mi viaje de 12 días, en noviembre de 2023.

El cambio, para orientarse: a finales de 2026 **un euro vale unas 355 rupias de Sri Lanka**. Así que 1.000 rupias son algo menos de 3 €, y 10.000 rupias unos 28 €.

## ¿Cuánto cuesta Sri Lanka al día?

Gasto medio al día por persona, en habitación doble, sin vuelos:

| Partida | Económico | Medio | Confort |
|---|---|---|---|
| Alojamiento | 10 € | 30 € | 90 € |
| Comida | 10 € | 15 € | 30 € |
| Transporte | 10 € | 20 € | 35 € |
| Actividades y entradas | 15 € | 25 € | 40 € |
| **Total al día** | **45 €** | **90 €** | **195 €** |

Las actividades pesan más que en otros países de Asia: Sigiriya, Anuradhapura y los parques nacionales tienen tarifa de extranjero, en dólares. El coche con chófer compensa entre dos o más.

## ¿Cuánto cuesta una semana, 10 días o dos semanas en Sri Lanka?

Multiplicando el gasto diario, por persona y sin el vuelo:

| Duración | Económico | Medio | Confort |
|---|---|---|---|
| 7 días | unos 315 € | unos 630 € | unos 1.365 € |
| 10 días | unos 450 € | unos 900 € | unos 1.950 € |
| 14 días | unos 630 € | unos 1.260 € | unos 2.730 € |

Una semana en gama media, con el vuelo, ronda los **1.450 € por persona**; dos semanas, unos 2.050 €.

## Cuánto gasté yo

Mi viaje era un paquete con furgoneta privada, chófer y hoteles organizados por una agencia local. Aparte del paquete, mi consejo es salir con **250 € por persona** para los gastos sobre el terreno, que alcanzan incluso con alguna actividad extra, y contar con **otros 200 € por persona** durante el viaje para comida, bebida, agua, recuerdos y masajes. En 2023 la ETA, la autorización de entrada, me costó unos 70 €: hoy es gratuita para españoles, italianos y muchas otras nacionalidades.

## ¿Cuánto cuesta el vuelo a Sri Lanka?

Es el gasto mayor. Según KAYAK, en diciembre de 2026 el vuelo de ida y vuelta desde Italia a **Colombo** costaba de media **797 €**, siempre con al menos una escala en el Golfo o en Estambul: las compañías más elegidas son Etihad, Turkish, Air Arabia y Qatar. **Mayo** es el mes más barato (unos 666 €), **diciembre** y **agosto** los más caros (más de 960 €). Desde Bérgamo aparecieron vuelos de unos 530 €.

Para entrar hace falta la **ETA** en línea: desde el 25 de mayo de 2026 es gratuita para los ciudadanos españoles, italianos y británicos, entre otros, y vale 30 días.

## Desde el aeropuerto y en la ciudad

Se aterriza en **Katunayake**, a 20-30 minutos de Negombo y a 40-60 de Colombo. El taxi del mostrador oficial hasta Colombo Fort cuesta unas **8.000 rupias**; con PickMe o Uber unas 2.500-4.000, más el peaje. El autobús 187 cuesta unas 350 rupias. Yo del aeropuerto a Negombo pagué unas 6.000 rupias por coche con un chófer de confianza, y unas 5.000 a la vuelta. Para los tuk tuk en la ciudad conviene la app o fijar el precio antes de subir.

## ¿Chófer, tren o tuk tuk?

Es la elección que más cambia el presupuesto.

- **Coche o furgoneta con chófer:** así viajé yo, durante toda la ruta. Es lo más cómodo, y en Sri Lanka conducir por cuenta propia está muy desaconsejado. El coste se reparte entre quienes viajan: entre cuatro o seis compensa, entre dos lleva a la gama alta.
- **Trenes:** el tramo panorámico entre Nanu Oya y Ella cuesta poco, pero los asientos reservados se agotan pronto y los retrasos son la norma.
- **Tuk tuk de alquiler:** quien quiera conducir puede alquilarlo con un permiso local temporal, unos 30-40 dólares, más el permiso internacional. Hay que saber moverse en el tráfico.
- **Autobuses locales:** los más baratos, pero llenos y lentos.

## Entradas y safaris: los precios reales

Los sitios antiguos y los parques son la partida que sorprende. Los precios que encontré yo en 2023, para volver a comprobar antes de salir:

- **Sigiriya:** unos 30 dólares por persona para extranjeros, con una subida de hora y media o dos.
- **Anuradhapura:** unos 25-30 dólares, más el guía, que pagué 6.500 rupias (19 €) más la propina.
- **Pidurangala**, la roca frente a Sigiriya, para el atardecer: 1.000 rupias. **Mihintale:** 500 rupias, más 50 por el sarong.
- **Templo del Diente** en Kandy: 2.000 rupias.
- **Polonnaruwa:** bici de alquiler 1.000 rupias.
- **Safari en Minneriya:** unas 12.000 rupias por jeep, a repartir entre seis o siete, más la entrada.
- **Safari en Yala:** 12.000-16.000 rupias por jeep, más la entrada, 27-30 € por persona, y la propina.
- **Tirolina Flying Ravana** en Ella: unos 20 €.

## Comer: del rice and curry al pescado en la playa

Comer cuesta poco. En Colombo, según Numbeo, una comida en un local sencillo cuesta unas **1.450 rupias**, una cena para dos en un restaurante medio unas **8.000 rupias**. Un almuerzo típico en ruta lo pagué unas 2.000 rupias; una cena de pescado junto al mar en Negombo, unos 12 € por cabeza. En los restaurantes turísticos de la costa sur y en los resorts los precios suben.

## Efectivo, propinas y Poya

- **Rupias en efectivo:** se sacan en el aeropuerto. Guías, jeeps de safari, restaurantes pequeños y tuk tuk a menudo solo aceptan efectivo.
- **Propinas:** a guías, chóferes y jeeps de safari casi siempre se dejan.
- **SIM:** conviene comprarla después del control de pasaportes, no en los mostradores de antes, donde los mismos paquetes cuestan mucho más.
- **Poya:** los días de luna llena no se venden bebidas alcohólicas.
- **Rupias sobrantes:** hay que gastarlas antes de los controles del aeropuerto: después, los precios están en dólares y el cambio es malo.

## Cómo gastar menos en Sri Lanka

- Viajar en **mayo** o en **noviembre**, cuando vuelos y hoteles cuestan menos: el calendario está en la guía de [cuándo viajar a Sri Lanka](/consigli/quando-andare-in-sri-lanka).
- Viajar en grupo de cuatro o más para repartir el chófer.
- Elegir uno o dos safaris, no todos los parques.
- Comer rice and curry donde comen los ceilandeses.
- Usar el tren en las tierras altas, reservado con tiempo.

## Preguntas frecuentes

**¿Cuánto cuesta una semana en Sri Lanka?**
Sobre el terreno unos 315 € por persona en gama económica y unos 630 € en gama media, en habitación doble, más el vuelo, de media unos 800 € desde Italia.

**¿Cuánto se gasta al día en Sri Lanka?**
Unos 45 € por persona en versión económica, 90 € en gama media, desde 195 € en gama alta. Entradas, safaris y chófer son las partidas que más pesan.

**¿Cuánto cuesta un chófer en Sri Lanka?**
Depende de los días y del vehículo: el coste se reparte entre quienes viajan, y en grupo compensa. Yo tenía la furgoneta con chófer incluida en el paquete, así que no tengo una tarifa diaria que darte.

**¿Cuánto cuesta el vuelo a Sri Lanka desde Italia?**
De media unos 800 € ida y vuelta, con una escala. Mayo es el mes más barato, diciembre y agosto los más caros.

**¿Cuánto efectivo llevar a Sri Lanka?**
Yo aconsejo 250 € por persona para gastos sobre el terreno al salir, más unos 200 € durante el viaje. Las rupias se sacan al llegar; hace falta efectivo para guías, safaris, tuk tuk y propinas.

**¿Sri Lanka es caro?**
Para dormir y comer, no. Se encarecen las tarifas de extranjero de sitios y parques, los resorts de la costa y el chófer si se viaja en pareja.

Para comparar el gasto con Maldivas está la guía [Sri Lanka o Maldivas](/consigli/sri-lanka-o-maldive); la ruta completa está en el viaje [Sri Lanka en 12 días](/viaggi/sri-lanka-2023), y todas las etapas en la página de [Sri Lanka](/destinazioni/sri-lanka).`,
    },
  },
}
