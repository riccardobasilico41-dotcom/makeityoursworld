import type { Consiglio } from './tipi'

/*
 * Note di redazione (non visibili). Verifica: 29 dicembre 2026.
 *
 * Parole chiave: it «quanto costa un viaggio in Messico», «budget viaggio Messico», «quanto costa
 * andare in Messico 2 settimane»; en «how much does a trip to Mexico cost», «Mexico trip cost»,
 * «Mexico travel budget per day»; es «cuánto cuesta viajar a México», «presupuesto viaje México».
 *
 * Dati del sito: spesa al giorno a persona in tre fasce da src/content/paesi-mesi/messico.ts
 * (70 / 145 / 320 €); i budget per 7, 10 e 14 giorni sono quelle cifre moltiplicate per i giorni,
 * voli esclusi (nessun viaggio del sito ha un totale: nessun totale inventato). Fasce in pesos
 * dei viaggi messico-dia-de-los-muertos e messico-cdmx-baja-california; prezzi di traghetti,
 * Isla Contoy, Visitax, Chichén Itzá e Tulum da messico-island-hopping (verificati il 22/12/2026);
 * squalo balena a La Paz, auto in Baja, Teotihuacán da messico-cdmx-baja-california.
 * Prima persona di Rick solo dai viaggi: Isla Contoy 100-150 USD a persona quando l'ha fatta,
 * Caleta Tankah 300 pesos in contanti, Chichén Itzá e Ik Kil pagati con carta, squalo balena
 * «costa parecchio ma vale». Nessun prezzo verificato per lo squalo balena a Holbox: non dato.
 *
 * Fonti dei fatti non personali:
 * - Cambio BCE 28/12/2026: 1 € = 21,3089 MXN
 *   https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-mxn.en.html
 * - Voli A/R: KAYAK, aggiornato 24/12/2026, mediane degli ultimi 12 mesi. Milano-Cancún media
 *   981 €, tipico 849-1.168 €, settembre il mese più economico (789 €), agosto il più caro (1.222 €)
 *   https://www.kayak.it/voli/Milano-MIL/Cancun-CUN ; Roma-Città del Messico media 1.125 €, tipico
 *   999-1.281 € https://www.kayak.it/voli/Roma-ROM/Citta-del-Messico-MEX
 * - DNR (diritto per non residenti) 983 MXN nel 2026, 1.158 MXN dal 2027, di norma nel biglietto
 *   aereo: Ley Federal de Derechos 2027, DOF 13/11/2026 https://dof.gob.mx/nota_detalle_popup.php?codigo=5803759 ;
 *   viveusa.mx per il 2026.
 * - Visitax: annunciato fermo a circa 285 MXN nel 2026 (rivieramayanews.mx); importo 2027 non
 *   ancora pubblicato; segnalati sovrapprezzi ai chioschi dell'aeroporto (Diario de Yucatán 8/11/2026).
 * - Chichén Itzá 697 MXN dal 27/3/2026 (Xataka México, Por Esto); Teotihuacán e Museo
 *   Nacional de Antropología 210 MXN (La Razón 30/12/2025); nuove tariffe INAH dal 1/1/2027,
 *   importi per sito non pubblicati (Infobae 25/12/2026).
 * - Tren Maya Mérida Teya-Cancún Aeropuerto, classe Turista per stranieri 977,50 MXN (Por Esto 8/7/2026).
 * - Numbeo Città del Messico, aggiornato 26/12/2026: pasto economico 9,43 €, cena per due in
 *   ristorante medio 43,15 €, birra 0,5 l 2,83 € https://www.numbeo.com/cost-of-living/in/Mexico-City
 * - Assicurazione di responsabilità civile messicana obbligatoria e non coperta dalle carte di
 *   credito: noticiasgobierno.com; Farnesina (nel viaggio messico-cdmx-baja-california).
 */
export const consiglioCostoMessico: Consiglio = {
  slug: 'quanto-costa-un-viaggio-in-messico',
  aggiornato: '2026-12-29',
  immagine: '/images/messico/squalo-balena-nuoto-riccardo.jpg',
  imageAlt: {
    it: "Uno squalo balena a macchie bianche nuota nell'acqua turchese, con alcuni nuotatori in superficie sopra di lui",
    en: 'A white-spotted whale shark swimming in turquoise water, with a few swimmers on the surface above it',
    es: 'Un tiburón ballena con manchas blancas nada en el agua turquesa, con algunos nadadores en la superficie',
  },
  viaggi: [
    'messico-beach-life',
    'messico-island-hopping',
    'messico-yucatan-completo',
    'messico-dia-de-los-muertos',
    'messico-cdmx-baja-california',
  ],
  testi: {
    it: {
      titolo: 'Quanto costa un viaggio in Messico: budget, voli, ingressi, tasse',
      titoloSeo: 'Quanto costa un viaggio in Messico: budget 2027',
      descrizione:
        'Quanto costa un viaggio in Messico: volo da 850 €, da 70 a oltre 300 € al giorno a persona, budget per 7, 10 e 14 giorni, ingressi, Visitax e Tren Maya.',
      lead:
        "Sul posto il Messico costa circa 70 € al giorno a persona in versione economica, 145 € in fascia media e da 320 € in fascia alta, voli esclusi. Il volo dall'Italia a Cancún costa di solito 850-1.170 € andata e ritorno.",
      corpo: `Un viaggio in Messico di due settimane, per una persona in camera doppia, costa indicativamente **70 € al giorno** in fascia economica, **145 € al giorno** in fascia media e **da 320 € al giorno** in fascia alta, più il volo intercontinentale. L'entroterra dello Yucatán, Mérida, Valladolid e Oaxaca costano poco; Tulum, Playa del Carmen e Los Cabos hanno prezzi quasi europei. Le cifre vengono dai viaggi del sito e dai prezzi controllati a dicembre 2026.

Il cambio, per orientarsi: a fine dicembre 2026 **un euro vale circa 21 pesos messicani** (21,3 secondo la BCE il 28 dicembre). Quindi 1.000 pesos sono circa 47 €.

## Quanto costa al giorno il Messico?

Spesa media al giorno a persona, in camera doppia, voli esclusi:

| Voce | Economico | Medio | Comfort |
|---|---|---|---|
| Dormire | 25 € | 60 € | 150 € |
| Mangiare | 15 € | 30 € | 60 € |
| Trasporti | 15 € | 25 € | 50 € |
| Attività e ingressi | 15 € | 30 € | 60 € |
| **Totale al giorno** | **70 €** | **145 €** | **320 €** |

Nei viaggi del sito tra Città del Messico, Oaxaca e la Baja California le fasce in pesos sono simili: **1.200-2.200 pesos al giorno** in versione economica, **2.500-4.500** in fascia media, **oltre 6.000-7.000** in fascia alta. La Baja California Sur e la Riviera Maya stanno in cima a queste forbici.

## Quanto costa una settimana, 10 giorni o due settimane in Messico?

Moltiplicando le spese al giorno, sempre a persona e senza il volo:

| Durata | Economico | Medio | Comfort |
|---|---|---|---|
| 7 giorni | circa 490 € | circa 1.015 € | circa 2.240 € |
| 10 giorni | circa 700 € | circa 1.450 € | circa 3.200 € |
| 14 giorni | circa 980 € | circa 2.030 € | circa 4.480 € |

A queste cifre va aggiunto il volo. Una media di due settimane in fascia media, volo compreso, sta quindi intorno ai **2.900-3.200 € a persona**.

## Quanto costa il volo per il Messico?

È la voce più grossa. Secondo i dati di KAYAK aggiornati a dicembre 2026, **Milano-Cancún** costa in media **981 €** andata e ritorno, con un prezzo tipico tra **849 e 1.168 €**: il mese più economico è settembre, i più cari agosto e dicembre. **Roma-Città del Messico** sta in media sui **1.125 €**, tra 999 e 1.281 €. Si vola con uno scalo in Europa o negli Stati Uniti; per gli Stati Uniti serve l'ESTA anche solo per il transito.

Nel biglietto è di solito già compreso il **DNR**, il diritto che il Messico chiede ai turisti stranieri: 983 pesos nel 2026, **1.158 pesos dal 2027**.

## Tasse e spese all'arrivo

- **Visitax del Quintana Roo:** chi dorme a Cancún, Tulum, Holbox, Cozumel o Bacalar paga la tassa turistica dello Stato, circa **285 pesos a persona** nel 2026. Si paga solo online sul portale ufficiale: chi passa da intermediari o dai chioschi in aeroporto può pagare anche il doppio. L'importo 2027 non è ancora pubblicato.
- **Dall'aeroporto di Cancún:** bus ADO fino al centro circa **140 pesos**, con biglietti al banco degli arrivi o su ado.com.mx.
- **Contanti:** per barche, cenote, colectivos e quote dei parchi servono pesos. A Holbox i bancomat sono pochissimi.

## Ingressi ai siti maya e ai musei

- **Chichén Itzá:** **697 pesos** per gli stranieri dal 27 marzo 2026, biglietto unico. Io ci sono stato quattro volte e ho pagato con carta alla cassa.
- **Tulum:** 165 pesos più 100 pesos di Parque del Jaguar, da cui si entra, per gli stranieri nel 2026.
- **Teotihuacán** e **Museo Nacional de Antropología** a Città del Messico: 210 pesos ciascuno.
- **Il giro lungo dello Yucatán:** nel viaggio [Yucatán completo](/viaggi/messico-yucatan-completo) gli ingressi, da Ek Balam a Calakmul, sommano circa **2.900 pesos a persona**, circa 3.600 con Chichén Itzá.

Dal 1° gennaio 2027 l'INAH ha annunciato nuove tariffe per musei e zone archeologiche: gli importi sito per sito non erano ancora pubblicati a fine dicembre 2026, ma gli aumenti annunciati sono di pochi pesos.

## Trasporti: bus, Tren Maya, traghetti e auto

- **Bus ADO:** comodi, con aria condizionata, i più usati tra Cancún, Playa del Carmen, Tulum, Valladolid e Mérida.
- **Tren Maya:** Mérida-Cancún Aeropuerto in classe Turista costa **977,50 pesos** per gli stranieri, circa tre ore e mezza.
- **Traghetti:** Chiquilá-Holbox circa **330 pesos** a tratta; Playa del Carmen-Cozumel circa 420 pesos con Ultramar o 415 con Xcaret Xailing.
- **Volo interno:** Città del Messico-La Paz indicativamente 1.500-3.500 pesos.
- **Auto a noleggio:** in Baja California circa **900-1.800 pesos al giorno** con l'assicurazione di responsabilità civile messicana, obbligatoria. Le piattaforme online spesso non la includono e le carte di credito non la coprono: al banco il conto sale.

## Escursioni: le voci che pesano

Le esperienze in mare sono la voce che fa saltare il budget, e sono anche le più belle.

- **Squalo balena:** a Holbox è una giornata intera in barca e costa parecchio, ma per me vale ogni peso: se dovessi consigliare una sola attività in Messico sarebbe questa. A La Paz, in Baja, l'uscita costa 1.500-2.500 pesos più 215 pesos di braccialetto.
- **Isla Contoy:** tour condiviso da circa 140-180 dollari a persona nel 2026, più 225 pesos di quota del parco. Quando l'ho fatta io costava sui 100-150 dollari.
- **Cenote:** da poche centinaia di pesos. A Caleta Tankah, vicino a Tulum, ho pagato 300 pesos in contanti, senza rimborso nemmeno dopo pochi minuti. La scelta è nella guida a [quali cenote scegliere](/consigli/quali-cenote-scegliere).
- **Balene in Baja:** panga per le balene grigie 1.500-2.000 pesos l'ora per tutta la barca; megattere a Los Cabos 1.400-2.200 pesos.

## Mangiare: dai tacos alle cene sulla spiaggia

Mangiare costa poco se si sta nei mercati, nelle taquerie e nelle cocinas económicas. A Città del Messico, secondo Numbeo a dicembre 2026, un pasto semplice costa circa **9-10 €**, una cena per due in un ristorante medio circa **43 €**, una birra circa 3 €. Nella zona hotelera di Cancún e a Tulum si paga molto di più. I miei indirizzi sono nelle guide su dove mangiare a [Cancún](/consigli/dove-mangiare-a-cancun), [Mérida](/consigli/dove-mangiare-a-merida), [Valladolid](/consigli/dove-mangiare-a-valladolid), [Tulum](/consigli/dove-mangiare-a-tulum) e [Città del Messico](/consigli/dove-mangiare-a-citta-del-messico). Al ristorante e nelle attività in mare la mancia è il **10-15%**.

## Come spendere meno in Messico

- Partire a **maggio-giugno** o **settembre-novembre**, quando voli e hotel costano meno; il calendario è nella guida su [quando andare in Messico](/consigli/quando-andare-in-messico).
- Dormire nell'entroterra, a Valladolid e Mérida, e andare al mare in giornata.
- Usare bus ADO e colectivos invece dei transfer privati.
- Prelevare ai bancomat delle banche, non ai cambi delle zone turistiche: con la carta, nei posti turistici, le commissioni arrivano anche al 10%.
- Pagare il Visitax solo sul sito ufficiale.

## Domande frequenti

**Quanto costa un viaggio in Messico di 2 settimane?**
Sul posto circa 980 € a persona in fascia economica e circa 2.000 € in fascia media, in camera doppia, più il volo, di solito 850-1.170 € dall'Italia a Cancún.

**Quanto si spende al giorno in Messico?**
Circa 70 € a persona in versione economica, 145 € in fascia media, da 320 € in fascia alta. Riviera Maya e Baja costano più dell'entroterra.

**Quanto costa il volo per Cancún dall'Italia?**
Da Milano in media 981 € andata e ritorno nel 2026, di solito tra 849 e 1.168 €. Settembre è il mese più economico, agosto e dicembre i più cari.

**Quanto costa il Visitax?**
Circa 285 pesos a persona nel 2026, da pagare solo online sul portale del Quintana Roo. Riguarda chi dorme nello Stato, da Cancún a Bacalar.

**Quanto costa l'ingresso a Chichén Itzá?**
697 pesos per gli stranieri dal 27 marzo 2026, con un biglietto unico. Dal 2027 l'INAH ha annunciato nuove tariffe.

**Il Messico è caro?**
L'entroterra no: Mérida, Valladolid e Oaxaca costano meno dell'Italia. Tulum, Playa del Carmen e Los Cabos hanno prezzi quasi europei, e le escursioni in mare sono care ovunque.

Per confrontare la spesa con il Costa Rica c'è la guida [Messico o Costa Rica](/consigli/messico-o-costa-rica); tutte le tappe sono nella pagina del [Messico](/destinazioni/messico).`,
    },
    en: {
      titolo: 'How much does a trip to Mexico cost? Budget, flights, fees',
      titoloSeo: 'How much does a trip to Mexico cost? 2027 budget',
      descrizione:
        'How much a trip to Mexico costs: flights from €850, €70 to €320+ a day per person, budgets for 7, 10 and 14 days, entry fees, Visitax, Tren Maya.',
      lead:
        'On the ground Mexico costs about €70 a day per person on a budget, €145 mid-range and from €320 at the top end, flights excluded. A return flight from Italy to Cancún usually costs €850-1,170.',
      corpo: `A two-week trip to Mexico, for one person sharing a double room, costs roughly **€70 a day** on a budget, **€145 a day** mid-range and **from €320 a day** at the top end, plus the long-haul flight. Inland Yucatán, Mérida, Valladolid and Oaxaca are cheap; Tulum, Playa del Carmen and Los Cabos have near-European prices. The figures come from the trips on this site and from prices checked in December 2026.

For reference: at the end of December 2026 **one euro buys about 21 Mexican pesos** (21.3 at the ECB rate of 28 December). So 1,000 pesos is about €47.

## How much does Mexico cost per day?

Average daily spend per person, sharing a double room, flights excluded:

| Item | Budget | Mid-range | Comfort |
|---|---|---|---|
| Accommodation | €25 | €60 | €150 |
| Food | €15 | €30 | €60 |
| Transport | €15 | €25 | €50 |
| Activities and tickets | €15 | €30 | €60 |
| **Total per day** | **€70** | **€145** | **€320** |

On this site's trips through Mexico City, Oaxaca and Baja California the peso ranges are similar: **1,200-2,200 pesos a day** on a budget, **2,500-4,500** mid-range, **over 6,000-7,000** at the top end. Baja California Sur and the Riviera Maya sit at the top of these ranges.

## How much does a week, 10 days or two weeks in Mexico cost?

Multiplying the daily figures, per person and without the flight:

| Length | Budget | Mid-range | Comfort |
|---|---|---|---|
| 7 days | about €490 | about €1,015 | about €2,240 |
| 10 days | about €700 | about €1,450 | about €3,200 |
| 14 days | about €980 | about €2,030 | about €4,480 |

Add the flight to these. Two mid-range weeks, flight included, come to around **€2,900-3,200 per person**.

## How much is a flight to Mexico?

It is the biggest single cost. According to KAYAK data updated in December 2026, **Milan-Cancún** averages **€981** return, with a typical fare between **€849 and €1,168**: September is the cheapest month, August and December the dearest. **Rome-Mexico City** averages **€1,125**, between €999 and €1,281. Flights have one stop in Europe or the United States; for the US you need an ESTA even just to transit.

The ticket usually already includes the **DNR**, the fee Mexico charges foreign tourists: 983 pesos in 2026, **1,158 pesos from 2027**.

## Taxes and costs on arrival

- **Quintana Roo Visitax:** if you stay in Cancún, Tulum, Holbox, Cozumel or Bacalar you pay the state tourist tax, about **285 pesos per person** in 2026. Pay it only online on the official portal: through middlemen or airport kiosks it can cost twice as much. The 2027 amount has not been published yet.
- **From Cancún airport:** ADO bus to downtown about **140 pesos**, tickets at the arrivals desk or on ado.com.mx.
- **Cash:** you need pesos for boats, cenotes, colectivos and park fees. Holbox has very few cash machines.

## Entry fees for Maya sites and museums

- **Chichén Itzá:** **697 pesos** for foreigners since 27 March 2026, one single ticket. I have been four times and paid by card at the ticket desk.
- **Tulum:** 165 pesos plus 100 pesos for the Parque del Jaguar, the way in, for foreigners in 2026.
- **Teotihuacán** and the **National Museum of Anthropology** in Mexico City: 210 pesos each.
- **The long Yucatán loop:** on the [complete Yucatán](/viaggi/messico-yucatan-completo) trip the tickets, from Ek Balam to Calakmul, add up to about **2,900 pesos per person**, about 3,600 with Chichén Itzá.

INAH has announced new fees for museums and archaeological sites from 1 January 2027: the per-site amounts were not yet published at the end of December 2026, but the announced rises are a few pesos.

## Transport: buses, Tren Maya, ferries and cars

- **ADO buses:** comfortable, air-conditioned, the main way between Cancún, Playa del Carmen, Tulum, Valladolid and Mérida.
- **Tren Maya:** Mérida-Cancún Airport in Turista class costs **977.50 pesos** for foreigners, about three and a half hours.
- **Ferries:** Chiquilá-Holbox about **330 pesos** each way; Playa del Carmen-Cozumel about 420 pesos with Ultramar or 415 with Xcaret Xailing.
- **Domestic flight:** Mexico City-La Paz roughly 1,500-3,500 pesos.
- **Car hire:** in Baja California about **900-1,800 pesos a day** including Mexican third-party liability insurance, which is mandatory. Online platforms often leave it out and credit cards do not cover it, so the bill at the desk goes up.

## Tours: the costs that add up

Sea trips are what blows the budget, and they are also the best part.

- **Whale shark:** at Holbox it is a full day on a boat and it is expensive, but for me worth every peso: if I had to recommend one activity in Mexico, this would be it. At La Paz, in Baja, the trip costs 1,500-2,500 pesos plus a 215-peso wristband.
- **Isla Contoy:** shared tours from about $140-180 per person in 2026, plus a 225-peso park fee. When I went it cost around $100-150.
- **Cenotes:** from a few hundred pesos. At Caleta Tankah, near Tulum, I paid 300 pesos in cash, with no refund even after a few minutes. See the guide to [which cenotes to choose](/consigli/quali-cenote-scegliere).
- **Whales in Baja:** a panga for grey whales 1,500-2,000 pesos an hour for the whole boat; humpbacks at Los Cabos 1,400-2,200 pesos.

## Food: from tacos to beach dinners

Eating is cheap if you stick to markets, taquerías and cocinas económicas. In Mexico City, according to Numbeo in December 2026, a simple meal costs about **€9-10**, dinner for two at a mid-range restaurant about **€43**, a beer about €3. In Cancún's hotel zone and in Tulum you pay much more. My addresses are in the guides to where to eat in [Cancún](/consigli/dove-mangiare-a-cancun), [Mérida](/consigli/dove-mangiare-a-merida), [Valladolid](/consigli/dove-mangiare-a-valladolid), [Tulum](/consigli/dove-mangiare-a-tulum) and [Mexico City](/consigli/dove-mangiare-a-citta-del-messico). Tip **10-15%** at restaurants and on sea trips.

## How to spend less in Mexico

- Travel in **May-June** or **September-November**, when flights and hotels are cheaper; the calendar is in the guide to the [best time to visit Mexico](/consigli/quando-andare-in-messico).
- Stay inland, in Valladolid and Mérida, and go to the beach for the day.
- Use ADO buses and colectivos instead of private transfers.
- Withdraw at bank ATMs, not at exchange booths in tourist areas: card payments in tourist spots can carry fees of up to 10%.
- Pay the Visitax only on the official website.

## Frequently asked questions

**How much does a 2-week trip to Mexico cost?**
On the ground about €980 per person on a budget and about €2,000 mid-range, sharing a double room, plus the flight, usually €850-1,170 from Italy to Cancún.

**How much money do I need per day in Mexico?**
About €70 per person on a budget, €145 mid-range, from €320 at the top end. The Riviera Maya and Baja cost more than inland areas.

**How much is a flight to Cancún from Europe?**
From Milan an average of €981 return in 2026, usually between €849 and €1,168. September is the cheapest month, August and December the dearest.

**How much is the Visitax?**
About 285 pesos per person in 2026, paid only online on the Quintana Roo portal. It applies if you stay in the state, from Cancún to Bacalar.

**How much does it cost to enter Chichén Itzá?**
697 pesos for foreigners since 27 March 2026, on a single ticket. INAH has announced new fees for 2027.

**Is Mexico expensive for tourists?**
Not inland: Mérida, Valladolid and Oaxaca cost less than southern Europe. Tulum, Playa del Carmen and Los Cabos have near-European prices, and sea trips are expensive everywhere.

To compare costs with Costa Rica, see [Mexico vs Costa Rica](/consigli/messico-o-costa-rica); every stop is on the [Mexico](/destinazioni/messico) page.`,
    },
    es: {
      titolo: 'Cuánto cuesta viajar a México: presupuesto, vuelos, entradas',
      titoloSeo: 'Cuánto cuesta viajar a México: presupuesto 2027',
      descrizione:
        'Cuánto cuesta viajar a México: vuelo desde 850 €, de 70 a más de 300 € al día por persona, presupuesto para 7, 10 y 14 días, entradas, Visitax y Tren Maya.',
      lead:
        'Sobre el terreno México cuesta unos 70 € al día por persona en plan económico, 145 € en gama media y desde 320 € en gama alta, sin vuelos. El vuelo de ida y vuelta de Italia a Cancún suele costar 850-1.170 €.',
      corpo: `Un viaje de dos semanas a México, por persona en habitación doble, cuesta aproximadamente **70 € al día** en plan económico, **145 € al día** en gama media y **desde 320 € al día** en gama alta, más el vuelo intercontinental. El interior de Yucatán, Mérida, Valladolid y Oaxaca son baratos; Tulum, Playa del Carmen y Los Cabos tienen precios casi europeos. Las cifras salen de los viajes de la web y de precios comprobados en diciembre de 2026.

Como referencia: a finales de diciembre de 2026 **un euro equivale a unos 21 pesos mexicanos** (21,3 según el BCE el 28 de diciembre). Así que 1.000 pesos son unos 47 €.

## ¿Cuánto cuesta México al día?

Gasto medio diario por persona, en habitación doble, sin vuelos:

| Partida | Económico | Medio | Confort |
|---|---|---|---|
| Alojamiento | 25 € | 60 € | 150 € |
| Comida | 15 € | 30 € | 60 € |
| Transporte | 15 € | 25 € | 50 € |
| Actividades y entradas | 15 € | 30 € | 60 € |
| **Total al día** | **70 €** | **145 €** | **320 €** |

En los viajes de la web por Ciudad de México, Oaxaca y Baja California las franjas en pesos son parecidas: **1.200-2.200 pesos al día** en plan económico, **2.500-4.500** en gama media, **más de 6.000-7.000** en gama alta. Baja California Sur y la Riviera Maya están en lo alto de estas horquillas.

## ¿Cuánto cuesta una semana, 10 días o dos semanas en México?

Multiplicando el gasto diario, por persona y sin el vuelo:

| Duración | Económico | Medio | Confort |
|---|---|---|---|
| 7 días | unos 490 € | unos 1.015 € | unos 2.240 € |
| 10 días | unos 700 € | unos 1.450 € | unos 3.200 € |
| 14 días | unos 980 € | unos 2.030 € | unos 4.480 € |

A esto hay que sumar el vuelo. Dos semanas en gama media, con vuelo, salen por unos **2.900-3.200 € por persona**.

## ¿Cuánto cuesta el vuelo a México?

Es el gasto más grande. Según los datos de KAYAK actualizados en diciembre de 2026, **Milán-Cancún** cuesta de media **981 €** ida y vuelta, con un precio habitual entre **849 y 1.168 €**: el mes más barato es septiembre, los más caros agosto y diciembre. **Roma-Ciudad de México** cuesta de media **1.125 €**, entre 999 y 1.281 €. Se vuela con una escala en Europa o en Estados Unidos; para Estados Unidos hace falta el ESTA aunque solo sea para el tránsito.

El billete suele incluir ya el **DNR**, el derecho que México cobra a los turistas extranjeros: 983 pesos en 2026, **1.158 pesos desde 2027**.

## Impuestos y gastos a la llegada

- **Visitax de Quintana Roo:** quien duerme en Cancún, Tulum, Holbox, Cozumel o Bacalar paga el impuesto turístico del estado, unos **285 pesos por persona** en 2026. Se paga solo en línea en el portal oficial: a través de intermediarios o de los quioscos del aeropuerto puede costar el doble. El importe de 2027 aún no se ha publicado.
- **Desde el aeropuerto de Cancún:** autobús ADO al centro unos **140 pesos**, con billetes en el mostrador de llegadas o en ado.com.mx.
- **Efectivo:** para barcos, cenotes, colectivos y cuotas de parques hacen falta pesos. En Holbox hay poquísimos cajeros.

## Entradas a los sitios mayas y museos

- **Chichén Itzá:** **697 pesos** para extranjeros desde el 27 de marzo de 2026, con billete único. Yo he estado cuatro veces y pagué con tarjeta en taquilla.
- **Tulum:** 165 pesos más 100 pesos del Parque del Jaguar, por donde se entra, para extranjeros en 2026.
- **Teotihuacán** y **Museo Nacional de Antropología** en Ciudad de México: 210 pesos cada uno.
- **La vuelta larga por Yucatán:** en el viaje [Yucatán completo](/viaggi/messico-yucatan-completo) las entradas, de Ek Balam a Calakmul, suman unos **2.900 pesos por persona**, unos 3.600 con Chichén Itzá.

El INAH ha anunciado nuevas tarifas para museos y zonas arqueológicas desde el 1 de enero de 2027: a finales de diciembre de 2026 aún no se habían publicado los importes de cada sitio, pero las subidas anunciadas son de pocos pesos.

## Transporte: autobuses, Tren Maya, ferris y coche

- **Autobuses ADO:** cómodos, con aire acondicionado, los más usados entre Cancún, Playa del Carmen, Tulum, Valladolid y Mérida.
- **Tren Maya:** Mérida-Cancún Aeropuerto en clase Turista cuesta **977,50 pesos** para extranjeros, unas tres horas y media.
- **Ferris:** Chiquilá-Holbox unos **330 pesos** por trayecto; Playa del Carmen-Cozumel unos 420 pesos con Ultramar o 415 con Xcaret Xailing.
- **Vuelo interno:** Ciudad de México-La Paz aproximadamente 1.500-3.500 pesos.
- **Coche de alquiler:** en Baja California unos **900-1.800 pesos al día** con el seguro mexicano de responsabilidad civil, obligatorio. Las plataformas en línea a menudo no lo incluyen y las tarjetas de crédito no lo cubren: en el mostrador la cuenta sube.

## Excursiones: lo que más pesa

Las salidas al mar son lo que dispara el presupuesto, y también lo mejor del viaje.

- **Tiburón ballena:** en Holbox es un día entero en barco y cuesta bastante, pero para mí vale cada peso: si tuviera que recomendar una sola actividad en México sería esta. En La Paz, en Baja, la salida cuesta 1.500-2.500 pesos más 215 pesos de pulsera.
- **Isla Contoy:** tour compartido desde unos 140-180 dólares por persona en 2026, más 225 pesos de cuota del parque. Cuando fui yo costaba unos 100-150 dólares.
- **Cenotes:** desde unos cientos de pesos. En Caleta Tankah, cerca de Tulum, pagué 300 pesos en efectivo, sin reembolso ni siquiera a los pocos minutos. La elección está en la guía de [qué cenotes elegir](/consigli/quali-cenote-scegliere).
- **Ballenas en Baja:** panga para la ballena gris 1.500-2.000 pesos la hora por barco; jorobadas en Los Cabos 1.400-2.200 pesos.

## Comer: de los tacos a las cenas en la playa

Comer es barato si te quedas en mercados, taquerías y cocinas económicas. En Ciudad de México, según Numbeo en diciembre de 2026, una comida sencilla cuesta unos **9-10 €**, una cena para dos en un restaurante medio unos **43 €**, una cerveza unos 3 €. En la zona hotelera de Cancún y en Tulum se paga mucho más. Mis direcciones están en las guías de dónde comer en [Cancún](/consigli/dove-mangiare-a-cancun), [Mérida](/consigli/dove-mangiare-a-merida), [Valladolid](/consigli/dove-mangiare-a-valladolid), [Tulum](/consigli/dove-mangiare-a-tulum) y [Ciudad de México](/consigli/dove-mangiare-a-citta-del-messico). En restaurantes y salidas al mar la propina es del **10-15%**.

## Cómo gastar menos en México

- Viajar en **mayo-junio** o **septiembre-noviembre**, cuando vuelos y hoteles cuestan menos; el calendario está en la guía de [cuándo viajar a México](/consigli/quando-andare-in-messico).
- Dormir en el interior, en Valladolid y Mérida, e ir a la playa en el día.
- Usar autobuses ADO y colectivos en lugar de traslados privados.
- Sacar dinero en cajeros de bancos, no en casas de cambio de zonas turísticas: con tarjeta, en los sitios turísticos, las comisiones llegan al 10%.
- Pagar el Visitax solo en la web oficial.

## Preguntas frecuentes

**¿Cuánto cuesta un viaje a México de 2 semanas?**
Sobre el terreno unos 980 € por persona en plan económico y unos 2.000 € en gama media, en habitación doble, más el vuelo, normalmente 850-1.170 € de Italia a Cancún.

**¿Cuánto dinero se gasta al día en México?**
Unos 70 € por persona en plan económico, 145 € en gama media, desde 320 € en gama alta. La Riviera Maya y Baja cuestan más que el interior.

**¿Cuánto cuesta el vuelo a Cancún desde Europa?**
Desde Milán una media de 981 € ida y vuelta en 2026, normalmente entre 849 y 1.168 €. Septiembre es el mes más barato, agosto y diciembre los más caros.

**¿Cuánto cuesta el Visitax?**
Unos 285 pesos por persona en 2026, a pagar solo en línea en el portal de Quintana Roo. Afecta a quien duerme en el estado, de Cancún a Bacalar.

**¿Cuánto cuesta la entrada a Chichén Itzá?**
697 pesos para extranjeros desde el 27 de marzo de 2026, con billete único. Para 2027 el INAH ha anunciado nuevas tarifas.

**¿Es caro viajar a México?**
El interior no: Mérida, Valladolid y Oaxaca cuestan menos que España. Tulum, Playa del Carmen y Los Cabos tienen precios casi europeos, y las excursiones en barco son caras en todas partes.

Para comparar el gasto con Costa Rica está la guía [México o Costa Rica](/consigli/messico-o-costa-rica); todas las etapas están en la página de [México](/destinazioni/messico).`,
    },
  },
}
