import type { Consiglio } from './tipi'

/*
 * Note di redazione (non visibili). Verifica: 29 dicembre 2026.
 *
 * Parole chiave: it «quanto costa un viaggio in Thailandia», «budget viaggio Thailandia», «quanto
 * costa andare in Thailandia 2 settimane»; en «how much does a trip to Thailand cost», «Thailand trip
 * cost», «Thailand travel budget per day»; es «cuánto cuesta viajar a Tailandia», «presupuesto viaje
 * Tailandia».
 *
 * Dati del sito: spesa al giorno a persona in tre fasce da src/content/paesi-mesi/thailandia.ts
 * (50 / 90 / 205 €); i budget per 7, 10 e 14 giorni sono quelle cifre moltiplicate per i giorni,
 * voli esclusi (nessun viaggio del sito ha un totale pagato: nessun totale inventato). Prezzi di
 * Sam Roi Yot, Kui Buri, Khao Sok, barca per Railay, molo di Tonsai, Airport Rail Link, taxi, Jay
 * Fai, Full Moon Party dal viaggio thailandia (giro di marzo 2025); Grand Palace, Elephant Nature
 * Park (2026), Tempio Bianco, Doi Inthanon, Grab dall'aeroporto dal viaggio thailandia-nord;
 * commissione ATM 220 baht, prova di fondi, TDAC, alcolici dalle 11 a mezzanotte da
 * src/content/paesi/thailandia.ts. Prima persona solo: Bangkok più volte, coda per Jay Fai, giro
 * del sud a marzo, Elephant Nature Park visitato.
 *
 * Fonti dei fatti non personali:
 * - Cambio BCE 28/12/2026: 1 € = 36,345 THB https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml
 * - Voli A/R Milano-Bangkok: KAYAK, aggiornato 25/12/2026: media 721 €, tipico 604-956 €, settembre il
 *   mese più economico (592 €), dicembre il più caro (1.027 €), agosto 932 €
 *   https://www.kayak.it/voli/Milano-MIL/Bangkok-BKK
 * - Numbeo Bangkok, aggiornato 28/12/2026: pasto economico 2,75 €, cena per due in ristorante medio
 *   33,06 €, birra 0,5 l 2,50 €, corsa sui mezzi 1,07 € https://www.numbeo.com/cost-of-living/in/Bangkok
 * Lasciati fuori: la tassa d'ingresso di 300 baht per i turisti (annunciata più volte, stato a
 * dicembre 2026 non verificabile); i prezzi di Wat Pho e Wat Arun (dati discordanti nei viaggi).
 */
export const consiglioCostoThailandia: Consiglio = {
  slug: 'quanto-costa-un-viaggio-in-thailandia',
  aggiornato: '2026-12-29',
  immagine: '/images/thailandia/maya-bay-faraglione-riccardo.jpg',
  imageAlt: {
    it: "La spiaggia di Maya Bay a Koh Phi Phi con i visitatori sulla sabbia bianca, l'acqua turchese e le pareti di roccia calcarea, con piante in primo piano",
    en: 'Maya Bay beach on Koh Phi Phi with visitors on the white sand, turquoise water and limestone cliffs, with plants in the foreground',
    es: 'La playa de Maya Bay en Koh Phi Phi con visitantes en la arena blanca, el agua turquesa y las paredes de caliza, con plantas en primer plano',
  },
  viaggi: ['thailandia', 'thailandia-nord'],
  testi: {
    it: {
      titolo: 'Quanto costa un viaggio in Thailandia: budget, voli, isole, cibo',
      titoloSeo: 'Quanto costa un viaggio in Thailandia: budget 2027',
      descrizione:
        'Quanto costa un viaggio in Thailandia: volo da 600 €, da 50 a oltre 200 € al giorno a persona, budget per 7, 10 e 14 giorni, parchi, barche, templi e bancomat.',
      lead:
        "Sul posto la Thailandia costa circa 50 € al giorno a persona in versione economica, 90 € in fascia media e da 200 € in fascia alta, voli esclusi. Il volo dall'Italia a Bangkok costa di solito 600-950 € andata e ritorno.",
      corpo: `Un viaggio in Thailandia di due settimane, per una persona in camera doppia, costa indicativamente **50 € al giorno** in fascia economica, **90 € al giorno** in fascia media e **da 205 € al giorno** in fascia alta, più il volo. Bangkok e il nord costano poco; Phuket, Koh Phi Phi e Koh Samui costano di più, e sotto Natale e Capodanno i prezzi delle isole salgono molto. Le cifre vengono dai viaggi del sito e dai prezzi controllati a dicembre 2026.

Il cambio, per orientarsi: a fine dicembre 2026 **un euro vale circa 36 baht** (36,3 secondo la BCE il 28 dicembre). Quindi 1.000 baht sono circa 27,50 €.

## Quanto costa al giorno la Thailandia?

Spesa media al giorno a persona, in camera doppia, voli esclusi:

| Voce | Economico | Medio | Comfort |
|---|---|---|---|
| Dormire | 15 € | 30 € | 90 € |
| Mangiare | 10 € | 20 € | 40 € |
| Trasporti | 10 € | 15 € | 30 € |
| Attività e ingressi | 15 € | 25 € | 45 € |
| **Totale al giorno** | **50 €** | **90 €** | **205 €** |

La voce che cambia di più tra un viaggio e l'altro sono le gite in barca e le immersioni: sulle isole si sommano ogni giorno barche, parchi e attrezzatura.

## Quanto costa una settimana, 10 giorni o due settimane in Thailandia?

Moltiplicando le spese al giorno, sempre a persona e senza il volo:

| Durata | Economico | Medio | Comfort |
|---|---|---|---|
| 7 giorni | circa 350 € | circa 630 € | circa 1.435 € |
| 10 giorni | circa 500 € | circa 900 € | circa 2.050 € |
| 14 giorni | circa 700 € | circa 1.260 € | circa 2.870 € |

Con il volo, due settimane in fascia media stanno intorno ai **1.900-2.200 € a persona**.

## Quanto costa il volo per la Thailandia?

Secondo i dati di KAYAK aggiornati a dicembre 2026, **Milano-Bangkok** costa in media **721 €** andata e ritorno, con un prezzo tipico tra **604 e 956 €**. Il mese più economico è settembre, i più cari dicembre, sopra i 1.000 €, e agosto. Da Bangkok i voli interni per Phuket, Krabi, Chiang Mai o Koh Samui costano poco; attenzione all'aeroporto, perché i low cost partono spesso da Don Mueang e non da Suvarnabhumi.

Per entrare non serve visto fino a 30 giorni, ma va compilata online la **TDAC**, la carta d'arrivo digitale gratuita, nelle 72 ore prima. Alla frontiera possono chiedere una prova di fondi: **20.000 baht** a persona.

## Dall'aeroporto e in città

- **Da Suvarnabhumi:** Airport Rail Link fino a Phaya Thai **15-45 baht**, in circa 27 minuti; taxi a tassametro dai chioschi del piano 1 circa **300-500 baht** con supplemento e pedaggi; Grab circa 380-550 baht.
- **Da Don Mueang:** treno SRT Red Line circa 20 baht, bus A1 circa 30 baht.
- **In città:** Grab è lo standard per auto e moto-taxi; una corsa sui mezzi costa circa 1 € (Numbeo, dicembre 2026). Chi propone un taxi «a prezzo fisso» chiede quasi sempre il doppio.

## Parchi, barche e templi: i prezzi

Nel giro del sud che ho fatto a marzo:

- **Parco di Sam Roi Yot** 200 baht a persona, **safari a Kui Buri** 1.050 baht.
- **Parco di Khao Sok** 220 baht; la notte sul lago Cheow Lan, nel resort galleggiante, è di solito venduta con i pasti inclusi.
- **Barca da Ao Nang a Railay** 200 baht a tratta.
- **Koh Phi Phi:** circa 20 baht di tassa al molo di Tonsai, in contanti; il viewpoint 30-50 baht.

Al nord e a Bangkok:

- **Grand Palace** circa 500 baht, con dress code rigido.
- **Elephant Nature Park**, dove sono stato: mezza giornata **2.500 baht** nel 2026.
- **Tempio Bianco** a Chiang Rai 200 baht per gli stranieri; **Doi Inthanon** circa 300 baht di ingresso al parco.
- **Full Moon Party** a Koh Phangan: 200 baht, in contanti ai cancelli.

## Mangiare: dallo street food alla stella Michelin

Mangiare costa pochissimo. A Bangkok, secondo Numbeo a dicembre 2026, un pasto semplice costa circa **2,75 €**, una cena per due in un ristorante medio circa **33 €**, una birra circa 2,50 €. Bancarelle e mercati serali sono la scelta più economica. L'eccezione è **Jay Fai**, la bancarella con la stella Michelin, dove ho fatto la coda dalle sette del mattino: la sua omelette al granchio costa **oltre 1.000 baht**. Gli indirizzi sono nella guida su [dove mangiare a Bangkok](/consigli/dove-mangiare-a-bangkok), e per la sera quella sui [rooftop bar di Bangkok](/consigli/bangkok-rooftop-bar), dove i prezzi sono un.altra cosa. Gli alcolici si vendono per legge dalle 11 a mezzanotte.

## Dormire: guesthouse, bungalow e resort

A Bangkok e al nord si dorme bene con poco; sulle isole i prezzi salgono, e nelle settimane di Natale e Capodanno salgono molto. Le zone sono nella guida su [dove dormire a Bangkok](/consigli/dove-dormire-a-bangkok). Per scegliere l'isola, e quindi la fascia di prezzo, c'è la guida [Thailandia, quale mare e quando](/consigli/thailandia-quale-mare-quando).

## Soldi: bancomat e contanti

Quasi tutte le banche thailandesi chiedono una **commissione fissa di circa 220 baht**, circa 6 €, su ogni prelievo con carta estera: conviene prelevare poche volte e importi alti. Per mercati, barche, songthaew e parchi servono contanti. Le carte vanno bene negli hotel e nei centri commerciali, dove però ci sono stati casi di clonazione.

## Come spendere meno in Thailandia

- Partire a **maggio-giugno** o **settembre-ottobre**, quando voli e hotel costano meno, scegliendo la costa giusta; il calendario è nella guida su [quando andare in Thailandia](/consigli/quando-andare-in-thailandia).
- Evitare Natale, Capodanno e Songkran sulle isole.
- Mangiare nei mercati e nei banchi di strada.
- Prelevare poche volte, per la commissione di 220 baht.
- Usare l'Airport Rail Link e Grab invece dei taxi a prezzo fisso.

## Domande frequenti

**Quanto costa un viaggio in Thailandia di 2 settimane?**
Sul posto circa 700 € a persona in fascia economica e circa 1.260 € in fascia media, in camera doppia, più il volo, di solito 600-950 € da Milano a Bangkok.

**Quanto si spende al giorno in Thailandia?**
Circa 50 € a persona in versione economica, 90 € in fascia media, da 205 € in fascia alta. Le isole costano più di Bangkok e del nord.

**Quanto costa il volo per Bangkok dall'Italia?**
Da Milano in media 721 € andata e ritorno, di solito tra 604 e 956 €. Settembre è il mese più economico, dicembre e agosto i più cari.

**Quanti soldi portare in Thailandia?**
Abbastanza contanti per i primi giorni e per la prova di fondi, che può essere chiesta all'ingresso: 20.000 baht a persona. Poi si preleva, poche volte, per la commissione di circa 220 baht.

**La Thailandia è cara?**
No: cibo, trasporti e alloggi a Bangkok e al nord costano molto meno che in Italia. Costano di più le isole in alta stagione, le gite in barca e i locali in quota.

**Serve il visto per la Thailandia?**
No, fino a 30 giorni per turismo dal 15 settembre 2026, con passaporto valido 6 mesi e la TDAC compilata online.

Per confrontare la spesa con l'Indonesia c'è la guida [Bali o Thailandia](/consigli/bali-o-thailandia); tutte le tappe sono nella pagina della [Thailandia](/destinazioni/thailandia).`,
    },
    en: {
      titolo: 'How much does a trip to Thailand cost? Budget, flights, islands, food',
      titoloSeo: 'How much does a trip to Thailand cost? 2027 budget',
      descrizione:
        'How much a trip to Thailand costs: flights from €600, €50 to over €200 a day per person, budgets for 7, 10 and 14 days, parks, boats, temples and ATMs.',
      lead:
        'On the ground, Thailand costs about €50 a day per person on a budget, €90 mid-range and from €200 at the top end, flights excluded. A return flight from Italy to Bangkok usually costs €600-950.',
      corpo: `A two-week trip to Thailand, for one person sharing a double room, costs roughly **€50 a day** on a budget, **€90 a day** mid-range and **from €205 a day** at the top end, plus the flight. Bangkok and the north are cheap; Phuket, Koh Phi Phi and Koh Samui cost more, and around Christmas and New Year island prices go up a lot. The figures come from the trips on this site and prices checked in December 2026.

The exchange rate, to get your bearings: at the end of December 2026 **one euro buys about 36 baht** (36.3 according to the ECB on 28 December). So 1,000 baht is about €27.50.

## How much does Thailand cost per day?

Average daily spend per person, sharing a double room, flights excluded:

| Item | Budget | Mid-range | Comfort |
|---|---|---|---|
| Accommodation | €15 | €30 | €90 |
| Food | €10 | €20 | €40 |
| Transport | €10 | €15 | €30 |
| Activities and tickets | €15 | €25 | €45 |
| **Total per day** | **€50** | **€90** | **€205** |

The item that varies most between trips is boat trips and diving: on the islands, boats, park fees and gear add up every day.

## How much do a week, 10 days or two weeks in Thailand cost?

Multiplying the daily figures, per person and without the flight:

| Length | Budget | Mid-range | Comfort |
|---|---|---|---|
| 7 days | about €350 | about €630 | about €1,435 |
| 10 days | about €500 | about €900 | about €2,050 |
| 14 days | about €700 | about €1,260 | about €2,870 |

With the flight, two mid-range weeks come to around **€1,900-2,200 per person**.

## How much is the flight to Thailand?

According to KAYAK data updated in December 2026, **Milan-Bangkok** costs on average **€721** return, with a typical price between **€604 and €956**. September is the cheapest month, December, above €1,000, and August the priciest. From Bangkok, domestic flights to Phuket, Krabi, Chiang Mai or Koh Samui are cheap; watch the airport, because low-cost flights often leave from Don Mueang, not Suvarnabhumi.

No visa is needed for up to 30 days, but you must fill in the **TDAC**, the free digital arrival card, online in the 72 hours before arrival. At the border you may be asked for proof of funds: **20,000 baht** per person.

## From the airport and around town

- **From Suvarnabhumi:** Airport Rail Link to Phaya Thai **15-45 baht**, in about 27 minutes; metered taxi from the level 1 kiosks about **300-500 baht** with surcharge and tolls; Grab about 380-550 baht.
- **From Don Mueang:** SRT Red Line train about 20 baht, A1 bus about 30 baht.
- **In town:** Grab is the standard for cars and motorbike taxis; a ride on public transport costs about €1 (Numbeo, December 2026). Anyone offering a "fixed price" taxi is almost always asking double.

## Parks, boats and temples: the prices

On the southern route I did in March:

- **Sam Roi Yot park** 200 baht per person, **Kui Buri safari** 1,050 baht.
- **Khao Sok park** 220 baht; the night on Cheow Lan Lake, in the floating resort, is usually sold with meals included.
- **Boat from Ao Nang to Railay** 200 baht each way.
- **Koh Phi Phi:** about 20 baht pier fee at Tonsai, in cash; the viewpoint 30-50 baht.

In the north and Bangkok:

- **Grand Palace** about 500 baht, with a strict dress code.
- **Elephant Nature Park**, which I visited: half day **2,500 baht** in 2026.
- **White Temple** in Chiang Rai 200 baht for foreigners; **Doi Inthanon** about 300 baht park entry.
- **Full Moon Party** on Koh Phangan: 200 baht, cash at the gates.

## Food: from street food to a Michelin star

Eating is very cheap. In Bangkok, according to Numbeo in December 2026, a simple meal costs about **€2.75**, dinner for two in a mid-range restaurant about **€33**, a beer about €2.50. Stalls and night markets are the cheapest choice. The exception is **Jay Fai**, the street stall with a Michelin star, where I queued from seven in the morning: her crab omelette costs **over 1,000 baht**. Addresses are in the guide to [where to eat in Bangkok](/consigli/dove-mangiare-a-bangkok), and for the evening in the guide to [Bangkok rooftop bars](/consigli/bangkok-rooftop-bar), where prices are another matter. By law alcohol is sold from 11 am to midnight.

## Accommodation: guesthouses, bungalows and resorts

In Bangkok and the north you can sleep well for little; on the islands prices rise, and over Christmas and New Year they jump a lot. Areas are in the guide to [where to stay in Bangkok](/consigli/dove-dormire-a-bangkok). To choose an island, and so a price range, see [Thailand, which coast and when](/consigli/thailandia-quale-mare-quando).

## Money: ATMs and cash

Almost all Thai banks charge a **flat fee of about 220 baht**, about €6, on every withdrawal with a foreign card: withdraw rarely and in large amounts. Markets, boats, songthaew and parks need cash. Cards are fine in hotels and shopping malls, where there have however been cases of card cloning.

## How to spend less in Thailand

- Travel in **May-June** or **September-October**, when flights and hotels cost less, choosing the right coast; the calendar is in the guide on [when to visit Thailand](/consigli/quando-andare-in-thailandia).
- Avoid Christmas, New Year and Songkran on the islands.
- Eat at markets and street stalls.
- Withdraw rarely, because of the 220 baht fee.
- Use the Airport Rail Link and Grab instead of fixed-price taxis.

## Frequently asked questions

**How much does a 2-week trip to Thailand cost?**
On the ground about €700 per person on a budget and about €1,260 mid-range, sharing a double room, plus the flight, usually €600-950 from Milan to Bangkok.

**How much do you spend per day in Thailand?**
About €50 per person on a budget, €90 mid-range, from €205 at the top end. The islands cost more than Bangkok and the north.

**How much is a flight to Bangkok from Italy?**
From Milan on average €721 return, usually between €604 and €956. September is the cheapest month, December and August the priciest.

**How much money should you take to Thailand?**
Enough cash for the first days and for the proof of funds you may be asked for on arrival: 20,000 baht per person. After that, withdraw a few times only, because of the fee of about 220 baht.

**Is Thailand expensive?**
No: food, transport and accommodation in Bangkok and the north cost much less than in Italy. Islands in high season, boat trips and sky bars cost more.

**Do you need a visa for Thailand?**
No, up to 30 days for tourism since 15 September 2026, with a passport valid for 6 months and the TDAC filled in online.

To compare costs with Indonesia, see [Bali or Thailand](/consigli/bali-o-thailandia); every stop is on the [Thailand](/destinazioni/thailandia) page.`,
    },
    es: {
      titolo: 'Cuánto cuesta viajar a Tailandia: presupuesto, vuelos, islas, comida',
      titoloSeo: 'Cuánto cuesta viajar a Tailandia: presupuesto 2027',
      descrizione:
        'Cuánto cuesta un viaje a Tailandia: vuelo desde 600 €, de 50 a más de 200 € al día por persona, presupuesto para 7, 10 y 14 días, parques, barcos, templos y cajeros.',
      lead:
        'Sobre el terreno, Tailandia cuesta unos 50 € al día por persona en versión económica, 90 € en gama media y desde 200 € en gama alta, sin vuelos. El vuelo de Italia a Bangkok suele costar 600-950 € ida y vuelta.',
      corpo: `Un viaje de dos semanas a Tailandia, para una persona en habitación doble, cuesta aproximadamente **50 € al día** en gama económica, **90 € al día** en gama media y **desde 205 € al día** en gama alta, más el vuelo. Bangkok y el norte son baratos; Phuket, Koh Phi Phi y Koh Samui cuestan más, y en Navidad y Año Nuevo los precios de las islas suben mucho. Las cifras salen de los viajes de la web y de precios comprobados en diciembre de 2026.

El cambio, para orientarse: a finales de diciembre de 2026 **un euro vale unos 36 bahts** (36,3 según el BCE el 28 de diciembre). Así que 1.000 bahts son unos 27,50 €.

## ¿Cuánto cuesta Tailandia al día?

Gasto medio diario por persona, en habitación doble, sin vuelos:

| Partida | Económico | Medio | Confort |
|---|---|---|---|
| Alojamiento | 15 € | 30 € | 90 € |
| Comida | 10 € | 20 € | 40 € |
| Transporte | 10 € | 15 € | 30 € |
| Actividades y entradas | 15 € | 25 € | 45 € |
| **Total al día** | **50 €** | **90 €** | **205 €** |

Lo que más cambia de un viaje a otro son las excursiones en barco y el buceo: en las islas se suman cada día barcos, parques y equipo.

## ¿Cuánto cuesta una semana, 10 días o dos semanas en Tailandia?

Multiplicando el gasto diario, por persona y sin el vuelo:

| Duración | Económico | Medio | Confort |
|---|---|---|---|
| 7 días | unos 350 € | unos 630 € | unos 1.435 € |
| 10 días | unos 500 € | unos 900 € | unos 2.050 € |
| 14 días | unos 700 € | unos 1.260 € | unos 2.870 € |

Con el vuelo, dos semanas en gama media rondan los **1.900-2.200 € por persona**.

## ¿Cuánto cuesta el vuelo a Tailandia?

Según los datos de KAYAK actualizados en diciembre de 2026, **Milán-Bangkok** cuesta de media **721 €** ida y vuelta, con un precio típico entre **604 y 956 €**. El mes más barato es septiembre, los más caros diciembre, por encima de 1.000 €, y agosto. Desde Bangkok los vuelos internos a Phuket, Krabi, Chiang Mai o Koh Samui cuestan poco; ojo con el aeropuerto, porque los low cost suelen salir de Don Mueang y no de Suvarnabhumi.

Para entrar no hace falta visado hasta 30 días, pero hay que rellenar online la **TDAC**, la tarjeta de llegada digital gratuita, en las 72 horas previas. En la frontera pueden pedir prueba de fondos: **20.000 bahts** por persona.

## Desde el aeropuerto y por la ciudad

- **Desde Suvarnabhumi:** Airport Rail Link hasta Phaya Thai **15-45 bahts**, en unos 27 minutos; taxi con taxímetro desde los quioscos de la planta 1 unos **300-500 bahts** con recargo y peajes; Grab unos 380-550 bahts.
- **Desde Don Mueang:** tren SRT Red Line unos 20 bahts, autobús A1 unos 30 bahts.
- **En la ciudad:** Grab es lo habitual para coches y mototaxis; un viaje en transporte público cuesta alrededor de 1 € (Numbeo, diciembre de 2026). Quien ofrece un taxi «a precio fijo» casi siempre pide el doble.

## Parques, barcos y templos: los precios

En la ruta del sur que hice en marzo:

- **Parque de Sam Roi Yot** 200 bahts por persona, **safari en Kui Buri** 1.050 bahts.
- **Parque de Khao Sok** 220 bahts; la noche en el lago Cheow Lan, en el resort flotante, se vende normalmente con las comidas incluidas.
- **Barca de Ao Nang a Railay** 200 bahts por trayecto.
- **Koh Phi Phi:** unos 20 bahts de tasa en el muelle de Tonsai, en efectivo; el mirador 30-50 bahts.

En el norte y en Bangkok:

- **Gran Palacio** unos 500 bahts, con código de vestimenta estricto.
- **Elephant Nature Park**, donde estuve: media jornada **2.500 bahts** en 2026.
- **Templo Blanco** en Chiang Rai 200 bahts para extranjeros; **Doi Inthanon** unos 300 bahts de entrada al parque.
- **Full Moon Party** en Koh Phangan: 200 bahts, en efectivo en la entrada.

## Comer: de la comida callejera a la estrella Michelin

Comer cuesta poquísimo. En Bangkok, según Numbeo en diciembre de 2026, una comida sencilla cuesta unos **2,75 €**, una cena para dos en un restaurante medio unos **33 €**, una cerveza unos 2,50 €. Los puestos y los mercados nocturnos son la opción más barata. La excepción es **Jay Fai**, el puesto callejero con estrella Michelin, donde hice cola desde las siete de la mañana: su tortilla de cangrejo cuesta **más de 1.000 bahts**. Las direcciones están en la guía de [dónde comer en Bangkok](/consigli/dove-mangiare-a-bangkok), y para la noche en la de los [rooftop bars de Bangkok](/consigli/bangkok-rooftop-bar), donde los precios son otra cosa. Por ley, el alcohol se vende de 11 a medianoche.

## Dormir: guesthouses, bungalows y resorts

En Bangkok y en el norte se duerme bien por poco; en las islas los precios suben, y en Navidad y Año Nuevo suben mucho. Las zonas están en la guía de [dónde alojarse en Bangkok](/consigli/dove-dormire-a-bangkok). Para elegir isla, y con ella la gama de precios, está la guía [Tailandia, qué mar y cuándo](/consigli/thailandia-quale-mare-quando).

## Dinero: cajeros y efectivo

Casi todos los bancos tailandeses cobran una **comisión fija de unos 220 bahts**, unos 6 €, por cada retirada con tarjeta extranjera: conviene sacar pocas veces y cantidades altas. Para mercados, barcos, songthaew y parques hace falta efectivo. Las tarjetas funcionan en hoteles y centros comerciales, donde sin embargo ha habido casos de clonación.

## Cómo gastar menos en Tailandia

- Viajar en **mayo-junio** o **septiembre-octubre**, cuando vuelos y hoteles cuestan menos, eligiendo la costa adecuada; el calendario está en la guía de [cuándo viajar a Tailandia](/consigli/quando-andare-in-thailandia).
- Evitar Navidad, Año Nuevo y Songkran en las islas.
- Comer en mercados y puestos callejeros.
- Sacar dinero pocas veces, por la comisión de 220 bahts.
- Usar el Airport Rail Link y Grab en lugar de taxis a precio fijo.

## Preguntas frecuentes

**¿Cuánto cuesta un viaje a Tailandia de 2 semanas?**
Sobre el terreno unos 700 € por persona en gama económica y unos 1.260 € en gama media, en habitación doble, más el vuelo, normalmente 600-950 € de Milán a Bangkok.

**¿Cuánto se gasta al día en Tailandia?**
Unos 50 € por persona en versión económica, 90 € en gama media y desde 205 € en gama alta. Las islas cuestan más que Bangkok y el norte.

**¿Cuánto cuesta el vuelo a Bangkok desde Italia?**
Desde Milán, de media 721 € ida y vuelta, normalmente entre 604 y 956 €. Septiembre es el mes más barato, diciembre y agosto los más caros.

**¿Cuánto dinero llevar a Tailandia?**
Efectivo suficiente para los primeros días y para la prueba de fondos que pueden pedir a la entrada: 20.000 bahts por persona. Después se saca en el cajero, pocas veces, por la comisión de unos 220 bahts.

**¿Tailandia es cara?**
No: comida, transporte y alojamiento en Bangkok y en el norte cuestan mucho menos que en Italia. Lo caro son las islas en temporada alta, las excursiones en barco y los bares en las alturas.

**¿Hace falta visado para Tailandia?**
No, hasta 30 días por turismo desde el 15 de septiembre de 2026, con pasaporte válido 6 meses y la TDAC rellenada online.

Para comparar el gasto con Indonesia está la guía [Bali o Tailandia](/consigli/bali-o-thailandia); todas las etapas están en la página de [Tailandia](/destinazioni/thailandia).`,
    },
  },
}
