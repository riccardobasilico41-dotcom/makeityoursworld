import type { Consiglio } from './tipi'

/*
 * Note di redazione (non visibili). Verifica: 29 dicembre 2026.
 *
 * Parole chiave: it «quando andare in Costa Rica», «periodo migliore per andare in Costa Rica»,
 * «Costa Rica mese per mese», «Costa Rica ad agosto»; en «best time to visit Costa Rica», «when to
 * visit Costa Rica», «Costa Rica weather by month»; es «cuándo viajar a Costa Rica», «mejor época
 * para viajar a Costa Rica».
 *
 * Dati del sito: src/content/paesi-mesi/costa-rica.ts (voti, temperature e pioggia della Valle
 * Centrale; veranillo a luglio; Pacifico piovoso e Caraibi più asciutti a settembre; ottobre il mese
 * più piovoso in valle e sul Pacifico; Natale pieno); src/content/paesi/costa-rica.ts (stagione
 * secca dicembre-aprile su altopiano e Pacifico, tempeste tropicali giugno-novembre, Caraibi con
 * un ciclo proprio, Natale e Semana Santa come picchi interni); viaggio costa-rica-itinerario
 * (balene a Uvita luglio-ottobre con picco agosto-settembre e dicembre-marzo con picco
 * gennaio-febbraio; tartarughe a Tortuguero di solito luglio-ottobre). Prima persona solo dal
 * viaggio: Rick c'è stato dal 16 al 28 novembre 2024 con amici, niente balene a Uvita né
 * tartarughe a Tortuguero, «per il resto del paese resta un buon periodo».
 *
 * Fonti dei fatti non personali:
 * - Pasqua 2027 il 28 marzo (Settimana Santa 21-28 marzo).
 * - Voli Milano-San José: KAYAK, aggiornato 26/12/2026, giugno il mese più economico (891 €), agosto il
 *   più caro (1.380 €) https://www.kayak.it/voli/Milano-MIL/San-Jose-SJO
 * Nessun altro dato esterno: le date della nidificazione delle tartarughe variano per specie e
 * operatore (siti di prenotazione discordanti), lasciate come «di solito tra luglio e ottobre».
 */
export const consiglioQuandoCostaRica: Consiglio = {
  slug: 'quando-andare-in-costa-rica',
  aggiornato: '2026-12-29',
  immagine: '/images/costa-rica/uvita-tramonto-riccardo.jpg',
  imageAlt: {
    it: 'Tramonto sulla spiaggia di Uvita, con il cielo arancione e viola pieno di nuvole e poche persone sulla sabbia bagnata',
    en: 'Sunset on the beach at Uvita, with an orange and purple sky full of clouds and a few people on the wet sand',
    es: 'Atardecer en la playa de Uvita, con el cielo naranja y violeta lleno de nubes y algunas personas en la arena mojada',
  },
  viaggi: ['costa-rica-itinerario'],
  testi: {
    it: {
      titolo: 'Quando andare in Costa Rica: mesi migliori, piogge, balene e tartarughe',
      titoloSeo: 'Quando andare in Costa Rica: il periodo migliore',
      descrizione:
        'Quando andare in Costa Rica: da dicembre ad aprile la stagione secca, piogge da maggio a novembre, balene a Uvita, tartarughe a Tortuguero e Caraibi. Mese per mese.',
      lead:
        "Il periodo migliore per andare in Costa Rica è la stagione secca, da dicembre ad aprile: meno pioggia sulla Valle Centrale e sul Pacifico, sentieri asciutti, mare calmo. Da maggio a novembre piove di più, ma è la stagione delle balene e delle tartarughe.",
      corpo: `Per un primo giro, dalla Valle Centrale al vulcano Arenal, Monteverde e la costa del Pacifico, i mesi migliori sono **da dicembre ad aprile**, la stagione secca. **Da maggio a novembre** è la stagione verde, con piogge quasi ogni giorno, e **ottobre** è il mese più piovoso in valle e sul Pacifico. La costa dei Caraibi, da Cahuita a Tortuguero, segue un ciclo suo, e a settembre è spesso più asciutta del Pacifico. Il clima resta tropicale tutto l'anno, caldo e umido. Io in Costa Rica sono stato a fine novembre 2024, tredici giorni dal Caribe al Pacifico: qui metto insieme quello che ho visto con i dati del sito.

## Qual è il periodo migliore per andare in Costa Rica?

Dipende da cosa si cerca:

- **Vulcani, foresta e Pacifico:** da dicembre ad aprile, nella stagione secca.
- **Balene a Uvita:** da luglio a ottobre, con il picco ad agosto e settembre, e da dicembre a marzo, con il picco a gennaio e febbraio.
- **Tartarughe a Tortuguero:** di solito tra luglio e ottobre; conviene chiedere in loco.
- **Costa caraibica:** a settembre è spesso più asciutta, mentre il Pacifico è molto piovoso.

Se il viaggio è il primo, **gennaio, febbraio e marzo** mettono d'accordo quasi tutto: stagione secca e balene a Uvita, senza i prezzi di Natale.

## Il Costa Rica mese per mese

Temperature medie di San José, nella Valle Centrale: sulle coste fa più caldo, a Monteverde più fresco.

| Mese | Max/min | Pioggia | Giudizio | Da sapere |
|---|---|---|---|---|
| Gennaio | 28/19 °C | poca | ideale | stagione secca; balene a Uvita |
| Febbraio | 29/19 °C | poca | ideale | balene a Uvita, picco della stagione |
| Marzo | 30/19 °C | poca | ideale | Settimana Santa (21-28 marzo 2027): tutto pieno |
| Aprile | 30/19 °C | media | ideale | fine della stagione secca |
| Maggio | 29/19 °C | molta | buono | iniziano le piogge |
| Giugno | 28/19 °C | molta | buono | stagione verde, prezzi più bassi |
| Luglio | 28/19 °C | molta | buono | «veranillo», pausa delle piogge; balene e tartarughe |
| Agosto | 28/19 °C | molta | buono | picco delle balene a Uvita; tartarughe a Tortuguero |
| Settembre | 28/18 °C | molta | buono | Pacifico molto piovoso; Caraibi più asciutti |
| Ottobre | 27/19 °C | molta | sconsigliato | il mese più piovoso in valle e sul Pacifico |
| Novembre | 27/18 °C | media | buono | le piogge calano; né balene né tartarughe |
| Dicembre | 28/18 °C | poca | ideale | Natale e Capodanno: tutto pieno, prezzi alti |

## Stagione secca e stagione verde

**Da dicembre ad aprile** la Valle Centrale e la costa del Pacifico, Guanacaste, Manuel Antonio e Uvita, sono nella stagione secca: è il periodo migliore per i trekking e le attività all'aperto. Tra Natale e Capodanno e nella Settimana Santa, però, viaggiano anche i costaricani: prezzi alti e strutture piene, da prenotare con largo anticipo.

**Da maggio a novembre** è la stagione verde. Piove spesso, e tra giugno e novembre possono arrivare tempeste tropicali, con allagamenti, frane e strade interrotte. A **luglio** c'è di solito una pausa, il **veranillo**, con qualche settimana più asciutta. **Ottobre** è il mese da evitare sul Pacifico e in valle.

In Costa Rica conviene comunque lasciare margine: con la pioggia, il traffico e le strade di montagna Google Maps non è affidabile per i tempi reali, e l'itinerario può cambiare.

## Le balene a Uvita

A Uvita, sul Pacifico, le megattere passano in **due stagioni**: da **luglio a ottobre**, con il picco ad agosto e settembre, e da **dicembre a marzo**, con il picco a gennaio e febbraio. Novembre sta in mezzo, e infatti noi a fine novembre le balene non le abbiamo viste: non era il periodo. L'uscita in barca dura tre ore e mezza, quattro. Uvita e il Parco Marino Ballena sono nella pagina di [Uvita](/destinazioni/costa-rica/uvita).

## Le tartarughe a Tortuguero

A [Tortuguero](/destinazioni/costa-rica/tortuguero), sulla costa caraibica, la nidificazione delle tartarughe si vede **di solito tra luglio e ottobre**, con un'escursione serale guidata. Le date cambiano di anno in anno e secondo la specie: conviene chiedere in loco. Anche qui, a fine novembre, non era la stagione e non le abbiamo viste. A Tortuguero si arriva solo in barca, e i canali in mezzo alla foresta ricordano tantissimo l'Amazzonia.

## La costa dei Caraibi

Cahuita, [Puerto Viejo](/destinazioni/costa-rica/puerto-viejo) e Tortuguero hanno un clima a parte: può piovere in qualsiasi mese, ma a **settembre**, quando il Pacifico è sotto la pioggia, è spesso più asciutta. Per un viaggio a settembre si può quindi spostare il peso sul Caribe. A Cahuita, con la guida, abbiamo visto lo squalo nutrice, le razze, i bradipi e scimmiette di ogni tipo.

## Il mio viaggio a novembre

Siamo andati dal 16 al 28 novembre 2024, con un gruppetto di amici e un van con autista, da San José a Puerto Viejo, Tortuguero, Sarapiquí, Arenal, Monteverde, Uvita e il Corcovado. Le balene e le tartarughe non erano in stagione, ma per il resto del paese novembre resta un buon periodo. Tutto il giro, giorno per giorno, è nel viaggio [Costa Rica in due settimane](/viaggi/costa-rica-itinerario).

## Quando costa meno andare in Costa Rica?

I periodi più cari sono **Natale e Capodanno** e la **Settimana Santa**, quando viaggiano anche i costaricani; dall'Italia il volo costa di più ad agosto. Costa meno la **stagione verde**, da maggio a novembre: per i voli da Milano a San José il mese più economico è giugno. Il budget giorno per giorno è nella guida a [quanto costa un viaggio in Costa Rica](/consigli/quanto-costa-un-viaggio-in-costa-rica).

## Domande frequenti

**Qual è il mese migliore per andare in Costa Rica?**
Febbraio e marzo: stagione secca, balene a Uvita e prezzi più bassi che a Natale. Attenzione alla Settimana Santa, a fine marzo nel 2027.

**Quando non andare in Costa Rica?**
A ottobre, il mese più piovoso in valle e sul Pacifico.

**Si può andare in Costa Rica ad agosto?**
Sì: piove spesso, ma è il picco delle balene a Uvita e la stagione delle tartarughe a Tortuguero. Il volo dall'Italia ad agosto è il più caro dell'anno.

**Quando si vedono le balene in Costa Rica?**
A Uvita da luglio a ottobre, con il picco ad agosto e settembre, e da dicembre a marzo, con il picco a gennaio e febbraio. A novembre è difficile.

**Quando si vedono le tartarughe a Tortuguero?**
Di solito tra luglio e ottobre, con un'escursione serale guidata. Le date esatte vanno chieste in loco.

**Com'è il tempo in Costa Rica a novembre?**
Le piogge calano verso la fine del mese e la stagione secca è vicina. Io ci sono stato a fine novembre: buon periodo per il paese, ma niente balene né tartarughe.

Per scegliere tra Costa Rica e Messico c'è il [confronto tra i due Paesi](/consigli/messico-o-costa-rica); per le idee mese per mese, le guide su dove andare a [dicembre](/consigli/dove-andare-a-dicembre), [febbraio](/consigli/dove-andare-a-febbraio) e [agosto](/consigli/dove-andare-ad-agosto). Tutte le tappe, da [Arenal](/destinazioni/costa-rica/arenal) a [Monteverde](/destinazioni/costa-rica/monteverde) e [Manuel Antonio](/destinazioni/costa-rica/manuel-antonio), sono nella pagina del [Costa Rica](/destinazioni/costa-rica).`,
    },
    en: {
      titolo: 'Best time to visit Costa Rica: months, rain, whales and turtles',
      titoloSeo: 'Best time to visit Costa Rica: month by month',
      descrizione:
        'The best time to visit Costa Rica: December to April for the dry season, rain May to November, whales at Uvita, turtles at Tortuguero and the Caribbean. By month.',
      lead:
        'The best time to visit Costa Rica is the dry season, from December to April: less rain in the Central Valley and on the Pacific, dry trails, a calm sea. From May to November it rains more, but it is whale and turtle season.',
      corpo: `For a first trip, from the Central Valley to Arenal Volcano, Monteverde and the Pacific coast, the best months are **December to April**, the dry season. **From May to November** is the green season, with rain almost every day, and **October** is the wettest month in the valley and on the Pacific. The Caribbean coast, from Cahuita to Tortuguero, has a cycle of its own, and in September it is often drier than the Pacific. The climate stays tropical all year, hot and humid. I was in Costa Rica in late November 2024, thirteen days from the Caribbean to the Pacific: this guide puts together what I saw with the data on this site.

## When is the best time to visit Costa Rica?

It depends on what you are after:

- **Volcanoes, forest and the Pacific:** December to April, in the dry season.
- **Whales at Uvita:** July to October, peaking in August and September, and December to March, peaking in January and February.
- **Turtles at Tortuguero:** usually between July and October; ask locally.
- **Caribbean coast:** often drier in September, while the Pacific is very wet.

For a first trip, **January, February and March** suit almost everything: dry season and whales at Uvita, without Christmas prices.

## Costa Rica weather by month

Average temperatures for San José, in the Central Valley: the coasts are hotter, Monteverde cooler.

| Month | High/low | Rain | Verdict | Good to know |
|---|---|---|---|---|
| January | 28/19 °C | low | ideal | dry season; whales at Uvita |
| February | 29/19 °C | low | ideal | whales at Uvita, peak of the season |
| March | 30/19 °C | low | ideal | Holy Week (21-28 March 2027): everything full |
| April | 30/19 °C | medium | ideal | end of the dry season |
| May | 29/19 °C | high | good | the rains begin |
| June | 28/19 °C | high | good | green season, lower prices |
| July | 28/19 °C | high | good | "veranillo", a break in the rains; whales and turtles |
| August | 28/19 °C | high | good | whale peak at Uvita; turtles at Tortuguero |
| September | 28/18 °C | high | good | very wet Pacific; drier Caribbean |
| October | 27/19 °C | high | not advised | the wettest month in the valley and on the Pacific |
| November | 27/18 °C | medium | good | rain eases; no whales or turtles |
| December | 28/18 °C | low | ideal | Christmas and New Year: everything full, high prices |

## Dry season and green season

**From December to April** the Central Valley and the Pacific coast, Guanacaste, Manuel Antonio and Uvita, are in the dry season: the best time for hiking and outdoor activities. Over Christmas and New Year and in Holy Week, though, Costa Ricans travel too: high prices and full hotels, to be booked well ahead.

**From May to November** is the green season. It rains often, and between June and November tropical storms can bring flooding, landslides and closed roads. In **July** there is usually a break, the **veranillo**, with a few drier weeks. **October** is the month to avoid on the Pacific and in the valley.

In Costa Rica it pays to leave slack anyway: with rain, traffic and mountain roads, Google Maps is not reliable for real journey times, and the route can change.

## Whales at Uvita

At Uvita, on the Pacific, humpback whales pass in **two seasons**: from **July to October**, peaking in August and September, and from **December to March**, peaking in January and February. November falls in between, and indeed in late November we did not see any whales: it was not the season. The boat trip lasts three and a half to four hours. Uvita and Marino Ballena National Park are on the [Uvita](/destinazioni/costa-rica/uvita) page.

## Turtles at Tortuguero

At [Tortuguero](/destinazioni/costa-rica/tortuguero), on the Caribbean coast, turtle nesting can **usually be seen between July and October**, on a guided evening outing. Dates vary from year to year and by species: ask locally. Here too, in late November, it was not the season and we did not see them. You can only reach Tortuguero by boat, and the canals through the forest look very much like the Amazon.

## The Caribbean coast

Cahuita, [Puerto Viejo](/destinazioni/costa-rica/puerto-viejo) and Tortuguero have a climate of their own: it can rain in any month, but in **September**, when the Pacific is under the rain, it is often drier. For a September trip you can shift the weight to the Caribbean side. In Cahuita, with a guide, we saw a nurse shark, rays, sloths and all kinds of monkeys.

## My trip in November

We went from 16 to 28 November 2024, with a small group of friends and a van with a driver, from San José to Puerto Viejo, Tortuguero, Sarapiquí, Arenal, Monteverde, Uvita and Corcovado. Whales and turtles were out of season, but for the rest of the country November is still a good time. The whole route, day by day, is in the [Costa Rica in two weeks](/viaggi/costa-rica-itinerario) trip.

## When is Costa Rica cheapest?

The priciest periods are **Christmas and New Year** and **Holy Week**, when Costa Ricans travel too; from Italy flights cost most in August. The **green season**, May to November, costs less: for flights from Milan to San José the cheapest month is June. The day-by-day budget is in the guide to [how much a trip to Costa Rica costs](/consigli/quanto-costa-un-viaggio-in-costa-rica).

## Frequently asked questions

**What is the best month to visit Costa Rica?**
February and March: dry season, whales at Uvita and lower prices than at Christmas. Watch out for Holy Week, at the end of March in 2027.

**When should you not go to Costa Rica?**
In October, the wettest month in the valley and on the Pacific.

**Can you visit Costa Rica in August?**
Yes: it rains often, but it is peak whale season at Uvita and turtle season at Tortuguero. Flights from Italy are at their most expensive in August.

**When can you see whales in Costa Rica?**
At Uvita from July to October, peaking in August and September, and from December to March, peaking in January and February. November is difficult.

**When can you see turtles at Tortuguero?**
Usually between July and October, on a guided evening outing. Ask locally for the exact dates.

**What is the weather like in Costa Rica in November?**
The rains ease towards the end of the month and the dry season is near. I was there in late November: a good time for the country, but no whales or turtles.

To choose between Costa Rica and Mexico, see the [comparison of the two](/consigli/messico-o-costa-rica); for month-by-month ideas, the guides to where to travel in [December](/consigli/dove-andare-a-dicembre), [February](/consigli/dove-andare-a-febbraio) and [August](/consigli/dove-andare-ad-agosto). Every stop, from [Arenal](/destinazioni/costa-rica/arenal) to [Monteverde](/destinazioni/costa-rica/monteverde) and [Manuel Antonio](/destinazioni/costa-rica/manuel-antonio), is on the [Costa Rica](/destinazioni/costa-rica) page.`,
    },
    es: {
      titolo: 'Cuándo viajar a Costa Rica: mejores meses, lluvias, ballenas y tortugas',
      titoloSeo: 'Cuándo viajar a Costa Rica: la mejor época',
      descrizione:
        'Cuándo viajar a Costa Rica: de diciembre a abril la temporada seca, lluvias de mayo a noviembre, ballenas en Uvita, tortugas en Tortuguero y el Caribe. Mes a mes.',
      lead:
        'La mejor época para viajar a Costa Rica es la temporada seca, de diciembre a abril: menos lluvia en el Valle Central y el Pacífico, senderos secos y mar en calma. De mayo a noviembre llueve más, pero es la temporada de ballenas y tortugas.',
      corpo: `Para un primer viaje, del Valle Central al volcán Arenal, Monteverde y la costa del Pacífico, los mejores meses son **de diciembre a abril**, la temporada seca. **De mayo a noviembre** es la temporada verde, con lluvia casi todos los días, y **octubre** es el mes más lluvioso en el valle y en el Pacífico. La costa del Caribe, de Cahuita a Tortuguero, sigue su propio ciclo, y en septiembre suele estar más seca que el Pacífico. El clima es tropical todo el año, cálido y húmedo. Yo estuve en Costa Rica a finales de noviembre de 2024, trece días del Caribe al Pacífico: aquí junto lo que vi con los datos de la web.

## ¿Cuál es la mejor época para viajar a Costa Rica?

Depende de lo que busques:

- **Volcanes, bosque y Pacífico:** de diciembre a abril, en la temporada seca.
- **Ballenas en Uvita:** de julio a octubre, con el pico en agosto y septiembre, y de diciembre a marzo, con el pico en enero y febrero.
- **Tortugas en Tortuguero:** normalmente entre julio y octubre; conviene preguntar allí.
- **Costa del Caribe:** en septiembre suele estar más seca, mientras el Pacífico está muy lluvioso.

Para un primer viaje, **enero, febrero y marzo** encajan con casi todo: temporada seca y ballenas en Uvita, sin los precios de Navidad.

## El clima de Costa Rica mes a mes

Temperaturas medias de San José, en el Valle Central: en las costas hace más calor, en Monteverde más fresco.

| Mes | Máx/mín | Lluvia | Valoración | A tener en cuenta |
|---|---|---|---|---|
| Enero | 28/19 °C | poca | ideal | temporada seca; ballenas en Uvita |
| Febrero | 29/19 °C | poca | ideal | ballenas en Uvita, pico de la temporada |
| Marzo | 30/19 °C | poca | ideal | Semana Santa (21-28 de marzo de 2027): todo lleno |
| Abril | 30/19 °C | media | ideal | final de la temporada seca |
| Mayo | 29/19 °C | mucha | bueno | empiezan las lluvias |
| Junio | 28/19 °C | mucha | bueno | temporada verde, precios más bajos |
| Julio | 28/19 °C | mucha | bueno | «veranillo», pausa de lluvias; ballenas y tortugas |
| Agosto | 28/19 °C | mucha | bueno | pico de ballenas en Uvita; tortugas en Tortuguero |
| Septiembre | 28/18 °C | mucha | bueno | Pacífico muy lluvioso; Caribe más seco |
| Octubre | 27/19 °C | mucha | no recomendado | el mes más lluvioso en el valle y el Pacífico |
| Noviembre | 27/18 °C | media | bueno | bajan las lluvias; ni ballenas ni tortugas |
| Diciembre | 28/18 °C | poca | ideal | Navidad y Año Nuevo: todo lleno, precios altos |

## Temporada seca y temporada verde

**De diciembre a abril** el Valle Central y la costa del Pacífico, Guanacaste, Manuel Antonio y Uvita, están en temporada seca: es la mejor época para el senderismo y las actividades al aire libre. Entre Navidad y Año Nuevo y en Semana Santa, eso sí, también viajan los costarricenses: precios altos y alojamientos llenos, hay que reservar con mucha antelación.

**De mayo a noviembre** es la temporada verde. Llueve a menudo, y entre junio y noviembre pueden llegar tormentas tropicales, con inundaciones, deslizamientos y carreteras cortadas. En **julio** suele haber una pausa, el **veranillo**, con algunas semanas más secas. **Octubre** es el mes que hay que evitar en el Pacífico y en el valle.

En Costa Rica conviene dejar margen de todas formas: con lluvia, tráfico y carreteras de montaña, Google Maps no es fiable para los tiempos reales, y el itinerario puede cambiar.

## Las ballenas en Uvita

En Uvita, en el Pacífico, las ballenas jorobadas pasan en **dos temporadas**: de **julio a octubre**, con el pico en agosto y septiembre, y de **diciembre a marzo**, con el pico en enero y febrero. Noviembre queda en medio, y de hecho a finales de noviembre no vimos ballenas: no era la época. La salida en barco dura tres horas y media o cuatro. Uvita y el Parque Marino Ballena están en la página de [Uvita](/destinazioni/costa-rica/uvita).

## Las tortugas en Tortuguero

En [Tortuguero](/destinazioni/costa-rica/tortuguero), en la costa caribeña, el desove de las tortugas se ve **normalmente entre julio y octubre**, con una salida nocturna guiada. Las fechas cambian cada año y según la especie: conviene preguntar allí. También aquí, a finales de noviembre, no era la temporada y no las vimos. A Tortuguero solo se llega en barca, y los canales entre la selva se parecen muchísimo a la Amazonía.

## La costa del Caribe

Cahuita, [Puerto Viejo](/destinazioni/costa-rica/puerto-viejo) y Tortuguero tienen su propio clima: puede llover cualquier mes, pero en **septiembre**, cuando el Pacífico está bajo la lluvia, suele estar más seca. Para un viaje en septiembre se puede dar más peso al Caribe. En Cahuita, con el guía, vimos el tiburón nodriza, las rayas, los perezosos y monos de todo tipo.

## Mi viaje en noviembre

Fuimos del 16 al 28 de noviembre de 2024, con un grupo de amigos y una furgoneta con chófer, de San José a Puerto Viejo, Tortuguero, Sarapiquí, Arenal, Monteverde, Uvita y el Corcovado. Las ballenas y las tortugas no estaban en temporada, pero para el resto del país noviembre sigue siendo una buena época. Toda la ruta, día a día, está en el viaje [Costa Rica en dos semanas](/viaggi/costa-rica-itinerario).

## ¿Cuándo es más barato viajar a Costa Rica?

Las épocas más caras son **Navidad y Año Nuevo** y la **Semana Santa**, cuando también viajan los costarricenses; desde Italia el vuelo es más caro en agosto. Cuesta menos la **temporada verde**, de mayo a noviembre: para los vuelos de Milán a San José el mes más barato es junio. El presupuesto día a día está en la guía de [cuánto cuesta un viaje a Costa Rica](/consigli/quanto-costa-un-viaggio-in-costa-rica).

## Preguntas frecuentes

**¿Cuál es el mejor mes para viajar a Costa Rica?**
Febrero y marzo: temporada seca, ballenas en Uvita y precios más bajos que en Navidad. Ojo con la Semana Santa, a finales de marzo en 2027.

**¿Cuándo no conviene viajar a Costa Rica?**
En octubre, el mes más lluvioso en el valle y el Pacífico.

**¿Se puede viajar a Costa Rica en agosto?**
Sí: llueve a menudo, pero es el pico de ballenas en Uvita y la temporada de tortugas en Tortuguero. El vuelo desde Italia en agosto es el más caro del año.

**¿Cuándo se ven ballenas en Costa Rica?**
En Uvita de julio a octubre, con el pico en agosto y septiembre, y de diciembre a marzo, con el pico en enero y febrero. En noviembre es difícil.

**¿Cuándo se ven tortugas en Tortuguero?**
Normalmente entre julio y octubre, con una salida nocturna guiada. Las fechas exactas hay que preguntarlas allí.

**¿Qué tiempo hace en Costa Rica en noviembre?**
Las lluvias bajan hacia final de mes y la temporada seca está cerca. Yo estuve a finales de noviembre: buena época para el país, pero sin ballenas ni tortugas.

Para elegir entre Costa Rica y México está la [comparación entre los dos](/consigli/messico-o-costa-rica); para ideas mes a mes, las guías de dónde viajar en [diciembre](/consigli/dove-andare-a-dicembre), [febrero](/consigli/dove-andare-a-febbraio) y [agosto](/consigli/dove-andare-ad-agosto). Todas las etapas, de [Arenal](/destinazioni/costa-rica/arenal) a [Monteverde](/destinazioni/costa-rica/monteverde) y [Manuel Antonio](/destinazioni/costa-rica/manuel-antonio), están en la página de [Costa Rica](/destinazioni/costa-rica).`,
    },
  },
}
