import type { Consiglio } from './tipi'

/*
 * Note di redazione (non visibili). Verifica: 29 dicembre 2026.
 *
 * Parole chiave: it «quando andare in Norvegia», «periodo migliore per andare in Norvegia»,
 * «quando andare alle Lofoten», «Norvegia sole di mezzanotte», «Tromsø quando andare»; en «best
 * time to visit Norway», «best time to visit Lofoten», «best time to see northern lights in
 * Tromsø»; es «cuándo viajar a Noruega», «mejor época para ir a las Lofoten», «Tromsø auroras
 * cuándo».
 *
 * Dati del sito: src/content/paesi-mesi/norvegia.ts (voti, temperature e pioggia del nord, Tromsø
 * e Lofoten); viaggio lofoten-estate-2025 (Rick: 6-13 luglio 2025, con amici, auto a noleggio:
 * sole di mezzanotte che non tramonta, «freddo e ventoso anche in stagione», tè caldo al bar
 * dell'Opera di Oslo «anche a luglio», Reinebringen, baia di Reine «wow»); viaggio tromso (Rick:
 * gennaio 2026, con amici: freddo pungente all'arrivo, buio della notte polare, aurora vista per
 * la prima volta, due uscite in minibus, la prima subito fuori città e la seconda quasi fino alla
 * Svezia; stagione dell'aurora fine settembre-fine marzo; escursioni da prenotare in anticipo
 * nei mesi di punta, novembre-marzo); consiglio aurora-boreale-dove-quando.
 *
 * Fonti dei fatti non personali:
 * - Sole di mezzanotte: Tromsø 20 maggio-22 luglio, Lofoten 28 maggio-14 luglio, Bodø 4 giugno-
 *   8 luglio https://www.visitnorway.com/things-to-do/nature-attractions/midnight-sun/
 * - Notte polare a Tromsø da fine novembre a metà gennaio (visittromso.no; date 2026-27 27/11-
 *   15/1 riportate da pixidia.com).
 * - Trollstigen: di solito aperta da metà maggio a ottobre-novembre secondo la neve; nel 2026
 *   aperta il 27 aprile (Fjord Norway, visitnorway.com «When is Trollstigen open»).
 * - Voli Italia-Tromsø: KAYAK aggiornato 28/12/2026, media 362 € A/R, gennaio il mese più
 *   economico (291 €), giugno 469 € e agosto 431 € i più cari; diretti easyJet e Wizz Air
 *   https://www.kayak.it/voli/Italia-IT0/Tromso-Langnes-TOS ; Italia-Norvegia media 289 €, maggio
 *   234 €, luglio 327 € e febbraio 324 € https://www.kayak.it/voli/Italia-IT0/Norvegia-NO0
 * - Lasciati fuori: temperature dei fiordi dell'ovest in cifre, date 2027 di festival, previsioni
 *   sull'attività solare.
 */
export const consiglioQuandoNorvegia: Consiglio = {
  slug: 'quando-andare-in-norvegia',
  aggiornato: '2026-12-29',
  immagine: '/images/norvegia/reine-dal-reinebringen.jpg',
  imageAlt: {
    it: 'Vista aerea dal Reinebringen sul villaggio di Reine e i fiordi circostanti, alle Lofoten',
    en: 'Aerial view from the Reinebringen over the village of Reine and the surrounding fjords, in Lofoten',
    es: 'Vista aérea desde el Reinebringen sobre el pueblo de Reine y los fiordos circundantes, en las Lofoten',
  },
  viaggi: ['lofoten-estate-2025', 'tromso'],
  testi: {
    it: {
      titolo: 'Quando andare in Norvegia: Lofoten, fiordi, Tromsø, aurora e sole di mezzanotte',
      titoloSeo: 'Quando andare in Norvegia: il periodo migliore',
      descrizione:
        "Quando andare in Norvegia: giugno-agosto per Lofoten, fiordi e sole di mezzanotte, fine settembre-marzo per l'aurora a Tromsø. Mese per mese, luce e voli.",
      lead:
        "Il periodo migliore per andare in Norvegia dipende da cosa cerchi: da giugno ad agosto per le Lofoten, i fiordi e il sole di mezzanotte; da fine settembre a fine marzo per l'aurora boreale a Tromsø. Aprile è il mese da evitare al nord, tra la fine dell'aurora e la neve che si scioglie.",
      corpo: `La Norvegia ha due stagioni buone, opposte. **Giugno, luglio e agosto** sono i mesi delle Lofoten, dei fiordi e dei trekking, con massime di 13-16 °C al nord e la luce che non finisce mai. **Da fine settembre a fine marzo** è la stagione dell'aurora boreale, con Tromsø come base, il freddo e, tra fine novembre e metà gennaio, la notte polare. Io ci sono stato in tutte e due: alle Lofoten dal 6 al 13 luglio 2025, con il sole di mezzanotte ma freddo e vento anche in piena estate, e a Tromsø a fine gennaio 2026, nel buio della notte polare, dove dopo Abisko ho rivisto l'aurora muoversi nel cielo.

## Qual è il periodo migliore per andare in Norvegia?

Dipende dalla zona e da cosa vuoi vedere:

- **Lofoten:** da giugno ad agosto, per i trekking, le spiagge e le strade tra i fiordi. Il sole di mezzanotte va dal 28 maggio al 14 luglio.
- **Tromsø e l'aurora:** da fine settembre a fine marzo. D'estate, dal 20 maggio al 22 luglio, c'è il sole di mezzanotte, e l'aurora non si vede.
- **Fiordi dell'ovest (Geiranger, Trollstigen):** da maggio a settembre. La strada del Trollstigen apre di solito a metà maggio e chiude tra ottobre e novembre, secondo la neve.
- **Oslo:** da maggio a settembre, con le giornate lunghe.

Per un primo viaggio d'estate **luglio** è il mese più sicuro; per l'aurora, **febbraio e marzo** uniscono buio, neve e giornate un po' più lunghe.

## La Norvegia del nord mese per mese

Temperature medie del nord, tra Tromsø e le Lofoten: Oslo e il sud sono più caldi d'estate, l'entroterra più freddo d'inverno.

| Mese | Max/min | Pioggia | Giudizio | Da sapere |
|---|---|---|---|---|
| Gennaio | -1/-5 °C | molta | buono | notte polare a Tromsø fino a metà mese; aurora nelle notti serene |
| Febbraio | -1/-6 °C | media | buono | buio e neve, la luce torna ad allungarsi |
| Marzo | 1/-4 °C | media | buono | ultimo mese buono per l'aurora |
| Aprile | 4/-2 °C | media | sconsigliato | finisce l'aurora, neve in disgelo |
| Maggio | 9/2 °C | media | buono | sole di mezzanotte a Tromsø dal 20 maggio |
| Giugno | 13/6 °C | media | ideale | sole di mezzanotte; voli per Tromsø più cari dell'anno |
| Luglio | 16/9 °C | media | ideale | alta stagione alle Lofoten; freddo e vento anche d'estate |
| Agosto | 15/8 °C | media | ideale | ancora estate, il sole di mezzanotte è finito |
| Settembre | 11/5 °C | molta | buono | da fine mese torna l'aurora |
| Ottobre | 5/1 °C | molta | buono | stagione dell'aurora, molta pioggia |
| Novembre | 2/-2 °C | media | buono | notte polare a Tromsø da fine mese |
| Dicembre | 0/-4 °C | molta | buono | notte polare: il sole non sorge |

## L'estate: Lofoten e sole di mezzanotte

**Da giugno ad agosto** le [Lofoten](/destinazioni/norvegia/svolvaer) sono al loro meglio: si cammina sul Reinebringen sopra [Reine](/destinazioni/norvegia/reine), si guida tra fiordi e montagne, si dorme nei rorbu dei pescatori a [Henningsvær](/destinazioni/norvegia/henningsvaer) o a Nusfjord. A luglio il sole di mezzanotte non tramonta: resta basso sull'orizzonte e la giornata non finisce mai davvero. Non pensare però a un'estate calda. Quando ci sono stato io faceva freddo, con vento soprattutto sulle spiagge e sui sentieri esposti, e già a Oslo, al bar dell'Opera, un tè caldo ci stava tutto, anche a luglio. Il giro completo è nel viaggio [Lofoten in 7 giorni](/viaggi/lofoten-estate-2025). Luglio è alta stagione: auto, alloggi e posti sui traghetti vanno prenotati presto.

## L'inverno: aurora e notte polare a Tromsø

**Da fine settembre a fine marzo** al nord, nelle notti serene, si vede l'aurora boreale. [Tromsø](/destinazioni/norvegia/tromso) è la base più comoda: aeroporto a pochi chilometri dal centro e tante uscite ogni sera per inseguire il cielo libero. **Da fine novembre a metà gennaio** c'è la notte polare: il sole non sorge, e per gran parte del giorno è buio, con un po' di luce solo intorno a mezzogiorno. Io ci sono stato a gennaio: il freddo si sentiva appena scesi dall'aereo, e l'aurora l'abbiamo cercata due volte in minibus, la prima subito fuori città, la seconda quasi fino alla Svezia. Il viaggio è [Tromsø: la capitale artica](/viaggi/tromso), e come scegliere tra Tromsø, Abisko e l'Islanda è nella guida all'[aurora boreale](/consigli/aurora-boreale-dove-quando). Tra novembre e marzo le escursioni serali vanno prenotate con qualche giorno di anticipo.

## Aprile, maggio e l'autunno: i mesi di passaggio

**Aprile** è il mese peggiore al nord: le notti sono troppo chiare per l'aurora, e la neve che si scioglie rende sentieri e strade fangosi. **Maggio** è già meglio: la luce torna, e dal 20 maggio a Tromsø c'è il sole di mezzanotte. **Settembre e ottobre** sono piovosi, ma da fine settembre l'aurora torna, e la folla dell'estate se n'è andata.

## I fiordi dell'ovest

I grandi fiordi del sud-ovest, come il Geirangerfjord, si visitano **da maggio a settembre**. Le strade di montagna aprono quando la neve lo permette: il Trollstigen, la strada a tornanti più famosa, di solito da metà maggio a ottobre o novembre (nel 2026 ha aperto il 27 aprile). Lì non ci sono stato: per il confronto tra la Norvegia del nord e l'Islanda c'è la guida [Islanda o Norvegia](/consigli/islanda-o-norvegia).

## Quando costa meno andare in Norvegia?

Secondo i dati di KAYAK, per **Tromsø** il mese più economico è **gennaio** (mediana intorno ai 291 € andata e ritorno dall'Italia), i più cari sono **giugno** (circa 469 €) e **agosto** (circa 431 €); ci sono voli diretti easyJet e Wizz Air. Per la Norvegia in generale il mese più economico è **maggio** (circa 234 €), i più cari luglio e febbraio. Il budget completo è nella guida a [quanto costa un viaggio in Norvegia](/consigli/quanto-costa-un-viaggio-in-norvegia).

## Domande frequenti

**Qual è il mese migliore per andare in Norvegia?**
Luglio per le Lofoten e i fiordi, con il sole di mezzanotte e i sentieri aperti; febbraio e marzo per l'aurora a Tromsø.

**Quando si vede l'aurora boreale in Norvegia?**
Da fine settembre a fine marzo, di notte, con il cielo sereno, al nord: Tromsø, le Lofoten e Lyngen. D'estate non si vede, perché è sempre giorno.

**Quando c'è il sole di mezzanotte in Norvegia?**
A Tromsø dal 20 maggio al 22 luglio, alle Lofoten dal 28 maggio al 14 luglio, a Bodø dal 4 giugno all'8 luglio.

**Quando andare alle Lofoten?**
Da giugno ad agosto per i trekking e le spiagge; luglio è il mese più sicuro ma anche il più pieno. Anche d'estate fa freddo e tira vento.

**Fa molto freddo in Norvegia d'inverno?**
Al nord sì: a Tromsø le medie di gennaio stanno tra -1 e -5 °C, con vento e neve. Servono strati termici, scarpe calde e ramponcini per i marciapiedi ghiacciati.

**Quando andare a vedere i fiordi?**
Da maggio a settembre, quando le strade di montagna come il Trollstigen sono aperte.

Per le idee mese per mese ci sono le guide su dove andare a [gennaio](/consigli/dove-andare-a-gennaio), a [febbraio](/consigli/dove-andare-a-febbraio) e a [luglio](/consigli/dove-andare-a-luglio). Tutte le tappe, da [Oslo](/destinazioni/norvegia/oslo) a [Bodø](/destinazioni/norvegia/bodo), sono nella pagina della [Norvegia](/destinazioni/norvegia).`,
    },
    en: {
      titolo: 'Best time to visit Norway: Lofoten, fjords, Tromsø, northern lights, midnight sun',
      titoloSeo: 'Best time to visit Norway: month by month',
      descrizione:
        'Best time to visit Norway: June-August for Lofoten, the fjords and the midnight sun, late September-March for the northern lights in Tromsø. By month, flights.',
      lead:
        'The best time to visit Norway depends on what you want: June to August for Lofoten, the fjords and the midnight sun; late September to late March for the northern lights in Tromsø. April is the month to avoid in the north, between the end of the aurora season and the melting snow.',
      corpo: `Norway has two good seasons, at opposite ends of the year. **June, July and August** are the months for Lofoten, the fjords and hiking, with highs of 13-16 °C in the north and light that never ends. **Late September to late March** is northern lights season, with Tromsø as the base, the cold and, from late November to mid-January, the polar night. I have been in both: in Lofoten from 6 to 13 July 2025, with the midnight sun but cold and wind even in high summer, and in Tromsø in late January 2026, in the dark of the polar night, where, after Abisko, I saw the aurora move across the sky again.

## When is the best time to visit Norway?

It depends on the area and what you want to see:

- **Lofoten:** June to August, for hiking, beaches and the roads between the fjords. The midnight sun lasts from 28 May to 14 July.
- **Tromsø and the northern lights:** late September to late March. In summer, from 20 May to 22 July, there is the midnight sun, and no aurora.
- **The western fjords (Geiranger, Trollstigen):** May to September. The Trollstigen road usually opens in mid-May and closes between October and November, depending on snow.
- **Oslo:** May to September, with long days.

For a first summer trip **July** is the safest month; for the aurora, **February and March** combine darkness, snow and slightly longer days.

## Northern Norway weather by month

Average temperatures for the north, between Tromsø and Lofoten: Oslo and the south are warmer in summer, the interior colder in winter.

| Month | High/low | Rain | Verdict | Good to know |
|---|---|---|---|---|
| January | -1/-5 °C | high | good | polar night in Tromsø until mid-month; aurora on clear nights |
| February | -1/-6 °C | medium | good | dark and snowy, the daylight grows again |
| March | 1/-4 °C | medium | good | last good month for the aurora |
| April | 4/-2 °C | medium | not advised | aurora season ends, snow starts melting |
| May | 9/2 °C | medium | good | midnight sun in Tromsø from 20 May |
| June | 13/6 °C | medium | ideal | midnight sun; priciest flights to Tromsø |
| July | 16/9 °C | medium | ideal | peak season in Lofoten; cold and windy even in summer |
| August | 15/8 °C | medium | ideal | still summer, the midnight sun is over |
| September | 11/5 °C | high | good | aurora returns from late in the month |
| October | 5/1 °C | high | good | aurora season, lots of rain |
| November | 2/-2 °C | medium | good | polar night in Tromsø from late in the month |
| December | 0/-4 °C | high | good | polar night: the sun never rises |

## Summer: Lofoten and the midnight sun

**From June to August** [Lofoten](/destinazioni/norvegia/svolvaer) is at its best: you hike the Reinebringen above [Reine](/destinazioni/norvegia/reine), drive between fjords and mountains, and sleep in fishermen's rorbu in [Henningsvær](/destinazioni/norvegia/henningsvaer) or Nusfjord. In July the midnight sun never sets: it stays low on the horizon and the day never really ends. Do not expect a warm summer, though. When I was there it was cold, windy especially on the beaches and exposed trails, and even in Oslo, at the Opera bar, a hot tea was welcome in July. The whole route is in the [Lofoten in 7 days](/viaggi/lofoten-estate-2025) trip. July is high season: cars, accommodation and ferry spaces need booking early.

## Winter: the aurora and the polar night in Tromsø

**From late September to late March** the northern lights appear in the north on clear nights. [Tromsø](/destinazioni/norvegia/tromso) is the easiest base: an airport a few kilometres from the centre and plenty of tours every evening to chase clear skies. **From late November to mid-January** there is the polar night: the sun does not rise, and most of the day is dark, with a little light only around noon. I was there in January: you felt the cold as soon as you stepped off the plane, and we went chasing the aurora twice by minibus, the first time just outside town, the second almost to Sweden. The trip is [Tromsø: the Arctic capital](/viaggi/tromso), and how to choose between Tromsø, Abisko and Iceland is in the [northern lights](/consigli/aurora-boreale-dove-quando) guide. Between November and March, evening tours should be booked a few days ahead.

## April, May and autumn: the in-between months

**April** is the worst month in the north: the nights are too light for the aurora, and the melting snow leaves trails and roads muddy. **May** is already better: the light returns, and from 20 May Tromsø has the midnight sun. **September and October** are rainy, but from late September the aurora is back, and the summer crowds have gone.

## The western fjords

The great fjords of the south-west, like the Geirangerfjord, are best visited **from May to September**. Mountain roads open when the snow allows: Trollstigen, the most famous hairpin road, usually from mid-May to October or November (in 2026 it opened on 27 April). I have not been there: for a comparison between northern Norway and Iceland, see [Iceland or Norway](/consigli/islanda-o-norvegia).

## When is Norway cheapest?

According to KAYAK data, for **Tromsø** the cheapest month is **January** (median around €291 return from Italy), the dearest are **June** (about €469) and **August** (about €431); easyJet and Wizz Air fly direct. For Norway in general the cheapest month is **May** (about €234), the dearest July and February. The full budget is in the guide to [how much a trip to Norway costs](/consigli/quanto-costa-un-viaggio-in-norvegia).

## Frequently asked questions

**What is the best month to visit Norway?**
July for Lofoten and the fjords, with the midnight sun and open trails; February and March for the northern lights in Tromsø.

**When can you see the northern lights in Norway?**
From late September to late March, at night, with clear skies, in the north: Tromsø, Lofoten and Lyngen. In summer you cannot see them, because it is always daylight.

**When is the midnight sun in Norway?**
In Tromsø from 20 May to 22 July, in Lofoten from 28 May to 14 July, in Bodø from 4 June to 8 July.

**When is the best time to visit Lofoten?**
June to August for hiking and beaches; July is the safest month but also the busiest. Even in summer it is cold and windy.

**Is Norway very cold in winter?**
In the north, yes: in Tromsø January averages are between -1 and -5 °C, with wind and snow. You need thermal layers, warm shoes and ice grips for the frozen pavements.

**When is the best time to see the fjords?**
May to September, when mountain roads like Trollstigen are open.

For month-by-month ideas, see the guides to where to travel in [January](/consigli/dove-andare-a-gennaio), [February](/consigli/dove-andare-a-febbraio) and [July](/consigli/dove-andare-a-luglio). Every stop, from [Oslo](/destinazioni/norvegia/oslo) to [Bodø](/destinazioni/norvegia/bodo), is on the [Norway](/destinazioni/norvegia) page.`,
    },
    es: {
      titolo: 'Cuándo viajar a Noruega: Lofoten, fiordos, Tromsø, auroras y sol de medianoche',
      titoloSeo: 'Cuándo viajar a Noruega: la mejor época',
      descrizione:
        'Cuándo viajar a Noruega: junio-agosto para las Lofoten, los fiordos y el sol de medianoche, de finales de septiembre a marzo para la aurora en Tromsø. Mes a mes.',
      lead:
        'La mejor época para viajar a Noruega depende de lo que busques: de junio a agosto para las Lofoten, los fiordos y el sol de medianoche; de finales de septiembre a finales de marzo para la aurora boreal en Tromsø. Abril es el mes que hay que evitar en el norte, entre el final de las auroras y la nieve que se derrite.',
      corpo: `Noruega tiene dos buenas temporadas, opuestas. **Junio, julio y agosto** son los meses de las Lofoten, los fiordos y el senderismo, con máximas de 13 a 16 °C en el norte y una luz que no se acaba nunca. **De finales de septiembre a finales de marzo** es la temporada de la aurora boreal, con Tromsø como base, el frío y, entre finales de noviembre y mediados de enero, la noche polar. Yo he estado en las dos: en las Lofoten del 6 al 13 de julio de 2025, con el sol de medianoche pero frío y viento incluso en pleno verano, y en Tromsø a finales de enero de 2026, en la oscuridad de la noche polar, donde, después de Abisko, volví a ver la aurora moverse en el cielo.

## ¿Cuál es la mejor época para viajar a Noruega?

Depende de la zona y de lo que quieras ver:

- **Lofoten:** de junio a agosto, para el senderismo, las playas y las carreteras entre fiordos. El sol de medianoche va del 28 de mayo al 14 de julio.
- **Tromsø y la aurora:** de finales de septiembre a finales de marzo. En verano, del 20 de mayo al 22 de julio, hay sol de medianoche, y la aurora no se ve.
- **Fiordos del oeste (Geiranger, Trollstigen):** de mayo a septiembre. La carretera de Trollstigen suele abrir a mediados de mayo y cierra entre octubre y noviembre, según la nieve.
- **Oslo:** de mayo a septiembre, con los días largos.

Para un primer viaje en verano **julio** es el mes más seguro; para la aurora, **febrero y marzo** reúnen oscuridad, nieve y días algo más largos.

## El clima del norte de Noruega mes a mes

Temperaturas medias del norte, entre Tromsø y las Lofoten: Oslo y el sur son más cálidos en verano, el interior más frío en invierno.

| Mes | Máx/mín | Lluvia | Valoración | A tener en cuenta |
|---|---|---|---|---|
| Enero | -1/-5 °C | mucha | bueno | noche polar en Tromsø hasta mitad de mes; aurora en noches despejadas |
| Febrero | -1/-6 °C | media | bueno | oscuridad y nieve, la luz vuelve a alargarse |
| Marzo | 1/-4 °C | media | bueno | último mes bueno para la aurora |
| Abril | 4/-2 °C | media | no recomendado | termina la temporada de auroras, la nieve se derrite |
| Mayo | 9/2 °C | media | bueno | sol de medianoche en Tromsø desde el 20 de mayo |
| Junio | 13/6 °C | media | ideal | sol de medianoche; vuelos a Tromsø más caros del año |
| Julio | 16/9 °C | media | ideal | temporada alta en las Lofoten; frío y viento incluso en verano |
| Agosto | 15/8 °C | media | ideal | todavía verano, ya sin sol de medianoche |
| Septiembre | 11/5 °C | mucha | bueno | a finales de mes vuelve la aurora |
| Octubre | 5/1 °C | mucha | bueno | temporada de auroras, mucha lluvia |
| Noviembre | 2/-2 °C | media | bueno | noche polar en Tromsø desde finales de mes |
| Diciembre | 0/-4 °C | mucha | bueno | noche polar: el sol no sale |

## El verano: Lofoten y sol de medianoche

**De junio a agosto** las [Lofoten](/destinazioni/norvegia/svolvaer) están en su mejor momento: se sube al Reinebringen sobre [Reine](/destinazioni/norvegia/reine), se conduce entre fiordos y montañas, se duerme en los rorbu de pescadores en [Henningsvær](/destinazioni/norvegia/henningsvaer) o en Nusfjord. En julio el sol de medianoche no se pone: se queda bajo en el horizonte y el día nunca termina del todo. Pero no esperes un verano caluroso. Cuando estuve yo hacía frío, con viento sobre todo en las playas y en los senderos expuestos, y ya en Oslo, en el bar de la Ópera, un té caliente venía muy bien, incluso en julio. Toda la ruta está en el viaje [Lofoten en 7 días](/viaggi/lofoten-estate-2025). Julio es temporada alta: coche, alojamiento y plazas en los ferris se reservan pronto.

## El invierno: aurora y noche polar en Tromsø

**De finales de septiembre a finales de marzo** en el norte, en las noches despejadas, se ve la aurora boreal. [Tromsø](/destinazioni/norvegia/tromso) es la base más cómoda: aeropuerto a pocos kilómetros del centro y muchas salidas cada noche para perseguir el cielo despejado. **De finales de noviembre a mediados de enero** hay noche polar: el sol no sale, y gran parte del día está oscuro, con algo de luz solo hacia el mediodía. Yo estuve en enero: el frío se notaba nada más bajar del avión, y buscamos la aurora dos veces en minibús, la primera justo a las afueras, la segunda casi hasta Suecia. El viaje es [Tromsø: la capital ártica](/viaggi/tromso), y cómo elegir entre Tromsø, Abisko e Islandia está en la guía de la [aurora boreal](/consigli/aurora-boreale-dove-quando). Entre noviembre y marzo las excursiones nocturnas se reservan con unos días de antelación.

## Abril, mayo y el otoño: los meses de transición

**Abril** es el peor mes en el norte: las noches son demasiado claras para la aurora, y la nieve que se derrite deja senderos y carreteras embarrados. **Mayo** ya es mejor: vuelve la luz, y desde el 20 de mayo en Tromsø hay sol de medianoche. **Septiembre y octubre** son lluviosos, pero desde finales de septiembre vuelve la aurora, y la gente del verano se ha ido.

## Los fiordos del oeste

Los grandes fiordos del suroeste, como el Geirangerfjord, se visitan **de mayo a septiembre**. Las carreteras de montaña abren cuando la nieve lo permite: Trollstigen, la carretera de curvas más famosa, suele estar abierta de mediados de mayo a octubre o noviembre (en 2026 abrió el 27 de abril). Allí no he estado: para comparar el norte de Noruega con Islandia está la guía [Islandia o Noruega](/consigli/islanda-o-norvegia).

## ¿Cuándo es más barato viajar a Noruega?

Según los datos de KAYAK, para **Tromsø** el mes más barato es **enero** (mediana de unos 291 € ida y vuelta desde Italia), los más caros **junio** (unos 469 €) y **agosto** (unos 431 €); hay vuelos directos de easyJet y Wizz Air. Para Noruega en general el mes más barato es **mayo** (unos 234 €), los más caros julio y febrero. El presupuesto completo está en la guía de [cuánto cuesta un viaje a Noruega](/consigli/quanto-costa-un-viaggio-in-norvegia).

## Preguntas frecuentes

**¿Cuál es el mejor mes para viajar a Noruega?**
Julio para las Lofoten y los fiordos, con sol de medianoche y senderos abiertos; febrero y marzo para la aurora en Tromsø.

**¿Cuándo se ve la aurora boreal en Noruega?**
De finales de septiembre a finales de marzo, de noche, con el cielo despejado, en el norte: Tromsø, las Lofoten y Lyngen. En verano no se ve, porque siempre es de día.

**¿Cuándo hay sol de medianoche en Noruega?**
En Tromsø del 20 de mayo al 22 de julio, en las Lofoten del 28 de mayo al 14 de julio, en Bodø del 4 de junio al 8 de julio.

**¿Cuándo ir a las Lofoten?**
De junio a agosto para el senderismo y las playas; julio es el mes más seguro pero también el más lleno. Incluso en verano hace frío y viento.

**¿Hace mucho frío en Noruega en invierno?**
En el norte sí: en Tromsø las medias de enero están entre -1 y -5 °C, con viento y nieve. Hacen falta capas térmicas, calzado de abrigo y crampones ligeros para las aceras heladas.

**¿Cuándo ir a ver los fiordos?**
De mayo a septiembre, cuando las carreteras de montaña como Trollstigen están abiertas.

Para ideas mes a mes están las guías de dónde viajar en [enero](/consigli/dove-andare-a-gennaio), [febrero](/consigli/dove-andare-a-febbraio) y [julio](/consigli/dove-andare-a-luglio). Todas las etapas, de [Oslo](/destinazioni/norvegia/oslo) a [Bodø](/destinazioni/norvegia/bodo), están en la página de [Noruega](/destinazioni/norvegia).`,
    },
  },
}
