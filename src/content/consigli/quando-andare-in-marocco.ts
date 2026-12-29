import type { Consiglio } from './tipi'

/*
 * Note di redazione (non visibili). Verifica: 29 dicembre 2026.
 *
 * Parole chiave: it «quando andare in Marocco», «periodo migliore per andare in Marocco», «Marocco
 * mese per mese», «quando andare nel deserto del Marocco»; en «best time to visit Morocco», «when to
 * visit Morocco», «Morocco weather by month»; es «cuándo viajar a Marruecos», «mejor época para
 * viajar a Marruecos», «Marruecos en Ramadán».
 *
 * Dati del sito: src/content/paesi-mesi/marocco.ts (voti, temperature e pioggia di Marrakech);
 * viaggi marocco-itinerario (Rick: 3-11 maggio 2024, con amici e la guida Mustafa: «clima ancora
 * gestibile prima del gran caldo», deserto fresco di notte anche in primavera, notte a Erg Chebbi,
 * vento a Essaouira) e marocco-citta-imperiali (primavera e autunno; d'estate Fès e Meknès molto
 * calde; regole durante il Ramadan; viaggio fatto da Rick, senza date).
 *
 * Fonti dei fatti non personali:
 * - Ramadan 2027 previsto dall'8 febbraio circa, Aïd al-Fitr il 10 marzo circa, Aïd al-Adha il
 *   17 maggio circa; date confermate dal Ministero degli Habous dopo l'avvistamento della luna:
 *   https://www.timeanddate.com/holidays/morocco/ramadan-begins ; calendarific.com 2027/MA.
 * - Marrakech-Menara, massima media di luglio 37,7 °C (normali 1991-2020); Merzouga, massima
 *   media di luglio circa 43 °C (weather-and-climate.com, fonte secondaria).
 * - Neve sull'Alto Atlante da novembre ad aprile; Toubkal meglio maggio-giugno e
 *   settembre-ottobre, d'inverno ramponi, piccozza e guida: explore.co.uk, muchbetteradventures.com.
 * - Vento (alizé) a Essaouira da aprile a settembre, più forte a luglio-agosto: Windfinder
 *   https://www.windfinder.com/windstatistics/essaouira
 * - Festival Gnaoua di Essaouira 2027: 24-26 giugno (comunicato degli organizzatori
 *   https://www.festival-gnaoua.net/wp-content/uploads/2026/07/CP-CLOTURE-VUK.pdf ).
 * - Festa delle rose di Kelaat M'Gouna: 7-10 maggio 2026 (maroc-diplomatique.net); date 2027 non
 *   annunciate.
 * - 19,8 milioni di arrivi turistici nel 2025, record (Ministero del Turismo, via Morocco World
 *   News 5/1/2026).
 * - Voli Italia-Marrakech: KAYAK aggiornato 26/12/2026, agosto il mese più caro (306 € mediana),
 *   dicembre 271 €, novembre il più economico (118 €) https://www.kayak.it/voli/Italia-IT0/Marrakesh-Menara-RAK
 */
export const consiglioQuandoMarocco: Consiglio = {
  slug: 'quando-andare-in-marocco',
  aggiornato: '2026-12-29',
  immagine: '/images/marocco/merzouga-dune-sera-riccardo.jpg',
  imageAlt: {
    it: 'Un uomo con la tunica blu cammina sulla cresta di una duna a Merzouga, nella luce della sera',
    en: 'A man in a blue robe walking along the crest of a dune at Merzouga, in the evening light',
    es: 'Un hombre con túnica azul camina por la cresta de una duna en Merzouga, con la luz de la tarde',
  },
  viaggi: ['marocco-itinerario', 'marocco-citta-imperiali'],
  testi: {
    it: {
      titolo: 'Quando andare in Marocco: mesi migliori, deserto, Ramadan e caldo',
      titoloSeo: 'Quando andare in Marocco: il periodo migliore',
      descrizione:
        'Quando andare in Marocco: primavera e autunno per città e deserto, estate sulla costa, Ramadan 2027 da inizio febbraio. Mese per mese, caldo e prezzi.',
      lead:
        "Il periodo migliore per andare in Marocco è la primavera, da marzo a maggio, e l'autunno, da settembre a novembre: caldo sopportabile a Marrakech e nel deserto. D'estate l'interno supera spesso i 37 °C, e conviene stare sulla costa atlantica.",
      corpo: `Per il giro classico, Marrakech, l'Atlante e il deserto di Merzouga, i mesi migliori sono **marzo, aprile, maggio e ottobre**, con massime tra 24 e 29 °C a Marrakech. **Luglio e agosto** sono i mesi da evitare all'interno: a Marrakech la massima media di luglio è intorno ai 38 °C, nel deserto oltre i 40. **L'inverno** è mite di giorno ma freddo di notte, con la neve sull'Atlante. Io sono stato in Marocco dal 3 all'11 maggio, da Marrakech al Sahara: il clima era ancora gestibile prima del gran caldo, e il deserto di notte era fresco anche in primavera.

## Qual è il periodo migliore per andare in Marocco?

Dipende dal giro:

- **Marrakech, Fès e le città imperiali:** primavera (marzo-maggio) e autunno (settembre-novembre). D'estate Fès e Meknès sono molto calde.
- **Deserto del Sahara (Merzouga, Zagora):** da ottobre ad aprile, con notti fredde in inverno.
- **Costa atlantica (Essaouira, Agadir, Taghazout):** tutto l'anno; d'estate è la parte più fresca del Paese, ma molto ventosa.
- **Trekking sull'Alto Atlante e il Toubkal:** maggio-giugno e settembre-ottobre. Da novembre ad aprile c'è la neve.

Per un primo viaggio che unisce città e deserto, **aprile, maggio e ottobre** sono i mesi più sicuri.

## Il Marocco mese per mese

Temperature medie di Marrakech: nel deserto le giornate sono più calde e le notti più fredde, sulla costa atlantica le estati sono più fresche.

| Mese | Max/min | Pioggia | Giudizio | Da sapere |
|---|---|---|---|---|
| Gennaio | 19/6 °C | poca | buono | notti gelide nel deserto, neve sull'Atlante |
| Febbraio | 21/8 °C | poca | buono | Ramadan 2027 da inizio mese (circa) |
| Marzo | 24/10 °C | poca | ideale | fine Ramadan verso il 9-10 marzo 2027 |
| Aprile | 26/12 °C | poca | ideale | uno dei mesi migliori per città e deserto |
| Maggio | 29/15 °C | poca | ideale | festa delle rose a Kelaat M'Gouna; Aïd al-Adha 2027 verso il 17 |
| Giugno | 34/18 °C | poca | buono | Festival Gnaoua a Essaouira (24-26 giugno 2027) |
| Luglio | 38/21 °C | poca | sconsigliato | oltre 37 °C a Marrakech, deserto rovente |
| Agosto | 37/21 °C | poca | sconsigliato | caldo estremo all'interno; voli più cari |
| Settembre | 33/19 °C | poca | buono | ancora caldo all'interno, mare caldo |
| Ottobre | 29/16 °C | poca | ideale | clima mite, buono per deserto e montagna |
| Novembre | 23/11 °C | poca | buono | voli più economici dell'anno |
| Dicembre | 20/7 °C | poca | buono | Natale e Capodanno a Marrakech: tutto pieno |

## Primavera e autunno: i mesi migliori

**Da marzo a maggio** il Marocco è mite a Marrakech e sopportabile nel deserto. È il periodo in cui il giro classico rende di più: le lunghe tratte in auto sul passo del Tizi n'Tichka, Aït Benhaddou, le gole di Todra e la notte a Erg Chebbi. A maggio, nella valle delle rose, c'è la festa di Kelaat M'Gouna (nel 2026 dal 7 al 10 maggio). Il mio viaggio di maggio è nell'itinerario [Marocco: da Marrakech al Sahara](/viaggi/marocco-itinerario).

**Da settembre a novembre** il caldo cala, il mare è ancora caldo e le giornate restano lunghe abbastanza. Ottobre è forse il mese migliore per il deserto, con giornate calde e notti fresche. Il nord, con Fès, Chefchaouen e le città imperiali, rende bene in entrambe le stagioni: tutto il giro è nel viaggio [le città imperiali e la città blu](/viaggi/marocco-citta-imperiali).

## L'estate: caldo all'interno, vento sulla costa

A **luglio e agosto** Marrakech ha massime medie intorno ai 37-38 °C, e a Merzouga si superano i 40. Si può fare, ma con le visite all'alba e al tramonto e le ore centrali al riparo. L'alternativa è la **costa atlantica**: Essaouira, Agadir e Taghazout restano più fresche, ma da aprile a settembre soffia l'alizé, il vento da nord-ovest, più forte proprio a luglio e agosto. È un paradiso per il surf e il kitesurf, meno per stare sdraiati in spiaggia. A Essaouira il 24-26 giugno 2027 c'è il **Festival Gnaoua**, con oltre 300.000 persone nel 2026: in quei giorni gli alloggi vanno presi presto.

## L'inverno: sole a Marrakech, neve sull'Atlante

**Da dicembre a febbraio** a Marrakech le giornate sono spesso soleggiate, sui 19-21 °C, ma la sera fa freddo. Nel deserto le notti scendono vicino allo zero: nei campi tendati servono vestiti pesanti e sacco a pelo o coperte in più. Sull'Alto Atlante nevica: prima di attraversare il passo del Tizi n'Tichka conviene chiedere alla guida o all'alloggio com'è la strada. Il Toubkal d'inverno si sale solo con ramponi, piccozza e guida.

## Si può andare in Marocco durante il Ramadan?

Sì. Nel 2027 il Ramadan dovrebbe cominciare **verso l'8 febbraio** e finire **verso il 9 marzo**, con l'Aïd al-Fitr il 10; le date le conferma il ministero degli Affari religiosi dopo l'avvistamento della luna, quindi possono spostarsi di un giorno. Durante il mese cambiano gli orari di negozi e ristoranti, molti locali aprono solo dopo il tramonto e di giorno mangiare, bere o fumare in pubblico può offendere. Nelle zone turistiche si trova comunque da mangiare, e la sera, dopo l'iftar, le città si riempiono. Anche l'**Aïd al-Adha**, la festa del sacrificio, verso il 17 maggio 2027, cambia il ritmo del Paese per qualche giorno: molti negozi chiudono e i trasporti sono pieni.

## Quando costa meno andare in Marocco?

Secondo i dati di KAYAK sui voli dall'Italia, **novembre** è il mese più economico (mediana intorno ai 118 € andata e ritorno), **agosto** il più caro (circa 306 €), seguito da **dicembre** (circa 271 €), quando Marrakech si riempie per Natale e Capodanno. Nel 2025 il Marocco ha avuto il record di 19,8 milioni di arrivi turistici, quindi riad e tour del deserto nei mesi migliori vanno prenotati per tempo. Il budget completo è nella guida a [quanto costa un viaggio in Marocco](/consigli/quanto-costa-un-viaggio-in-marocco).

## Domande frequenti

**Qual è il mese migliore per andare in Marocco?**
Aprile, maggio e ottobre: clima mite a Marrakech, deserto sopportabile e giornate lunghe. Marzo e novembre sono buoni e costano meno.

**Fa caldo in Marocco ad agosto?**
All'interno sì, molto: a Marrakech la massima media è intorno ai 37 °C, nel deserto si superano i 40. Sulla costa atlantica fa più fresco, ma c'è vento forte.

**Quando andare nel deserto del Marocco?**
Da ottobre ad aprile. Ottobre, marzo e aprile hanno giornate calde e notti fresche; da dicembre a febbraio di notte si scende vicino allo zero.

**Com'è il Marocco a dicembre?**
Soleggiato e mite di giorno a Marrakech, sui 20 °C, ma freddo la sera e di notte nel deserto, con la neve sull'Atlante. Tra Natale e Capodanno Marrakech è piena e cara.

**Conviene andare in Marocco durante il Ramadan?**
Si può: nelle zone turistiche si mangia, e le serate dopo il tramonto sono vive. Di giorno però molti locali sono chiusi e si evita di mangiare o bere in pubblico. Nel 2027 cade circa dall'8 febbraio al 9 marzo.

**Quando andare a Marrakech?**
Da marzo a maggio e da settembre a novembre. D'estate fa molto caldo, d'inverno le giornate sono belle ma le sere fredde.

Per scegliere tra Marocco e Giordania c'è il [confronto tra i due Paesi](/consigli/marocco-o-giordania); per le idee mese per mese, le guide su dove andare ad [aprile](/consigli/dove-andare-ad-aprile), a [maggio](/consigli/dove-andare-a-maggio) e a [ottobre](/consigli/dove-andare-a-ottobre). A Marrakech ci sono le guide ai [souk](/consigli/souk-di-marrakech), a [dove mangiare](/consigli/dove-mangiare-a-marrakech) e a [dove dormire](/consigli/dove-dormire-a-marrakech); tutte le tappe sono nella pagina del [Marocco](/destinazioni/marocco).`,
    },
    en: {
      titolo: 'Best time to visit Morocco: months, desert, Ramadan and heat',
      titoloSeo: 'Best time to visit Morocco: month by month',
      descrizione:
        'Best time to visit Morocco: spring and autumn for cities and desert, summer on the coast, Ramadan 2027 from early February. By month: heat and prices.',
      lead:
        'The best time to visit Morocco is spring, March to May, and autumn, September to November: bearable heat in Marrakech and in the desert. In summer the interior often goes above 37 °C, and the Atlantic coast is the better choice.',
      corpo: `For the classic route, Marrakech, the Atlas and the Merzouga desert, the best months are **March, April, May and October**, with highs of 24-29 °C in Marrakech. **July and August** are the months to avoid inland: the average July high in Marrakech is around 38 °C, and over 40 in the desert. **Winter** is mild by day but cold at night, with snow on the Atlas. I was in Morocco from 3 to 11 May, from Marrakech to the Sahara: the weather was still manageable before the big heat, and the desert was cool at night even in spring.

## When is the best time to visit Morocco?

It depends on the route:

- **Marrakech, Fez and the imperial cities:** spring (March-May) and autumn (September-November). In summer Fez and Meknes are very hot.
- **The Sahara (Merzouga, Zagora):** October to April, with cold nights in winter.
- **The Atlantic coast (Essaouira, Agadir, Taghazout):** all year; in summer it is the coolest part of the country, but very windy.
- **High Atlas and Toubkal trekking:** May-June and September-October. From November to April there is snow.

For a first trip combining cities and desert, **April, May and October** are the safest months.

## Morocco weather by month

Average temperatures for Marrakech: in the desert days are hotter and nights colder, on the Atlantic coast summers are cooler.

| Month | High/low | Rain | Verdict | Good to know |
|---|---|---|---|---|
| January | 19/6 °C | low | good | freezing desert nights, snow on the Atlas |
| February | 21/8 °C | low | good | Ramadan 2027 from early in the month (approx.) |
| March | 24/10 °C | low | ideal | Ramadan ends around 9-10 March 2027 |
| April | 26/12 °C | low | ideal | one of the best months for cities and desert |
| May | 29/15 °C | low | ideal | rose festival at Kelaat M'Gouna; Eid al-Adha 2027 around the 17th |
| June | 34/18 °C | low | good | Gnaoua Festival in Essaouira (24-26 June 2027) |
| July | 38/21 °C | low | not advised | over 37 °C in Marrakech, scorching desert |
| August | 37/21 °C | low | not advised | extreme heat inland; priciest flights |
| September | 33/19 °C | low | good | still hot inland, warm sea |
| October | 29/16 °C | low | ideal | mild, good for desert and mountains |
| November | 23/11 °C | low | good | cheapest flights of the year |
| December | 20/7 °C | low | good | Christmas and New Year in Marrakech: everything full |

## Spring and autumn: the best months

**From March to May** Morocco is mild in Marrakech and bearable in the desert. It is when the classic route works best: the long drives over the Tizi n'Tichka pass, Aït Benhaddou, the Todra Gorge and the night at Erg Chebbi. In May the Valley of Roses holds the Kelaat M'Gouna festival (7-10 May in 2026). My May trip is in the [Morocco: from Marrakech to the Sahara](/viaggi/marocco-itinerario) itinerary.

**From September to November** the heat drops, the sea is still warm and the days are still long enough. October is perhaps the best month for the desert, with warm days and cool nights. The north, with Fez, Chefchaouen and the imperial cities, works well in both seasons: the whole route is in the [imperial cities and the blue city](/viaggi/marocco-citta-imperiali) trip.

## Summer: heat inland, wind on the coast

In **July and August** Marrakech has average highs around 37-38 °C, and Merzouga goes over 40. It can be done, but with visits at dawn and dusk and the middle of the day in the shade. The alternative is the **Atlantic coast**: Essaouira, Agadir and Taghazout stay cooler, but from April to September the alizé, the north-westerly trade wind, blows, strongest in July and August. Great for surfing and kitesurfing, less so for lying on the beach. Essaouira hosts the **Gnaoua Festival** on 24-26 June 2027, with over 300,000 people in 2026: book early for those dates.

## Winter: sun in Marrakech, snow on the Atlas

**From December to February** Marrakech days are often sunny, around 19-21 °C, but evenings are cold. In the desert nights drop close to freezing: in the tented camps you need warm clothes and an extra sleeping bag or blankets. It snows on the High Atlas: before crossing the Tizi n'Tichka pass, ask your guide or host about road conditions. In winter Toubkal is climbed only with crampons, an ice axe and a guide.

## Can you visit Morocco during Ramadan?

Yes. In 2027 Ramadan is expected to start **around 8 February** and end **around 9 March**, with Eid al-Fitr on the 10th; the dates are confirmed by the Ministry of Religious Affairs after the moon sighting, so they can move by a day. During the month shop and restaurant hours change, many places open only after sunset, and eating, drinking or smoking in public during the day can cause offence. In tourist areas you can still find food, and in the evening, after iftar, the cities come alive. **Eid al-Adha**, the feast of the sacrifice, around 17 May 2027, also changes the country's rhythm for a few days: many shops close and transport is full.

## When is Morocco cheapest?

According to KAYAK data on flights from Italy, **November** is the cheapest month (median around €118 return), **August** the dearest (about €306), followed by **December** (about €271), when Marrakech fills up for Christmas and New Year. In 2025 Morocco had a record 19.8 million tourist arrivals, so riads and desert tours in the best months should be booked early. The full budget is in the guide to [how much a trip to Morocco costs](/consigli/quanto-costa-un-viaggio-in-marocco).

## Frequently asked questions

**What is the best month to visit Morocco?**
April, May and October: mild in Marrakech, bearable in the desert and long days. March and November are good and cheaper.

**Is Morocco too hot in August?**
Inland, yes: in Marrakech the average high is around 37 °C, and the desert goes over 40. The Atlantic coast is cooler, but very windy.

**When is the best time to visit the Sahara in Morocco?**
October to April. October, March and April have warm days and cool nights; from December to February nights drop close to freezing.

**What is Morocco like in December?**
Sunny and mild by day in Marrakech, around 20 °C, but cold in the evening and at night in the desert, with snow on the Atlas. Between Christmas and New Year Marrakech is full and pricey.

**Is it a good idea to visit Morocco during Ramadan?**
It is possible: in tourist areas you can eat, and evenings after sunset are lively. By day, though, many places are closed and you avoid eating or drinking in public. In 2027 it falls roughly from 8 February to 9 March.

**When is the best time to visit Marrakech?**
March to May and September to November. Summer is very hot; in winter the days are pleasant but the evenings cold.

To choose between Morocco and Jordan, see the [comparison of the two](/consigli/marocco-o-giordania); for month-by-month ideas, the guides to where to travel in [April](/consigli/dove-andare-ad-aprile), [May](/consigli/dove-andare-a-maggio) and [October](/consigli/dove-andare-a-ottobre). For Marrakech there are guides to the [souks](/consigli/souk-di-marrakech), [where to eat](/consigli/dove-mangiare-a-marrakech) and [where to stay](/consigli/dove-dormire-a-marrakech); every stop is on the [Morocco](/destinazioni/marocco) page.`,
    },
    es: {
      titolo: 'Cuándo viajar a Marruecos: mejores meses, desierto, Ramadán',
      titoloSeo: 'Cuándo viajar a Marruecos: la mejor época',
      descrizione:
        'Cuándo viajar a Marruecos: primavera y otoño para ciudades y desierto, verano en la costa, Ramadán 2027 desde febrero. Mes a mes, calor y precios.',
      lead:
        'La mejor época para viajar a Marruecos es la primavera, de marzo a mayo, y el otoño, de septiembre a noviembre: calor llevadero en Marrakech y en el desierto. En verano el interior supera a menudo los 37 °C, y conviene quedarse en la costa atlántica.',
      corpo: `Para la ruta clásica, Marrakech, el Atlas y el desierto de Merzouga, los mejores meses son **marzo, abril, mayo y octubre**, con máximas de 24 a 29 °C en Marrakech. **Julio y agosto** son los meses que hay que evitar en el interior: en Marrakech la máxima media de julio ronda los 38 °C, y en el desierto pasa de 40. **El invierno** es suave de día pero frío de noche, con nieve en el Atlas. Yo estuve en Marruecos del 3 al 11 de mayo, de Marrakech al Sáhara: el clima todavía era llevadero antes del gran calor, y el desierto de noche era fresco incluso en primavera.

## ¿Cuál es la mejor época para viajar a Marruecos?

Depende de la ruta:

- **Marrakech, Fez y las ciudades imperiales:** primavera (marzo-mayo) y otoño (septiembre-noviembre). En verano Fez y Mequinez son muy calurosas.
- **Desierto del Sáhara (Merzouga, Zagora):** de octubre a abril, con noches frías en invierno.
- **Costa atlántica (Esauira, Agadir, Taghazout):** todo el año; en verano es la zona más fresca del país, pero con mucho viento.
- **Trekking en el Alto Atlas y el Toubkal:** mayo-junio y septiembre-octubre. De noviembre a abril hay nieve.

Para un primer viaje que une ciudades y desierto, **abril, mayo y octubre** son los meses más seguros.

## El clima de Marruecos mes a mes

Temperaturas medias de Marrakech: en el desierto los días son más calurosos y las noches más frías, en la costa atlántica los veranos son más frescos.

| Mes | Máx/mín | Lluvia | Valoración | A tener en cuenta |
|---|---|---|---|---|
| Enero | 19/6 °C | poca | bueno | noches heladas en el desierto, nieve en el Atlas |
| Febrero | 21/8 °C | poca | bueno | Ramadán 2027 desde principios de mes (aprox.) |
| Marzo | 24/10 °C | poca | ideal | fin del Ramadán hacia el 9-10 de marzo de 2027 |
| Abril | 26/12 °C | poca | ideal | uno de los mejores meses para ciudades y desierto |
| Mayo | 29/15 °C | poca | ideal | fiesta de las rosas en Kelaat M'Gouna; Aid al-Adha 2027 hacia el 17 |
| Junio | 34/18 °C | poca | bueno | Festival Gnaoua en Esauira (24-26 de junio de 2027) |
| Julio | 38/21 °C | poca | no recomendado | más de 37 °C en Marrakech, desierto abrasador |
| Agosto | 37/21 °C | poca | no recomendado | calor extremo en el interior; vuelos más caros |
| Septiembre | 33/19 °C | poca | bueno | todavía calor en el interior, mar templado |
| Octubre | 29/16 °C | poca | ideal | clima suave, bueno para desierto y montaña |
| Noviembre | 23/11 °C | poca | bueno | los vuelos más baratos del año |
| Diciembre | 20/7 °C | poca | bueno | Navidad y Año Nuevo en Marrakech: todo lleno |

## Primavera y otoño: los mejores meses

**De marzo a mayo** el clima es suave en Marrakech y llevadero en el desierto. Es cuando mejor funciona la ruta clásica: los largos trayectos por el puerto del Tizi n'Tichka, Aït Benhaddou, las gargantas del Todra y la noche en Erg Chebbi. En mayo, en el valle de las rosas, está la fiesta de Kelaat M'Gouna (en 2026, del 7 al 10 de mayo). Mi viaje de mayo está en el itinerario [Marruecos: de Marrakech al Sáhara](/viaggi/marocco-itinerario).

**De septiembre a noviembre** baja el calor, el mar sigue templado y los días todavía son largos. Octubre es quizá el mejor mes para el desierto, con días cálidos y noches frescas. El norte, con Fez, Chefchaouen y las ciudades imperiales, funciona bien en las dos estaciones: toda la ruta está en el viaje [las ciudades imperiales y la ciudad azul](/viaggi/marocco-citta-imperiali).

## El verano: calor en el interior, viento en la costa

En **julio y agosto** Marrakech tiene máximas medias de unos 37-38 °C, y en Merzouga se pasa de 40. Se puede hacer, pero con las visitas al amanecer y al atardecer y las horas centrales a la sombra. La alternativa es la **costa atlántica**: Esauira, Agadir y Taghazout son más frescas, pero de abril a septiembre sopla el alisio, el viento del noroeste, más fuerte justo en julio y agosto. Un paraíso para el surf y el kitesurf, no tanto para tumbarse en la playa. En Esauira, del 24 al 26 de junio de 2027, está el **Festival Gnaoua**, con más de 300.000 personas en 2026: esos días el alojamiento se reserva pronto.

## El invierno: sol en Marrakech, nieve en el Atlas

**De diciembre a febrero** en Marrakech los días suelen ser soleados, de unos 19-21 °C, pero por la noche hace frío. En el desierto las noches bajan cerca de cero: en los campamentos hace falta ropa de abrigo y un saco o mantas de más. En el Alto Atlas nieva: antes de cruzar el puerto del Tizi n'Tichka conviene preguntar al guía o al alojamiento cómo está la carretera. En invierno el Toubkal se sube solo con crampones, piolet y guía.

## ¿Se puede viajar a Marruecos en Ramadán?

Sí. En 2027 el Ramadán debería empezar **hacia el 8 de febrero** y terminar **hacia el 9 de marzo**, con el Aid al-Fitr el 10; las fechas las confirma el ministerio de Asuntos Religiosos tras el avistamiento de la luna, así que pueden moverse un día. Durante el mes cambian los horarios de tiendas y restaurantes, muchos locales abren solo después de la puesta de sol y de día comer, beber o fumar en público puede ofender. En las zonas turísticas se encuentra comida igualmente, y por la noche, después del iftar, las ciudades se llenan. También el **Aid al-Adha**, la fiesta del cordero, hacia el 17 de mayo de 2027, cambia el ritmo del país unos días: muchas tiendas cierran y los transportes van llenos.

## ¿Cuándo es más barato viajar a Marruecos?

Según los datos de KAYAK sobre vuelos desde Italia, **noviembre** es el mes más barato (mediana de unos 118 € ida y vuelta), **agosto** el más caro (unos 306 €), seguido de **diciembre** (unos 271 €), cuando Marrakech se llena por Navidad y Año Nuevo. En 2025 Marruecos tuvo el récord de 19,8 millones de llegadas de turistas, así que riads y excursiones al desierto en los mejores meses se reservan con tiempo. El presupuesto completo está en la guía de [cuánto cuesta un viaje a Marruecos](/consigli/quanto-costa-un-viaggio-in-marocco).

## Preguntas frecuentes

**¿Cuál es el mejor mes para viajar a Marruecos?**
Abril, mayo y octubre: clima suave en Marrakech, desierto llevadero y días largos. Marzo y noviembre son buenos y más baratos.

**¿Hace mucho calor en Marruecos en agosto?**
En el interior sí, mucho: en Marrakech la máxima media ronda los 37 °C, en el desierto se pasa de 40. En la costa atlántica hace más fresco, pero sopla viento fuerte.

**¿Cuándo ir al desierto de Marruecos?**
De octubre a abril. Octubre, marzo y abril tienen días cálidos y noches frescas; de diciembre a febrero de noche se baja cerca de cero.

**¿Hace frío en Marruecos en invierno?**
De día en Marrakech no, unos 19-21 °C con sol, pero por la noche sí, sobre todo en el desierto y en el Atlas, donde nieva. Entre Navidad y Año Nuevo Marrakech está llena y cara.

**¿Es buena idea viajar a Marruecos en Ramadán?**
Se puede: en las zonas turísticas se come, y las noches después de la puesta de sol son animadas. De día, eso sí, muchos locales están cerrados y se evita comer o beber en público. En 2027 cae más o menos del 8 de febrero al 9 de marzo.

**¿Cuándo ir a Marrakech?**
De marzo a mayo y de septiembre a noviembre. En verano hace mucho calor; en invierno los días son agradables pero las noches frías.

Para elegir entre Marruecos y Jordania está la [comparación entre los dos](/consigli/marocco-o-giordania); para ideas mes a mes, las guías de dónde viajar en [abril](/consigli/dove-andare-ad-aprile), [mayo](/consigli/dove-andare-a-maggio) y [octubre](/consigli/dove-andare-a-ottobre). Para Marrakech están las guías de los [zocos](/consigli/souk-di-marrakech), [dónde comer](/consigli/dove-mangiare-a-marrakech) y [dónde alojarse](/consigli/dove-dormire-a-marrakech); todas las etapas están en la página de [Marruecos](/destinazioni/marocco).`,
    },
  },
}
