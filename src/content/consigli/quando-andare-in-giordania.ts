import type { Consiglio } from './tipi'

/*
 * Note di redazione (non visibili). Verifica: 29 dicembre 2026.
 *
 * Parole chiave: it «quando andare in Giordania», «periodo migliore per andare in Giordania»,
 * «Giordania mese per mese», «Petra quando andare», «Giordania a Capodanno»; en «best time to
 * visit Jordan», «best time to visit Petra», «Jordan weather by month»; es «cuándo viajar a
 * Jordania», «mejor época para viajar a Jordania», «Petra en invierno».
 *
 * Dati del sito: src/content/paesi-mesi/giordania.ts (voti, temperature e pioggia di Amman e
 * dell'altopiano; Petra simile, Aqaba e Mar Morto molto più caldi); viaggio giordania-itinerario
 * (Rick: 27 dicembre 2023 - 3 gennaio 2024, in gruppo con un DMC locale; di giorno mite, notte
 * fredda soprattutto a Wadi Rum e sulle alture, «servono strati pesanti»; a Wadi Rum d'inverno
 * di notte vicino allo zero; Petra apre alle 6 e d'inverno chiude verso le 16-17; Capodanno al
 * campo tendato di Wadi Rum sotto le stelle; Petra quasi vuota per il calo di turisti dopo
 * ottobre 2023; a Petra a piedi per 2-3 ore; da Wadi Rum ad Aqaba meno di un'ora).
 *
 * Fonti dei fatti non personali:
 * - Ramadan 2027 previsto dall'8 febbraio circa, Aïd al-Fitr verso il 10 marzo, Aïd al-Adha verso
 *   il 16-17 maggio; date confermate dopo l'avvistamento della luna: timeanddate.com
 *   (ramadan-begins), calendarific.com 2027.
 * - Biglietto di Petra: 50 JOD un giorno, 55 due, 60 tre per chi dorme almeno una notte in
 *   Giordania, 90 JOD per chi non dorme nel Paese https://visitpetra.jo/en/Petrafees
 * - Jordan Pass 70/75/80 JOD, visto incluso con almeno due notti (tre giorni)
 *   https://www.jordanpass.jo/Contents/Prices.aspx
 * - Voli Italia-Amman: KAYAK aggiornato 28/12/2026, media 421 € A/R, febbraio il mese più
 *   economico (235 €), luglio 532 € e agosto 498 € i più cari; diretto Royal Jordanian, circa
 *   11 voli a settimana https://www.kayak.it/voli/Italia-IT0/Amman-Aeroporto-Internazionale-Regina-Alia-AMM
 * - Lasciati fuori: temperature del Mar Morto e di Aqaba in cifre, orari di Petra by Night, date
 *   di festival 2027 non annunciate.
 */
export const consiglioQuandoGiordania: Consiglio = {
  slug: 'quando-andare-in-giordania',
  aggiornato: '2026-12-29',
  immagine: '/images/giordania/petra-tesoro-colonne-riccardo.jpg',
  imageAlt: {
    it: 'Le colonne corinzie e il portale buio del Tesoro di Petra nella luce rosata del mattino',
    en: 'The Corinthian columns and dark doorway of the Treasury at Petra in the pink morning light',
    es: 'Las columnas corintias y el portal oscuro del Tesoro de Petra con la luz rosada de la mañana',
  },
  viaggi: ['giordania-itinerario'],
  testi: {
    it: {
      titolo: 'Quando andare in Giordania: mesi migliori per Petra, Wadi Rum e Mar Morto',
      titoloSeo: 'Quando andare in Giordania: il periodo migliore',
      descrizione:
        'Quando andare in Giordania: marzo-maggio e ottobre-novembre per Petra e Wadi Rum, estate troppo calda, Ramadan 2027 da febbraio. Mese per mese e voli.',
      lead:
        "Il periodo migliore per andare in Giordania è la primavera, da marzo a maggio, e l'autunno, ottobre e novembre: clima mite a Petra e nel deserto di Wadi Rum. Luglio e agosto portano un caldo estremo nel deserto, ad Aqaba e sul Mar Morto; l'inverno è mite di giorno ma freddo di notte.",
      corpo: `Per il giro classico, da Amman a Petra, Wadi Rum, il Mar Morto e Aqaba, i mesi migliori sono **aprile, maggio, ottobre e novembre**, con massime tra 20 e 28 °C ad Amman e quasi niente pioggia. **Luglio e agosto** sono da evitare: ad Amman si arriva a 33 °C, nel deserto e sul Mar Morto fa molto più caldo. **Da dicembre a febbraio** le giornate sono miti, ma le notti sono fredde e a volte nevica sull'altopiano. Io sono stato in Giordania dal 27 dicembre 2023 al 3 gennaio 2024, a cavallo di Capodanno: di giorno si stava bene, la notte faceva freddo, soprattutto nel deserto di Wadi Rum e sulle alture, e per le sere in tenda servivano strati pesanti.

## Qual è il periodo migliore per andare in Giordania?

Dipende da cosa si vuole fare:

- **Petra e i trekking (Monastero, Little Petra):** marzo-maggio e ottobre-novembre. D'estate le salite al sole sono pesanti, d'inverno il sito chiude presto.
- **Wadi Rum:** primavera e autunno per le giornate in jeep e le notti nei campi tendati; d'inverno di notte si scende vicino allo zero, d'estate di giorno fa caldissimo.
- **Mar Morto e Aqaba:** sono molto più caldi del resto del Paese, e per questo rendono bene anche da novembre a marzo, quando l'altopiano è fresco.
- **Amman, Jerash e i castelli:** tutto l'anno tranne il cuore dell'estate.

Per un primo viaggio che tiene insieme Petra, Wadi Rum e il Mar Morto, **aprile e ottobre** sono i mesi più sicuri.

## La Giordania mese per mese

Temperature medie di Amman e dell'altopiano, simili a Petra: Aqaba e il Mar Morto sono molto più caldi, il deserto ha notti più fredde.

| Mese | Max/min | Pioggia | Giudizio | Da sapere |
|---|---|---|---|---|
| Gennaio | 13/4 °C | media | buono | mite di giorno, notti gelide nel deserto; possibile neve |
| Febbraio | 14/5 °C | media | buono | Ramadan 2027 da inizio mese (circa); voli più economici |
| Marzo | 18/8 °C | media | ideale | fine Ramadan verso il 9 marzo 2027 |
| Aprile | 24/11 °C | poca | ideale | clima ideale per Petra e Wadi Rum |
| Maggio | 28/15 °C | poca | ideale | Aïd al-Adha 2027 verso il 16-17 |
| Giugno | 31/19 °C | poca | buono | caldo in aumento, visite all'alba |
| Luglio | 33/21 °C | poca | sconsigliato | caldo estremo a Wadi Rum, Aqaba e Mar Morto; voli più cari |
| Agosto | 33/21 °C | poca | sconsigliato | come luglio |
| Settembre | 31/19 °C | poca | buono | ancora caldo nel deserto |
| Ottobre | 27/15 °C | poca | ideale | caldo in calo, giornate ancora lunghe |
| Novembre | 20/10 °C | poca | ideale | mite, buono anche per il Mar Morto |
| Dicembre | 15/6 °C | media | buono | Capodanno: alta stagione, Petra chiude presto |

## Primavera e autunno: i mesi migliori

**Da marzo a maggio** la Giordania è al suo meglio: si cammina bene nel Siq e sui sentieri di [Petra](/destinazioni/giordania/petra), compresa la salita al Monastero, oltre 800 gradini, e a [Wadi Rum](/destinazioni/giordania/wadi-rum) le giornate in jeep tra le dune rosse non sono troppo calde. Aprile è il mese più completo. **Ottobre e novembre** sono quasi altrettanto buoni: il caldo cala, le giornate restano lunghe, e a novembre il [Mar Morto](/destinazioni/giordania/mar-morto) e [Aqaba](/destinazioni/giordania/aqaba) sono piacevoli.

## L'estate: troppo caldo nel deserto

A **luglio e agosto** ad Amman si arriva a 33 °C, ma il problema è il resto: a Wadi Rum, ad Aqaba e sul Mar Morto il caldo è estremo. Si può fare, con le visite all'alba, il sito di Petra all'apertura, alle 6, e le ore centrali al riparo. È anche il periodo dei voli più cari dall'Italia. **Giugno e settembre** sono già caldi, ma ancora gestibili per chi si alza presto.

## L'inverno e il Capodanno

**Da dicembre a febbraio** di giorno si sta bene, tra 13 e 15 °C ad Amman, ma la notte fa freddo, e nel deserto si scende vicino allo zero. Sull'altopiano, ad Amman e a Petra, ogni tanto nevica. Petra apre alle 6 e d'inverno chiude verso le 16-17: si entra all'apertura. Io ho passato il Capodanno in un campo tendato a Wadi Rum, sotto un cielo pieno di stelle, ed è il ricordo più forte del viaggio: servono giacca pesante e strati, e il campo va prenotato con largo anticipo, perché a Capodanno è alta stagione. Il giro completo è nel viaggio [Giordania: Capodanno tra Petra, Wadi Rum e il Mar Morto](/viaggi/giordania-itinerario).

## Si può andare in Giordania durante il Ramadan?

Sì. Nel 2027 il Ramadan dovrebbe cominciare **verso l'8 febbraio** e finire **verso il 9 marzo**, con l'Aïd al-Fitr intorno al 10; le date si confermano dopo l'avvistamento della luna, quindi possono spostarsi di un giorno. Durante il mese molti ristoranti aprono solo dopo il tramonto e di giorno non si mangia, non si beve e non si fuma in pubblico; negli hotel e nei siti turistici si trova comunque da mangiare. Anche l'**Aïd al-Adha**, verso il 16-17 maggio 2027, cambia il ritmo del Paese per qualche giorno, con negozi chiusi e strade piene.

## Quando costa meno andare in Giordania?

Secondo i dati di KAYAK sui voli dall'Italia, **febbraio** è il mese più economico (mediana intorno ai 235 € andata e ritorno), **luglio** il più caro (circa 532 €), seguito da **agosto** (circa 498 €). Il diretto per Amman è con Royal Jordanian. Il budget completo, con il Jordan Pass e l'ingresso a Petra, è nella guida a [quanto costa un viaggio in Giordania](/consigli/quanto-costa-un-viaggio-in-giordania).

## Domande frequenti

**Qual è il mese migliore per andare in Giordania?**
Aprile, seguito da maggio, ottobre e novembre: clima mite a Petra, deserto sopportabile e giornate lunghe.

**Fa caldo in Giordania ad agosto?**
Sì, molto: ad Amman si arriva a 33 °C, e a Wadi Rum, ad Aqaba e sul Mar Morto il caldo è estremo. Si visita all'alba e al tramonto.

**Com'è la Giordania a dicembre e a Capodanno?**
Mite di giorno e fredda di notte, soprattutto nel deserto, dove si scende vicino allo zero. Petra chiude presto e a Capodanno i campi di Wadi Rum si riempiono: vanno prenotati con anticipo.

**Quando andare a Petra?**
Da marzo a maggio e in ottobre-novembre. In ogni stagione conviene entrare all'apertura, alle 6, prima del caldo e dei gruppi.

**Nevica in Giordania?**
A volte sì, d'inverno, sull'altopiano: ad Amman e a Petra può nevicare tra dicembre e febbraio.

**Conviene andare in Giordania durante il Ramadan?**
Si può: nei siti turistici e negli hotel si mangia, e le serate dopo il tramonto sono vive. Di giorno però molti locali sono chiusi. Nel 2027 cade circa dall'8 febbraio al 9 marzo.

Per scegliere tra Giordania e Marocco c'è il [confronto tra i due Paesi](/consigli/marocco-o-giordania); per le idee mese per mese, le guide su dove andare ad [aprile](/consigli/dove-andare-ad-aprile), a [ottobre](/consigli/dove-andare-a-ottobre) e a [dicembre](/consigli/dove-andare-a-dicembre). Tutte le tappe, da [Amman](/destinazioni/giordania/amman) a [Jerash](/destinazioni/giordania/jerash), sono nella pagina della [Giordania](/destinazioni/giordania).`,
    },
    en: {
      titolo: 'Best time to visit Jordan: months for Petra, Wadi Rum and the Dead Sea',
      titoloSeo: 'Best time to visit Jordan: month by month',
      descrizione:
        'Best time to visit Jordan: March-May and October-November for Petra and Wadi Rum, summer too hot, Ramadan 2027 from February. Month by month, flights.',
      lead:
        'The best time to visit Jordan is spring, March to May, and autumn, October and November: mild weather at Petra and in the Wadi Rum desert. July and August bring extreme heat to the desert, Aqaba and the Dead Sea; winter is mild by day but cold at night.',
      corpo: `For the classic route, from Amman to Petra, Wadi Rum, the Dead Sea and Aqaba, the best months are **April, May, October and November**, with highs of 20-28 °C in Amman and almost no rain. **July and August** are best avoided: Amman reaches 33 °C, and the desert and the Dead Sea are much hotter. **From December to February** the days are mild, but nights are cold and it sometimes snows in the highlands. I was in Jordan from 27 December 2023 to 3 January 2024, over New Year: the days were pleasant, the nights cold, especially in the Wadi Rum desert and on the high ground, and for the evenings in the tent you needed heavy layers.

## When is the best time to visit Jordan?

It depends on what you want to do:

- **Petra and the hikes (Monastery, Little Petra):** March-May and October-November. In summer the climbs in the sun are tough, in winter the site closes early.
- **Wadi Rum:** spring and autumn for jeep days and nights in the tented camps; in winter nights drop close to freezing, in summer the days are scorching.
- **Dead Sea and Aqaba:** much hotter than the rest of the country, so they also work well from November to March, when the highlands are cool.
- **Amman, Jerash and the castles:** all year except the height of summer.

For a first trip combining Petra, Wadi Rum and the Dead Sea, **April and October** are the safest months.

## Jordan weather by month

Average temperatures for Amman and the highlands, similar to Petra: Aqaba and the Dead Sea are much hotter, the desert has colder nights.

| Month | High/low | Rain | Verdict | Good to know |
|---|---|---|---|---|
| January | 13/4 °C | medium | good | mild days, freezing desert nights; snow possible |
| February | 14/5 °C | medium | good | Ramadan 2027 from early in the month (approx.); cheapest flights |
| March | 18/8 °C | medium | ideal | Ramadan ends around 9 March 2027 |
| April | 24/11 °C | low | ideal | ideal weather for Petra and Wadi Rum |
| May | 28/15 °C | low | ideal | Eid al-Adha 2027 around the 16th-17th |
| June | 31/19 °C | low | good | getting hotter, visit at dawn |
| July | 33/21 °C | low | not advised | extreme heat in Wadi Rum, Aqaba and the Dead Sea; priciest flights |
| August | 33/21 °C | low | not advised | like July |
| September | 31/19 °C | low | good | still hot in the desert |
| October | 27/15 °C | low | ideal | heat easing, days still long |
| November | 20/10 °C | low | ideal | mild, good for the Dead Sea too |
| December | 15/6 °C | medium | good | New Year: high season, Petra closes early |

## Spring and autumn: the best months

**From March to May** Jordan is at its best: walking through the Siq and along the trails of [Petra](/destinazioni/giordania/petra) is comfortable, including the climb to the Monastery, over 800 steps, and in [Wadi Rum](/destinazioni/giordania/wadi-rum) jeep days among the red dunes are not too hot. April is the most complete month. **October and November** are nearly as good: the heat eases, the days stay long, and in November the [Dead Sea](/destinazioni/giordania/mar-morto) and [Aqaba](/destinazioni/giordania/aqaba) are pleasant.

## Summer: too hot in the desert

In **July and August** Amman reaches 33 °C, but the real problem is elsewhere: in Wadi Rum, Aqaba and on the Dead Sea the heat is extreme. It can be done, with visits at dawn, Petra at opening time, 6 a.m., and the middle of the day in the shade. It is also when flights from Italy are dearest. **June and September** are already hot, but still manageable if you get up early.

## Winter and New Year

**From December to February** the days are pleasant, 13-15 °C in Amman, but nights are cold, and in the desert they drop close to freezing. In the highlands, Amman and Petra, it occasionally snows. Petra opens at 6 a.m. and in winter closes around 4-5 p.m.: go in at opening time. I spent New Year's Eve in a tented camp in Wadi Rum, under a sky full of stars, and it is the strongest memory of the trip: bring a heavy jacket and layers, and book the camp well ahead, because New Year is high season. The whole route is in the [Jordan: New Year between Petra, Wadi Rum and the Dead Sea](/viaggi/giordania-itinerario) trip.

## Can you visit Jordan during Ramadan?

Yes. In 2027 Ramadan is expected to start **around 8 February** and end **around 9 March**, with Eid al-Fitr around the 10th; the dates are confirmed after the moon sighting, so they can move by a day. During the month many restaurants open only after sunset, and in the daytime people do not eat, drink or smoke in public; hotels and tourist sites still serve food. **Eid al-Adha**, around 16-17 May 2027, also changes the country's rhythm for a few days, with shops closed and busy roads.

## When is Jordan cheapest?

According to KAYAK data on flights from Italy, **February** is the cheapest month (median around €235 return), **July** the dearest (about €532), followed by **August** (about €498). The direct flight to Amman is with Royal Jordanian. The full budget, with the Jordan Pass and the Petra ticket, is in the guide to [how much a trip to Jordan costs](/consigli/quanto-costa-un-viaggio-in-giordania).

## Frequently asked questions

**What is the best month to visit Jordan?**
April, followed by May, October and November: mild at Petra, bearable in the desert and long days.

**Is Jordan too hot in August?**
Yes, very: Amman reaches 33 °C, and Wadi Rum, Aqaba and the Dead Sea are extremely hot. Visit at dawn and dusk.

**What is Jordan like in December and at New Year?**
Mild by day and cold at night, especially in the desert, where it drops close to freezing. Petra closes early and at New Year the Wadi Rum camps fill up: book ahead.

**When is the best time to visit Petra?**
March to May and October-November. In any season, go in at opening time, 6 a.m., before the heat and the groups.

**Does it snow in Jordan?**
Sometimes, in winter, in the highlands: it can snow in Amman and Petra between December and February.

**Is it a good idea to visit Jordan during Ramadan?**
It is possible: at tourist sites and hotels you can eat, and evenings after sunset are lively. By day, though, many places are closed. In 2027 it falls roughly from 8 February to 9 March.

To choose between Jordan and Morocco, see the [comparison of the two](/consigli/marocco-o-giordania); for month-by-month ideas, the guides to where to travel in [April](/consigli/dove-andare-ad-aprile), [October](/consigli/dove-andare-a-ottobre) and [December](/consigli/dove-andare-a-dicembre). Every stop, from [Amman](/destinazioni/giordania/amman) to [Jerash](/destinazioni/giordania/jerash), is on the [Jordan](/destinazioni/giordania) page.`,
    },
    es: {
      titolo: 'Cuándo viajar a Jordania: mejores meses para Petra, Wadi Rum y el mar Muerto',
      titoloSeo: 'Cuándo viajar a Jordania: la mejor época',
      descrizione:
        'Cuándo viajar a Jordania: marzo-mayo y octubre-noviembre para Petra y Wadi Rum, verano demasiado caluroso, Ramadán 2027 desde febrero. Mes a mes y vuelos.',
      lead:
        'La mejor época para viajar a Jordania es la primavera, de marzo a mayo, y el otoño, octubre y noviembre: clima suave en Petra y en el desierto de Wadi Rum. Julio y agosto traen un calor extremo al desierto, a Áqaba y al mar Muerto; el invierno es suave de día pero frío de noche.',
      corpo: `Para la ruta clásica, de Amán a Petra, Wadi Rum, el mar Muerto y Áqaba, los mejores meses son **abril, mayo, octubre y noviembre**, con máximas de 20 a 28 °C en Amán y casi nada de lluvia. **Julio y agosto** mejor evitarlos: en Amán se llega a 33 °C, y en el desierto y el mar Muerto hace mucho más calor. **De diciembre a febrero** los días son suaves, pero las noches son frías y a veces nieva en la meseta. Yo estuve en Jordania del 27 de diciembre de 2023 al 3 de enero de 2024, en Año Nuevo: de día se estaba bien, por la noche hacía frío, sobre todo en el desierto de Wadi Rum y en las alturas, y para las noches en la tienda hacían falta capas de abrigo.

## ¿Cuál es la mejor época para viajar a Jordania?

Depende de lo que se quiera hacer:

- **Petra y las caminatas (Monasterio, Pequeña Petra):** marzo-mayo y octubre-noviembre. En verano las subidas al sol se hacen duras, en invierno el sitio cierra pronto.
- **Wadi Rum:** primavera y otoño para los días en jeep y las noches en los campamentos; en invierno de noche se baja cerca de cero, en verano de día hace muchísimo calor.
- **Mar Muerto y Áqaba:** son mucho más cálidos que el resto del país, y por eso funcionan bien también de noviembre a marzo, cuando la meseta está fresca.
- **Amán, Jerash y los castillos:** todo el año salvo pleno verano.

Para un primer viaje que reúne Petra, Wadi Rum y el mar Muerto, **abril y octubre** son los meses más seguros.

## El clima de Jordania mes a mes

Temperaturas medias de Amán y la meseta, parecidas a las de Petra: Áqaba y el mar Muerto son mucho más cálidos, el desierto tiene noches más frías.

| Mes | Máx/mín | Lluvia | Valoración | A tener en cuenta |
|---|---|---|---|---|
| Enero | 13/4 °C | media | bueno | días suaves, noches heladas en el desierto; posible nieve |
| Febrero | 14/5 °C | media | bueno | Ramadán 2027 desde principios de mes (aprox.); vuelos más baratos |
| Marzo | 18/8 °C | media | ideal | fin del Ramadán hacia el 9 de marzo de 2027 |
| Abril | 24/11 °C | poca | ideal | clima ideal para Petra y Wadi Rum |
| Mayo | 28/15 °C | poca | ideal | Aid al-Adha 2027 hacia el 16-17 |
| Junio | 31/19 °C | poca | bueno | sube el calor, visitas al amanecer |
| Julio | 33/21 °C | poca | no recomendado | calor extremo en Wadi Rum, Áqaba y el mar Muerto; vuelos más caros |
| Agosto | 33/21 °C | poca | no recomendado | como julio |
| Septiembre | 31/19 °C | poca | bueno | todavía calor en el desierto |
| Octubre | 27/15 °C | poca | ideal | baja el calor, días todavía largos |
| Noviembre | 20/10 °C | poca | ideal | suave, bueno también para el mar Muerto |
| Diciembre | 15/6 °C | media | bueno | Año Nuevo: temporada alta, Petra cierra pronto |

## Primavera y otoño: los mejores meses

**De marzo a mayo** Jordania está en su mejor momento: se camina bien por el Siq y los senderos de [Petra](/destinazioni/giordania/petra), incluida la subida al Monasterio, más de 800 escalones, y en [Wadi Rum](/destinazioni/giordania/wadi-rum) los días en jeep entre las dunas rojas no son demasiado calurosos. Abril es el mes más completo. **Octubre y noviembre** son casi igual de buenos: baja el calor, los días siguen largos, y en noviembre el [mar Muerto](/destinazioni/giordania/mar-morto) y [Áqaba](/destinazioni/giordania/aqaba) son agradables.

## El verano: demasiado calor en el desierto

En **julio y agosto** en Amán se llega a 33 °C, pero el problema está en el resto: en Wadi Rum, en Áqaba y en el mar Muerto el calor es extremo. Se puede hacer, con visitas al amanecer, Petra a la hora de apertura, a las 6, y las horas centrales a la sombra. Es también la época de los vuelos más caros desde Italia. **Junio y septiembre** ya son calurosos, pero llevaderos para quien madruga.

## El invierno y el Año Nuevo

**De diciembre a febrero** de día se está bien, entre 13 y 15 °C en Amán, pero de noche hace frío, y en el desierto se baja cerca de cero. En la meseta, en Amán y en Petra, a veces nieva. Petra abre a las 6 y en invierno cierra hacia las 16-17: se entra a la hora de apertura. Yo pasé la Nochevieja en un campamento en Wadi Rum, bajo un cielo lleno de estrellas, y es el recuerdo más fuerte del viaje: hacen falta chaqueta de abrigo y capas, y el campamento se reserva con mucha antelación, porque en Año Nuevo es temporada alta. Toda la ruta está en el viaje [Jordania: Año Nuevo entre Petra, Wadi Rum y el mar Muerto](/viaggi/giordania-itinerario).

## ¿Se puede viajar a Jordania en Ramadán?

Sí. En 2027 el Ramadán debería empezar **hacia el 8 de febrero** y terminar **hacia el 9 de marzo**, con el Aid al-Fitr hacia el 10; las fechas se confirman tras el avistamiento de la luna, así que pueden moverse un día. Durante el mes muchos restaurantes abren solo después de la puesta de sol y de día no se come, no se bebe y no se fuma en público; en los hoteles y los sitios turísticos se encuentra comida igualmente. También el **Aid al-Adha**, hacia el 16-17 de mayo de 2027, cambia el ritmo del país unos días, con tiendas cerradas y carreteras llenas.

## ¿Cuándo es más barato viajar a Jordania?

Según los datos de KAYAK sobre vuelos desde Italia, **febrero** es el mes más barato (mediana de unos 235 € ida y vuelta), **julio** el más caro (unos 532 €), seguido de **agosto** (unos 498 €). El vuelo directo a Amán es con Royal Jordanian. El presupuesto completo, con el Jordan Pass y la entrada a Petra, está en la guía de [cuánto cuesta un viaje a Jordania](/consigli/quanto-costa-un-viaggio-in-giordania).

## Preguntas frecuentes

**¿Cuál es el mejor mes para viajar a Jordania?**
Abril, seguido de mayo, octubre y noviembre: clima suave en Petra, desierto llevadero y días largos.

**¿Hace mucho calor en Jordania en agosto?**
Sí, mucho: en Amán se llega a 33 °C, y en Wadi Rum, Áqaba y el mar Muerto el calor es extremo. Se visita al amanecer y al atardecer.

**¿Cómo es Jordania en diciembre y en Año Nuevo?**
Suave de día y fría de noche, sobre todo en el desierto, donde se baja cerca de cero. Petra cierra pronto y en Año Nuevo los campamentos de Wadi Rum se llenan: hay que reservar con antelación.

**¿Cuándo ir a Petra?**
De marzo a mayo y en octubre-noviembre. En cualquier estación conviene entrar a la hora de apertura, a las 6, antes del calor y de los grupos.

**¿Nieva en Jordania?**
A veces sí, en invierno, en la meseta: en Amán y en Petra puede nevar entre diciembre y febrero.

**¿Es buena idea viajar a Jordania en Ramadán?**
Se puede: en los sitios turísticos y en los hoteles se come, y las noches después de la puesta de sol son animadas. De día, eso sí, muchos locales están cerrados. En 2027 cae más o menos del 8 de febrero al 9 de marzo.

Para elegir entre Jordania y Marruecos está la [comparación entre los dos](/consigli/marocco-o-giordania); para ideas mes a mes, las guías de dónde viajar en [abril](/consigli/dove-andare-ad-aprile), [octubre](/consigli/dove-andare-a-ottobre) y [diciembre](/consigli/dove-andare-a-dicembre). Todas las etapas, de [Amán](/destinazioni/giordania/amman) a [Jerash](/destinazioni/giordania/jerash), están en la página de [Jordania](/destinazioni/giordania).`,
    },
  },
}
