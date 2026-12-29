import type { Consiglio } from './tipi'

/*
 * Note di redazione (non visibili). Verifica: 29 dicembre 2026.
 *
 * Parole chiave: it «quanto costa un viaggio a Bali», «budget Bali», «quanto costa Bali due
 * settimane», «quanto costa l'Indonesia», «tassa turistica Bali»; en «how much does a trip to
 * Bali cost», «Bali trip cost», «Bali budget per day», «Bali tourist tax»; es «cuánto cuesta
 * viajar a Bali», «presupuesto viaje Bali», «tasa turística Bali».
 *
 * Dati del sito: spesa al giorno a persona in tre fasce da src/content/paesi-mesi/indonesia.ts
 * (45 / 85 / 190 €; Raja Ampat costa molto di più); i budget per 10, 14 e 21 giorni sono quelle
 * cifre moltiplicate per i giorni, voli esclusi. Prezzi tipici dalle pagine dei viaggi (non
 * pagati in prima persona da Rick): taxi ufficiale da Denpasar 150.000-200.000 IDR per
 * Kuta/Seminyak/Sanur e circa 350.000 per Ubud; driver privato 300.000-600.000 IDR a tratta,
 * Ubud-Sidemen A/R circa 350.000, Ubud-Amed A/R circa 500.000; jeep del Bromo 700.000-900.000
 * IDR a veicolo; treno Yogyakarta-Surabaya 75.000-285.000 IDR; guide del Rinjani 150-250 € a
 * persona, oranghi 25-40 € mezza giornata; Wale Adventure 62 € a persona per Tangkoko o Bunaken,
 * 42 € Tomohon, minimo due persone (listino del sito dell'operatore). Prima persona di Rick: sei
 * viaggi in Indonesia; a Ubud a Villa Jacques; tre notti su Nusa Penida; liveaboard a Komodo con
 * Kanha Loka; Tomohon e Tangkoko con Wale Adventure; a Kri al Paparisa Homestay, «prezzi sopra la
 * media degli altri homestay». Nessun prezzo pagato da Rick nei testi: nessuno inventato.
 *
 * Fonti dei fatti non personali:
 * - Cambio BCE 28/12/2026: 1 € = 19.696,93 IDR
 *   https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html
 * - Tassa turistica di Bali 150.000 IDR (lovebali.baliprov.go.id); e-VOA circa 500.000 IDR
 *   (evisa.imigrasi.go.id); All Indonesia Arrival Card gratuita; Parco di Komodo 250.000 IDR per
 *   gli stranieri dal 30/10/2024, immersioni 25.000 IDR per attività; tassa del distretto di Raja
 *   Ampat 1.000.000 IDR, quota del parco marino a parte; tassa d'ingresso a Nusa Penida dal
 *   1/9/2026, importo non confermato (tutto verificato nei viaggi indonesia-isola-per-isola,
 *   bali-nusa-komodo, bali-sulawesi-raja-ampat, ottobre-novembre 2026).
 * - Voli Italia-Denpasar: KAYAK aggiornato 29/12/2026, media 965 € A/R, da Milano 921 €, da Roma
 *   949 €; febbraio 653 €, agosto 1.273 €, dicembre 1.132 €; minimo trovato 553 € da Roma
 *   https://www.kayak.it/voli/Italia-IT0/Bali-Denpasar-DPS
 * - Numbeo Denpasar (aggiornato 26/12/2026): pasto economico 35.000 IDR, cena per due in
 *   ristorante medio 600.000 IDR, birra alla spina 32.500 IDR
 *   https://www.numbeo.com/cost-of-living/in/Denpasar
 * - Non dati perché non verificati: prezzi dei voli interni, delle barche veloci per le Gili e le
 *   Nusa, dei liveaboard di Komodo, importo della tassa di Nusa Penida e della quota del parco di
 *   Raja Ampat.
 */
export const consiglioCostoBali: Consiglio = {
  slug: 'quanto-costa-un-viaggio-a-bali',
  aggiornato: '2026-12-29',
  immagine: '/images/indonesia/gili-isolotto-barche-riccardo.jpg',
  imageAlt: {
    it: 'Un isolotto di sabbia bianca al largo di Lombok, con le barche a bilanciere ormeggiate e le colline sullo sfondo',
    en: 'A white-sand islet off Lombok, with outrigger boats moored and hills in the background',
    es: 'Un islote de arena blanca frente a Lombok, con las barcas de balancín amarradas y las colinas al fondo',
  },
  viaggi: ['bali-nusa-komodo', 'giava-bali-gili', 'bali-sulawesi-raja-ampat', 'indonesia-isola-per-isola'],
  testi: {
    it: {
      titolo: 'Quanto costa un viaggio a Bali: budget, tasse, driver, Gili e Komodo',
      titoloSeo: 'Quanto costa un viaggio a Bali: budget 2027',
      descrizione:
        'Quanto costa un viaggio a Bali: volo da circa 650 €, da 45 a 190 € al giorno a persona, budget per 10, 14 e 21 giorni, tasse, driver, Gili, Komodo.',
      lead:
        "Sul posto Bali costa circa 45 € al giorno a persona in versione economica, 85 € in fascia media e da 190 € in fascia alta, voli esclusi. Il volo dall'Italia a Denpasar, con uno o due scali, costa in media circa 965 € andata e ritorno: è la voce più pesante del viaggio.",
      corpo: `Un viaggio a Bali di due settimane, per una persona in camera doppia, costa indicativamente **45 € al giorno** in fascia economica, **85 € al giorno** in fascia media e **da 190 € al giorno** in fascia alta, più il volo, che costa quasi quanto il resto. Dormire e mangiare costano poco, se si sta lontano dai locali per turisti; a far salire il conto sono le ville con piscina, i driver a giornata, le barche per le isole e, se si va lontano, Komodo e Raja Ampat. Le cifre vengono dai dati del sito e dai prezzi controllati a dicembre 2026; in Indonesia sono stato sei volte, e nei testi in prima persona racconto dove ho dormito e con chi ho viaggiato.

Il cambio, per orientarsi: a fine dicembre 2026 **un euro vale circa 19.700 rupie indonesiane** (19.697 secondo la BCE il 28 dicembre). Il conto veloce: **100.000 rupie sono circa 5 €**.

## Quanto costa Bali al giorno?

Spesa media al giorno a persona, in camera doppia, voli esclusi:

| Voce | Economico | Medio | Comfort |
|---|---|---|---|
| Dormire | 15 € | 30 € | 80 € |
| Mangiare | 10 € | 20 € | 40 € |
| Trasporti | 10 € | 15 € | 30 € |
| Attività e ingressi | 10 € | 20 € | 40 € |
| **Totale al giorno** | **45 €** | **85 €** | **190 €** |

Sumatra, Giava e Flores costano anche meno di Bali; Raja Ampat costa molto di più, tra voli interni, barche, tasse e homestay.

## Quanto costano 10 giorni, due settimane o tre settimane a Bali?

Moltiplicando le spese al giorno, a persona e senza il volo:

| Durata | Economico | Medio | Comfort |
|---|---|---|---|
| 10 giorni | circa 450 € | circa 850 € | circa 1.900 € |
| 14 giorni | circa 630 € | circa 1.190 € | circa 2.660 € |
| 21 giorni | circa 945 € | circa 1.785 € | circa 3.990 € |

Due settimane in fascia media, volo compreso, stanno intorno ai **2.150 € a persona**. Con un volo così lungo conviene restare almeno due settimane.

## Quanto costa il volo per Bali?

È la spesa più grande. Secondo KAYAK, a dicembre 2026 il volo andata e ritorno dall'Italia a **Denpasar** costava in media **965 €**, da Milano 921 €, da Roma 949 €, sempre con uno o due scali; le compagnie più scelte sono Etihad, Qatar, Turkish ed Emirates. **Febbraio** è il mese più economico (circa 653 €), **agosto** il più caro (circa 1.273 €), seguito da **dicembre** (circa 1.132 €). Da Roma si sono trovati voli intorno ai 550 €.

## Visto e tasse d'ingresso

Prima di partire vanno messi in conto:

- **Visto e-VOA:** circa 500.000 rupie (25 €), da chiedere online sul sito ufficiale dell'immigrazione almeno una settimana prima.
- **All Indonesia Arrival Card:** gratuita, da compilare nelle 72 ore prima dell'ingresso. Diffidare dei siti che chiedono soldi.
- **Tassa turistica di Bali:** 150.000 rupie a persona (circa 7,60 €), online sul sito ufficiale Love Bali.
- **Nusa Penida e Lembongan:** dal 1° settembre 2026 c'è una tassa d'ingresso all'isola, separata da quella di Bali, più un biglietto per i siti principali.
- **Parco di Komodo:** 250.000 rupie a persona per gli stranieri (circa 13 €), trekking e snorkeling compresi; le immersioni si pagano 25.000 rupie per attività.
- **Raja Ampat:** tassa del distretto di 1.000.000 di rupie a persona (circa 51 €), più la quota del parco marino.

## Dall'aeroporto e muoversi sull'isola

All'aeroporto di **Denpasar** i taxi ufficiali si pagano al banco degli arrivi, a prezzo fisso per zona: circa **150.000-200.000 rupie** per Kuta, Seminyak o Sanur, circa **350.000** per Ubud, a un'ora e mezza o più. Grab e Gojek costano meno.

Per girare Bali la scelta più comune è il **driver a giornata**: di massima 300.000-600.000 rupie a tratta (15-30 €). Da Ubud a Sidemen e ritorno circa 350.000 rupie, a Amed e ritorno circa 500.000. Lo scooter costa pochi euro al giorno, ma solo per chi guida con sicurezza nel traffico. Chi vuole una guida che parla italiano a Ubud può scrivere a Pande Wirta, che consiglio.

Fuori da Bali: la **jeep del Bromo** costa 700.000-900.000 rupie a veicolo, da dividere in quattro o sei; il **treno** da Yogyakarta a Surabaya 75.000-285.000 rupie secondo la classe.

## Dormire: dalle guesthouse alle ville

Bali ha tutte le fasce, dalla guesthouse di famiglia alla villa con piscina privata. Io a Ubud ho dormito a **Villa Jacques**, ed era bellissima: le ville si prenotano sui portali di affitto. A Komodo ho dormito in barca, con un liveaboard di **Kanha Loka**, per essere a Padar all'alba; a Raja Ampat, a Kri, al Paparisa Homestay, con prezzi sopra la media degli altri homestay ma delfini e dugonghi che nuotano spesso davanti alla spiaggia. Su Nusa Penida ho fatto tre notti per evitare le code delle gite in giornata.

## Mangiare: warung e ristoranti

Mangiare costa pochissimo nei **warung**, i locali di famiglia. Secondo Numbeo, a Denpasar un pasto in un locale semplice costa circa **35.000 rupie** (meno di 2 €), una cena per due in un ristorante medio circa **600.000 rupie** (circa 30 €), una birra alla spina circa 32.500 rupie. Nei locali turistici del sud, tra Canggu, Seminyak e Uluwatu, si paga molto di più.

## Escursioni: i prezzi veri

- **Trekking al Rinjani** a Lombok, con guida e operatore autorizzato obbligatori: circa 150-250 € a persona secondo la durata. Nel 2027 è chiuso dal 1° gennaio al 31 marzo.
- **Oranghi a Bukit Lawang**, Sumatra: circa 25-40 € per mezza giornata con guida.
- **Nord di Sulawesi con Wale Adventure:** gite di un giorno a Tangkoko o Bunaken 62 € a persona, Tomohon 42 €, minimo due persone. Io Tomohon e Tangkoko li ho fatti con loro.
- **Komodo in barca:** il prezzo cambia molto con la barca e le notti a bordo, dai materassi sul ponte ai phinisi con cabina.

## Come spendere meno a Bali

- Partire a **febbraio**, a **maggio** o a **novembre**, con voli più economici: il calendario è nella guida su [quando andare a Bali](/consigli/quando-andare-a-bali).
- Dormire in guesthouse e homestay di famiglia invece che nelle ville.
- Dividere il driver e la villa in tre o quattro.
- Mangiare nei warung.
- Scegliere poche isole e restarci di più: barche e voli interni pesano.

## Domande frequenti

**Quanto costano due settimane a Bali?**
Sul posto circa 630 € a persona in fascia economica e circa 1.190 € in fascia media, in camera doppia, più il volo, in media circa 965 € dall'Italia: in tutto intorno ai 2.150 € in fascia media.

**Quanto si spende al giorno a Bali?**
Circa 45 € a persona in versione economica, 85 € in fascia media, da 190 € in fascia alta. Ville, driver e barche sono le voci che pesano di più.

**Quanto costa la tassa turistica di Bali?**
150.000 rupie a persona, circa 7,60 €, da pagare online sul sito ufficiale Love Bali. A parte ci sono il visto e-VOA, circa 500.000 rupie, e le tasse di Nusa Penida, Komodo e Raja Ampat.

**Quanto costa il volo per Bali dall'Italia?**
In media circa 965 € andata e ritorno, con uno o due scali. Febbraio è il mese più economico, agosto e dicembre i più cari.

**Quanto costa un driver a Bali?**
Di massima 300.000-600.000 rupie a tratta, cioè 15-30 €. Una giornata da Ubud a Sidemen e ritorno costa circa 350.000 rupie.

**Bali è cara?**
No, se si mangia nei warung e si dorme in guesthouse. Diventano cari i beach club, le ville di lusso, i voli interni e le isole lontane come Raja Ampat.

Per confrontare la spesa con la Thailandia c'è la guida [Bali o Thailandia](/consigli/bali-o-thailandia); i giri completi sono nei viaggi [Bali, Nusa Penida e Komodo](/viaggi/bali-nusa-komodo) e [Giava, Bali e Gili](/viaggi/giava-bali-gili), e tutte le isole nella pagina dell'[Indonesia](/destinazioni/indonesia).`,
    },
    en: {
      titolo: 'How much does a trip to Bali cost? Budget, taxes, drivers, Gilis, Komodo',
      titoloSeo: 'How much does a trip to Bali cost? 2027 budget',
      descrizione:
        'How much a trip to Bali costs: flights from about €650, €45 to €190 a day per person, budgets for 10, 14 and 21 days, taxes, drivers, Gilis and Komodo.',
      lead:
        'On the ground Bali costs about €45 a day per person on a budget, €85 mid-range and from €190 at the top end, flights excluded. A return flight from Italy to Denpasar, with one or two stops, averages about €965: it is the biggest item of the trip.',
      corpo: `A two-week trip to Bali, for one person sharing a double room, costs roughly **€45 a day** on a budget, **€85 a day** mid-range and **from €190 a day** at the top end, plus the flight, which costs almost as much as everything else. Sleeping and eating are cheap, away from the tourist places; what pushes the bill up is villas with pools, day drivers, boats to the islands and, if you go further, Komodo and Raja Ampat. The figures come from this site's data and prices checked in December 2026; I have been to Indonesia six times, and in the first-person parts I say where I stayed and who I travelled with.

For reference: at the end of December 2026 **one euro buys about 19,700 Indonesian rupiah** (19,697 at the ECB rate of 28 December). Quick maths: **100,000 rupiah is about €5**.

## How much does Bali cost per day?

Average daily spend per person, sharing a double room, flights excluded:

| Item | Budget | Mid-range | Comfort |
|---|---|---|---|
| Accommodation | €15 | €30 | €80 |
| Food | €10 | €20 | €40 |
| Transport | €10 | €15 | €30 |
| Activities and tickets | €10 | €20 | €40 |
| **Total per day** | **€45** | **€85** | **€190** |

Sumatra, Java and Flores are even cheaper than Bali; Raja Ampat costs far more, between domestic flights, boats, taxes and homestays.

## How much do 10 days, two weeks or three weeks in Bali cost?

Multiplying the daily figures, per person and without the flight:

| Length | Budget | Mid-range | Comfort |
|---|---|---|---|
| 10 days | about €450 | about €850 | about €1,900 |
| 14 days | about €630 | about €1,190 | about €2,660 |
| 21 days | about €945 | about €1,785 | about €3,990 |

Two mid-range weeks, flight included, come to around **€2,150 per person**. With a flight this long, it is worth staying at least two weeks.

## How much is the flight to Bali?

It is the biggest expense. According to KAYAK, in December 2026 a return flight from Italy to **Denpasar** averaged **€965**, €921 from Milan and €949 from Rome, always with one or two stops; the most popular airlines are Etihad, Qatar, Turkish and Emirates. **February** is the cheapest month (about €653), **August** the dearest (about €1,273), followed by **December** (about €1,132). From Rome fares of around €550 turned up.

## Visa and entry taxes

Before you go, budget for:

- **e-VOA visa:** about 500,000 rupiah (€25), applied for online on the official immigration site at least a week ahead.
- **All Indonesia Arrival Card:** free, filled in within 72 hours before entry. Beware of sites that charge for it.
- **Bali tourist levy:** 150,000 rupiah per person (about €7.60), online on the official Love Bali site.
- **Nusa Penida and Lembongan:** since 1 September 2026 there is an island entry tax, separate from Bali's, plus a ticket for the main sites.
- **Komodo National Park:** 250,000 rupiah per person for foreigners (about €13), trekking and snorkelling included; diving costs 25,000 rupiah per activity.
- **Raja Ampat:** a district tax of 1,000,000 rupiah per person (about €51), plus the marine park fee.

## From the airport and getting around the island

At **Denpasar** airport the official taxis are paid at the arrivals desk, at a fixed price by zone: about **150,000-200,000 rupiah** to Kuta, Seminyak or Sanur, about **350,000** to Ubud, an hour and a half or more away. Grab and Gojek are cheaper.

The most common way to get around Bali is a **day driver**: roughly 300,000-600,000 rupiah per leg (€15-30). From Ubud to Sidemen and back about 350,000 rupiah, to Amed and back about 500,000. A scooter costs a few euros a day, but only if you ride confidently in traffic. If you want an Italian-speaking guide in Ubud, I recommend Pande Wirta.

Beyond Bali: the **Bromo jeep** costs 700,000-900,000 rupiah per vehicle, shared by four to six; the **train** from Yogyakarta to Surabaya 75,000-285,000 rupiah depending on class.

## Accommodation: from guesthouses to villas

Bali has every price range, from family guesthouses to villas with a private pool. In Ubud I stayed at **Villa Jacques**, and it was beautiful: villas are booked on rental platforms. In Komodo I slept on a boat, a **Kanha Loka** liveaboard, to be on Padar at sunrise; in Raja Ampat, on Kri, at Paparisa Homestay, pricier than most homestays but with dolphins and dugongs often swimming off the beach. On Nusa Penida I spent three nights to avoid the day-trip queues.

## Food: warungs and restaurants

Eating is very cheap in **warungs**, the family-run places. According to Numbeo, in Denpasar a meal at a simple place costs about **35,000 rupiah** (under €2), dinner for two at a mid-range restaurant about **600,000 rupiah** (about €30), a draught beer about 32,500 rupiah. In the tourist places of the south, around Canggu, Seminyak and Uluwatu, you pay much more.

## Excursions: real prices

- **Rinjani trek** on Lombok, with a compulsory guide and licensed operator: about €150-250 per person depending on length. In 2027 it is closed from 1 January to 31 March.
- **Orangutans at Bukit Lawang**, Sumatra: about €25-40 for half a day with a guide.
- **North Sulawesi with Wale Adventure:** day trips to Tangkoko or Bunaken €62 per person, Tomohon €42, minimum two people. I did Tomohon and Tangkoko with them.
- **Komodo by boat:** the price varies widely with the boat and nights on board, from mattresses on deck to phinisi with cabins.

## How to spend less in Bali

- Go in **February**, **May** or **November**, with cheaper flights: the calendar is in the guide to [the best time to visit Bali](/consigli/quando-andare-a-bali).
- Stay in family guesthouses and homestays rather than villas.
- Share the driver and the villa among three or four.
- Eat in warungs.
- Pick fewer islands and stay longer: boats and domestic flights add up.

## Frequently asked questions

**How much do two weeks in Bali cost?**
On the ground about €630 per person on a budget and about €1,190 mid-range, sharing a double room, plus the flight, on average about €965 from Italy: around €2,150 in total mid-range.

**How much do you spend per day in Bali?**
About €45 per person on a budget, €85 mid-range, from €190 at the top end. Villas, drivers and boats are the biggest items.

**How much is the Bali tourist tax?**
150,000 rupiah per person, about €7.60, paid online on the official Love Bali site. On top come the e-VOA visa, about 500,000 rupiah, and the Nusa Penida, Komodo and Raja Ampat fees.

**How much is a flight to Bali from Italy?**
On average about €965 return, with one or two stops. February is the cheapest month, August and December the dearest.

**How much does a driver cost in Bali?**
Roughly 300,000-600,000 rupiah per leg, €15-30. A day from Ubud to Sidemen and back costs about 350,000 rupiah.

**Is Bali expensive?**
No, if you eat in warungs and stay in guesthouses. Beach clubs, luxury villas, domestic flights and remote islands like Raja Ampat are what get expensive.

To compare costs with Thailand, see [Bali or Thailand](/consigli/bali-o-thailandia); the full routes are in the [Bali, Nusa Penida and Komodo](/viaggi/bali-nusa-komodo) and [Java, Bali and the Gilis](/viaggi/giava-bali-gili) trips, and every island is on the [Indonesia](/destinazioni/indonesia) page.`,
    },
    es: {
      titolo: 'Cuánto cuesta viajar a Bali: presupuesto, tasas, chófer, Gili y Komodo',
      titoloSeo: 'Cuánto cuesta viajar a Bali: presupuesto 2027',
      descrizione:
        'Cuánto cuesta un viaje a Bali: vuelo desde unos 650 €, de 45 a 190 € al día por persona, presupuesto para 10, 14 y 21 días, tasas, chófer, Gili y Komodo.',
      lead:
        'Sobre el terreno Bali cuesta unos 45 € al día por persona en versión económica, 85 € en gama media y desde 190 € en gama alta, sin vuelos. El vuelo de ida y vuelta desde Italia a Denpasar, con una o dos escalas, cuesta de media unos 965 €: es la partida más pesada del viaje.',
      corpo: `Un viaje de dos semanas a Bali, para una persona en habitación doble, cuesta más o menos **45 € al día** en gama económica, **85 € al día** en gama media y **desde 190 € al día** en gama alta, más el vuelo, que cuesta casi tanto como todo lo demás. Dormir y comer cuesta poco, lejos de los locales para turistas; lo que sube la cuenta son las villas con piscina, los chóferes por días, los barcos a las islas y, si se va lejos, Komodo y Raja Ampat. Las cifras salen de los datos de este sitio y de precios comprobados en diciembre de 2026; he estado en Indonesia seis veces, y en las partes en primera persona cuento dónde dormí y con quién viajé.

El cambio, para orientarse: a finales de diciembre de 2026 **un euro vale unas 19.700 rupias indonesias** (19.697 según el BCE el 28 de diciembre). La cuenta rápida: **100.000 rupias son unos 5 €**.

## ¿Cuánto cuesta Bali al día?

Gasto medio al día por persona, en habitación doble, sin vuelos:

| Partida | Económico | Medio | Confort |
|---|---|---|---|
| Alojamiento | 15 € | 30 € | 80 € |
| Comida | 10 € | 20 € | 40 € |
| Transporte | 10 € | 15 € | 30 € |
| Actividades y entradas | 10 € | 20 € | 40 € |
| **Total al día** | **45 €** | **85 €** | **190 €** |

Sumatra, Java y Flores cuestan aún menos que Bali; Raja Ampat cuesta mucho más, entre vuelos internos, barcos, tasas y homestays.

## ¿Cuánto cuestan 10 días, dos semanas o tres semanas en Bali?

Multiplicando el gasto diario, por persona y sin el vuelo:

| Duración | Económico | Medio | Confort |
|---|---|---|---|
| 10 días | unos 450 € | unos 850 € | unos 1.900 € |
| 14 días | unos 630 € | unos 1.190 € | unos 2.660 € |
| 21 días | unos 945 € | unos 1.785 € | unos 3.990 € |

Dos semanas en gama media, con el vuelo, rondan los **2.150 € por persona**. Con un vuelo tan largo conviene quedarse al menos dos semanas.

## ¿Cuánto cuesta el vuelo a Bali?

Es el gasto mayor. Según KAYAK, en diciembre de 2026 el vuelo de ida y vuelta desde Italia a **Denpasar** costaba de media **965 €**, 921 € desde Milán y 949 € desde Roma, siempre con una o dos escalas; las compañías más elegidas son Etihad, Qatar, Turkish y Emirates. **Febrero** es el mes más barato (unos 653 €), **agosto** el más caro (unos 1.273 €), seguido de **diciembre** (unos 1.132 €). Desde Roma aparecieron vuelos de unos 550 €.

## Visado y tasas de entrada

Antes de salir hay que contar con:

- **Visado e-VOA:** unas 500.000 rupias (25 €), que se piden en línea en la web oficial de inmigración al menos una semana antes.
- **All Indonesia Arrival Card:** gratuita, se rellena en las 72 horas previas a la entrada. Cuidado con las webs que cobran por ella.
- **Tasa turística de Bali:** 150.000 rupias por persona (unos 7,60 €), en línea en la web oficial Love Bali.
- **Nusa Penida y Lembongan:** desde el 1 de septiembre de 2026 hay una tasa de entrada a la isla, aparte de la de Bali, más una entrada para los sitios principales.
- **Parque de Komodo:** 250.000 rupias por persona para extranjeros (unos 13 €), trekking y esnórquel incluidos; las inmersiones cuestan 25.000 rupias por actividad.
- **Raja Ampat:** tasa del distrito de 1.000.000 de rupias por persona (unos 51 €), más la cuota del parque marino.

## Desde el aeropuerto y moverse por la isla

En el aeropuerto de **Denpasar** los taxis oficiales se pagan en el mostrador de llegadas, a precio fijo por zona: unas **150.000-200.000 rupias** a Kuta, Seminyak o Sanur, unas **350.000** a Ubud, a hora y media o más. Grab y Gojek cuestan menos.

Para recorrer Bali lo más habitual es el **chófer por días**: más o menos 300.000-600.000 rupias por trayecto (15-30 €). De Ubud a Sidemen ida y vuelta unas 350.000 rupias, a Amed ida y vuelta unas 500.000. El scooter cuesta pocos euros al día, pero solo para quien conduce con seguridad en el tráfico. Si buscas un guía que hable italiano en Ubud, te recomiendo a Pande Wirta.

Fuera de Bali: el **jeep del Bromo** cuesta 700.000-900.000 rupias por vehículo, a repartir entre cuatro o seis; el **tren** de Yogyakarta a Surabaya 75.000-285.000 rupias según la clase.

## Dormir: de las guesthouses a las villas

Bali tiene todas las gamas, de la guesthouse familiar a la villa con piscina privada. En Ubud dormí en **Villa Jacques**, y era preciosa: las villas se reservan en los portales de alquiler. En Komodo dormí en un barco, un liveaboard de **Kanha Loka**, para estar en Padar al amanecer; en Raja Ampat, en Kri, en el Paparisa Homestay, más caro que la media de los homestays pero con delfines y dugongos que nadan a menudo frente a la playa. En Nusa Penida pasé tres noches para evitar las colas de las excursiones de un día.

## Comer: warungs y restaurantes

Comer cuesta poquísimo en los **warungs**, los locales familiares. Según Numbeo, en Denpasar una comida en un local sencillo cuesta unas **35.000 rupias** (menos de 2 €), una cena para dos en un restaurante medio unas **600.000 rupias** (unos 30 €), una cerveza de barril unas 32.500 rupias. En los locales turísticos del sur, entre Canggu, Seminyak y Uluwatu, se paga mucho más.

## Excursiones: los precios reales

- **Trekking al Rinjani** en Lombok, con guía y operador autorizado obligatorios: unos 150-250 € por persona según la duración. En 2027 está cerrado del 1 de enero al 31 de marzo.
- **Orangutanes en Bukit Lawang**, Sumatra: unos 25-40 € por media jornada con guía.
- **Norte de Célebes con Wale Adventure:** excursiones de un día a Tangkoko o Bunaken 62 € por persona, Tomohon 42 €, mínimo dos personas. Yo hice Tomohon y Tangkoko con ellos.
- **Komodo en barco:** el precio cambia mucho según el barco y las noches a bordo, de los colchones en cubierta a los phinisi con camarote.

## Cómo gastar menos en Bali

- Viajar en **febrero**, **mayo** o **noviembre**, con vuelos más baratos: el calendario está en la guía de [cuándo viajar a Bali](/consigli/quando-andare-a-bali).
- Dormir en guesthouses y homestays familiares en vez de villas.
- Repartir el chófer y la villa entre tres o cuatro.
- Comer en los warungs.
- Elegir pocas islas y quedarse más: barcos y vuelos internos suman.

## Preguntas frecuentes

**¿Cuánto cuestan dos semanas en Bali?**
Sobre el terreno unos 630 € por persona en gama económica y unos 1.190 € en gama media, en habitación doble, más el vuelo, de media unos 965 € desde Italia: en total unos 2.150 € en gama media.

**¿Cuánto se gasta al día en Bali?**
Unos 45 € por persona en versión económica, 85 € en gama media, desde 190 € en gama alta. Villas, chóferes y barcos son las partidas que más pesan.

**¿Cuánto cuesta la tasa turística de Bali?**
150.000 rupias por persona, unos 7,60 €, que se pagan en línea en la web oficial Love Bali. Aparte van el visado e-VOA, unas 500.000 rupias, y las tasas de Nusa Penida, Komodo y Raja Ampat.

**¿Cuánto cuesta el vuelo a Bali desde Italia?**
De media unos 965 € ida y vuelta, con una o dos escalas. Febrero es el mes más barato, agosto y diciembre los más caros.

**¿Cuánto cuesta un chófer en Bali?**
Más o menos 300.000-600.000 rupias por trayecto, es decir 15-30 €. Un día de Ubud a Sidemen ida y vuelta cuesta unas 350.000 rupias.

**¿Bali es cara?**
No, si se come en los warungs y se duerme en guesthouses. Se encarecen los beach clubs, las villas de lujo, los vuelos internos y las islas lejanas como Raja Ampat.

Para comparar el gasto con Tailandia está la guía [Bali o Tailandia](/consigli/bali-o-thailandia); las rutas completas están en los viajes [Bali, Nusa Penida y Komodo](/viaggi/bali-nusa-komodo) y [Java, Bali y Gili](/viaggi/giava-bali-gili), y todas las islas en la página de [Indonesia](/destinazioni/indonesia).`,
    },
  },
}
