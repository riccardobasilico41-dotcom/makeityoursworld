import type { Consiglio } from './tipi'

/*
 * Note di redazione (non visibili). Verifica: 29 dicembre 2026.
 *
 * Parole chiave: it «quando andare in Islanda», «periodo migliore per andare in Islanda», «Islanda
 * mese per mese», «aurora boreale Islanda quando»; en «best time to visit Iceland», «when to visit
 * Iceland», «Iceland weather by month»; es «cuándo viajar a Islandia», «mejor época para ir a Islandia».
 *
 * Dati del sito: src/content/paesi-mesi/islanda.ts (voti, temperature e pioggia di Reykjavík e costa
 * sud-ovest); viaggio islanda-2023 (Rick: fine luglio-inizio agosto 2023, 9 giorni, 6 notti in tenda
 * con amici, luce alle due di notte a Sólheimasandur, notti vicine a 0 °C, vento fortissimo, kayak
 * a Jökulsárlón). Nessun'altra prima persona.
 *
 * Fonti dei fatti non personali:
 * - Ore di luce a Reykjavík: 21/12/2026 alba 11:22, tramonto 15:29 (circa 4 h); 21/6/2026 circa
 *   21 h https://www.timeanddate.com/sun/iceland/reykjavik
 * - Aurora: previsioni ufficiali dell'Icelandic Met Office https://en.vedur.is/weather/forecasts/aurora/ ;
 *   stagione «settembre-marzo» (Perlan https://www.perlan.is/articles/how-to-read-northern-lights-forecast),
 *   «fine agosto-metà aprile» (Guide to Iceland). Nessun mese ufficiale su vedur.is.
 * - Strade F, aperture medie 2021-2025: F208 Sigalda-Landmannalaugar 2 giugno (tra 23 maggio e
 *   23 giugno), Sprengisandur F26 6 luglio (tra 21 giugno e 13 luglio): Vegagerðin
 *   https://www.vegagerdin.is/en/the-transportation-system/the-road-system/roads/opening-of-mountain-roads
 * - Pulcinelle di mare da fine aprile-inizio maggio a metà agosto: Visit Iceland
 *   https://www.visiticeland.com/article/meet-the-peculiar-puffins-in-iceland
 * - Grotte di ghiaccio: circa metà novembre-metà marzo, solo con guida (Visit Vatnajökull FAQ;
 *   alcuni operatori da ottobre ad aprile).
 * - Partenze di stranieri da Keflavík 2026 (Ferðamálastofa via Isavia): gennaio 119.000, luglio
 *   293.000, agosto 314.000; agosto il mese più affollato dal 2022 (Íslandsbanki
 *   https://www.islandsbanki.is/en/news/tourism-treading-water).
 * - Voli Milano-Keflavík: KAYAK aggiornato 29/12/2026, maggio il mese più economico (circa 140 €),
 *   agosto il più caro (circa 461 €) https://www.kayak.it/voli/Milano-MIL/Reykjavik-Keflavik-KEF
 * - Whale watching: a Reykjavík tutto l'anno, a Húsavík da aprile a ottobre (operatori locali,
 *   fonte secondaria).
 */
export const consiglioQuandoIslanda: Consiglio = {
  slug: 'quando-andare-in-islanda',
  aggiornato: '2026-12-29',
  immagine: '/images/islanda/jokulsarlon-iceberg-riccardo.jpg',
  imageAlt: {
    it: "Iceberg azzurri che galleggiano nella laguna glaciale di Jökulsárlón, con le montagne scure e il cielo coperto sullo sfondo",
    en: 'Blue icebergs floating in the Jökulsárlón glacier lagoon, with dark mountains and an overcast sky behind',
    es: 'Icebergs azules flotando en la laguna glaciar de Jökulsárlón, con montañas oscuras y el cielo cubierto al fondo',
  },
  viaggi: ['islanda-2023'],
  testi: {
    it: {
      titolo: "Quando andare in Islanda: estate, aurora boreale e mese per mese",
      titoloSeo: 'Quando andare in Islanda: il periodo migliore',
      descrizione:
        "Quando andare in Islanda: giugno-agosto per Ring Road e altopiani, settembre-marzo per l'aurora boreale. Mese per mese, luce, folla e prezzi.",
      lead:
        "Il periodo migliore per andare in Islanda è l'estate, da giugno ad agosto: strade aperte, luce quasi tutta la notte e il clima più mite. Per l'aurora boreale invece servono le notti buie, da settembre a marzo.",
      corpo: `Per il giro dell'isola sulla Ring Road e per gli altopiani i mesi migliori sono **giugno, luglio e agosto**: massime di 13-15 °C a Reykjavík, poca pioggia, giornate lunghissime e le strade di montagna aperte. **Settembre** è un buon compromesso, con meno gente e le prime aurore. **Da ottobre a marzo** le giornate si accorciano fino a quattro ore di luce, ma è la stagione dell'aurora boreale e delle grotte di ghiaccio. Io in Islanda ci sono stato a fine luglio, in tenda, e quello che ho visto lo trovi qui insieme ai dati del sito.

## Qual è il periodo migliore per andare in Islanda?

Dipende da cosa si vuole vedere:

- **Ring Road, cascate, altopiani e trekking:** da metà giugno a fine agosto.
- **Aurora boreale:** da settembre a marzo, con margini a fine agosto e ad aprile.
- **Pulcinelle di mare:** da maggio a metà agosto.
- **Grotte di ghiaccio sul Vatnajökull:** più o meno da metà novembre a metà marzo, solo con guida.
- **Balene:** a Reykjavík tutto l'anno, a Húsavík da aprile a ottobre.

Per un primo viaggio, **luglio** o **inizio settembre**: in luglio tutto è aperto, a settembre c'è meno folla e si può sperare nella prima aurora.

## L'Islanda mese per mese

Temperature medie di Reykjavík e della costa sud-ovest: al nord e all'interno fa più freddo.

| Mese | Max/min | Pioggia | Giudizio | Da sapere |
|---|---|---|---|---|
| Gennaio | 3/-2 °C | molta | sconsigliato | 4-5 ore di luce, strade del nord a rischio |
| Febbraio | 3/-2 °C | molta | sconsigliato | aurore, grotte di ghiaccio |
| Marzo | 4/-1 °C | media | buono | aurore e giornate che si allungano |
| Aprile | 7/1 °C | media | buono | arrivano le pulcinelle |
| Maggio | 10/4 °C | poca | buono | voli più economici, altopiani ancora chiusi |
| Giugno | 13/7 °C | poca | ideale | sole di mezzanotte, aprono le prime strade F |
| Luglio | 15/9 °C | poca | ideale | tutti gli altopiani aperti, alta stagione |
| Agosto | 14/9 °C | media | ideale | il mese più affollato e più caro |
| Settembre | 11/6 °C | molta | buono | prime aurore, strade F in chiusura |
| Ottobre | 8/3 °C | media | buono | aurore, prime nevicate al nord |
| Novembre | 5/0 °C | molta | sconsigliato | giornate cortissime, iniziano le grotte di ghiaccio |
| Dicembre | 3/-2 °C | molta | sconsigliato | circa 4 ore di luce, luci di Natale a Reykjavík |

## L'estate: luce, strade aperte e folla

L'estate islandese è fresca: anche a luglio le massime stanno sui 15 °C e di notte si può scendere vicino a 0. Io ho dormito in tenda a fine luglio e l'ho provato: strati caldi e impermeabili anche in pieno agosto, e una mascherina per dormire, perché la tenda non fa mai buio. Alle due di notte, davanti al relitto dell'aereo di Sólheimasandur, c'era ancora luce. Il vento è il vero nemico: le portiere dell'auto vanno sempre tenute ben ferme, per non rischiare di romperle.

Il 21 giugno a Reykjavík il sole resta sopra l'orizzonte per circa **21 ore**. È il periodo in cui si guida tanto, perché la luce lo permette, e in cui si vede tutta l'isola. Il prezzo è la folla: nel 2026 da Keflavík sono partiti circa 314.000 stranieri ad agosto, contro 119.000 a gennaio, e agosto è il mese più pieno ogni anno dal 2022. Auto, campeggi e guesthouse in luglio e agosto si prenotano con settimane o mesi di anticipo. Il mio giro è nel viaggio [Islanda in tenda](/viaggi/islanda-2023), e come organizzarlo è nella guida su [l'Islanda in tenda](/consigli/islanda-in-tenda).

## Quando aprono le strade F degli altopiani?

Le strade F dell'interno, come quella per Landmannalaugar, aprono solo quando la neve si scioglie. Secondo le medie 2021-2025 della Vegagerðin, l'amministrazione delle strade islandese, la **F208 per Landmannalaugar da Sigalda apre in media il 2 giugno** (tra il 23 maggio e il 23 giugno), mentre la **F26 dello Sprengisandur verso il 6 luglio**. A settembre cominciano a chiudere. Sulle strade F si va solo con un 4x4 e solo dove il contratto di noleggio lo permette; lo stato delle strade si controlla ogni giorno su umferdin.is e safetravel.is.

## Quando si vede l'aurora boreale in Islanda?

Servono tre cose: il buio, il cielo sereno e l'attività solare. Il buio c'è più o meno **da fine agosto a metà aprile**, e i mesi più sicuri sono **da settembre a marzo**. Le previsioni ufficiali sono quelle dell'Icelandic Met Office, con la mappa della nuvolosità e l'indice di attività per i tre giorni successivi. Il consiglio pratico: fermarsi almeno 4-5 notti, dormire fuori dalle luci di Reykjavík e guardare la mappa delle nuvole più che l'indice. Dove e come vederla, anche fuori dall'Islanda, è nella guida all'[aurora boreale](/consigli/aurora-boreale-dove-quando).

## L'inverno: poche ore di luce, grotte di ghiaccio e strade difficili

Il 21 dicembre a Reykjavík il sole sorge alle 11:22 e tramonta alle 15:29: poco più di **quattro ore di luce**. Si guida al buio, con neve e ghiaccio, e le strade del nord e dei fiordi dell'est possono chiudere per giorni. In inverno conviene restare nel sud-ovest, tra Reykjavík, il Circolo d'Oro e la costa sud fino a Jökulsárlón, con una base fissa e qualche giorno di margine.

È anche la stagione delle **grotte di ghiaccio** del Vatnajökull, che si visitano solo con una guida autorizzata, più o meno da metà novembre a metà marzo. **Marzo** è spesso il mese migliore dell'inverno: ancora aurore, ma giornate più lunghe e meno tempeste di dicembre e gennaio.

## Quando costa meno andare in Islanda?

I voli costano meno **a maggio**: secondo KAYAK, da Milano a Keflavík la media era di circa 140 € andata e ritorno, contro i circa 461 € di agosto. Maggio ha anche giornate già lunghe e poca pioggia, ma gli altopiani sono ancora chiusi. In inverno, escluse le feste di fine anno, scendono anche auto e alloggi. Il budget completo è nella guida a [quanto costa un viaggio in Islanda](/consigli/quanto-costa-un-viaggio-in-islanda).

## Domande frequenti

**Qual è il mese migliore per andare in Islanda?**
Luglio per la Ring Road e gli altopiani, con tutte le strade aperte e il clima più mite. Settembre se si vuole meno folla e qualche possibilità di aurora boreale.

**Quando si vede l'aurora boreale in Islanda?**
Da settembre a marzo, con margini a fine agosto e ad aprile. Servono notti buie, cielo sereno e un po' di fortuna: meglio restare almeno 4-5 notti.

**Qual è il mese più economico per andare in Islanda?**
Maggio per i voli, con medie intorno ai 140 € da Milano. In inverno costano meno anche auto e alloggi, ma le giornate sono cortissime.

**Fa freddo in Islanda d'estate?**
Fresco: a Reykjavík le massime di luglio sono intorno ai 15 °C, e di notte si può scendere vicino a 0 °C, con vento forte. Servono strati caldi e impermeabili.

**Si può fare la Ring Road in inverno?**
Si può, ma con esperienza di guida su neve e ghiaccio, giornate di quattro ore di luce e strade del nord e dell'est che possono chiudere. Meglio la primavera o l'autunno, o restare nel sud-ovest.

**Quando ci sono le pulcinelle di mare in Islanda?**
Da fine aprile-inizio maggio a metà agosto, nelle colonie sulle scogliere come Dyrhólaey.

Per scegliere tra Islanda e Norvegia c'è il [confronto tra i due Paesi](/consigli/islanda-o-norvegia); per le idee mese per mese, le guide su dove andare a [giugno](/consigli/dove-andare-a-giugno), [luglio](/consigli/dove-andare-a-luglio) e [settembre](/consigli/dove-andare-a-settembre). Le tappe sono nella pagina dell'[Islanda](/destinazioni/islanda).`,
    },
    en: {
      titolo: 'Best time to visit Iceland: summer, northern lights, by month',
      titoloSeo: 'Best time to visit Iceland: month by month',
      descrizione:
        'Best time to visit Iceland: June-August for the Ring Road and highlands, September-March for the northern lights. Month by month, daylight, crowds, prices.',
      lead:
        'The best time to visit Iceland is summer, from June to August: roads open, light almost all night and the mildest weather. For the northern lights you need dark nights, from September to March.',
      corpo: `For the Ring Road and the highlands the best months are **June, July and August**: highs of 13-15 °C in Reykjavík, little rain, very long days and the mountain roads open. **September** is a good compromise, with fewer people and the first auroras. **From October to March** the days shrink to four hours of light, but it is the season for the northern lights and the ice caves. I went to Iceland in late July, camping, and what I saw is here together with the data on this site.

## When is the best time to visit Iceland?

It depends on what you want to see:

- **Ring Road, waterfalls, highlands and hiking:** mid-June to late August.
- **Northern lights:** September to March, with some chance in late August and April.
- **Puffins:** May to mid-August.
- **Vatnajökull ice caves:** roughly mid-November to mid-March, guided only.
- **Whales:** all year from Reykjavík, April to October from Húsavík.

For a first trip, **July** or **early September**: in July everything is open, in September there are fewer people and a chance of the first aurora.

## Iceland weather by month

Average temperatures for Reykjavík and the south-west coast: the north and the interior are colder.

| Month | High/low | Rain | Verdict | Good to know |
|---|---|---|---|---|
| January | 3/-2 °C | high | not advised | 4-5 hours of light, northern roads at risk |
| February | 3/-2 °C | high | not advised | auroras, ice caves |
| March | 4/-1 °C | medium | good | auroras and lengthening days |
| April | 7/1 °C | medium | good | puffins arrive |
| May | 10/4 °C | low | good | cheapest flights, highlands still closed |
| June | 13/7 °C | low | ideal | midnight sun, first F-roads open |
| July | 15/9 °C | low | ideal | all highlands open, peak season |
| August | 14/9 °C | medium | ideal | busiest and priciest month |
| September | 11/6 °C | high | good | first auroras, F-roads closing |
| October | 8/3 °C | medium | good | auroras, first snow in the north |
| November | 5/0 °C | high | not advised | very short days, ice caves start |
| December | 3/-2 °C | high | not advised | about 4 hours of light, Christmas lights in Reykjavík |

## Summer: light, open roads and crowds

Icelandic summer is cool: even in July highs are around 15 °C and at night it can drop close to 0. I camped in late July and felt it: warm, waterproof layers even in August, and a sleep mask, because the tent never gets dark. At two in the morning, at the Sólheimasandur plane wreck, it was still light. Wind is the real enemy: always hold the car doors firmly, or they can be damaged.

On 21 June the sun stays above the horizon in Reykjavík for about **21 hours**. It is when you drive a lot, because the light allows it, and see the whole island. The price is the crowds: in 2026 about 314,000 foreigners left from Keflavík in August, against 119,000 in January, and August has been the busiest month every year since 2022. Cars, campsites and guesthouses for July and August are booked weeks or months ahead. My route is in the [Iceland camping trip](/viaggi/islanda-2023), and how to organise it is in the [Iceland camping guide](/consigli/islanda-in-tenda).

## When do the highland F-roads open?

The interior F-roads, like the one to Landmannalaugar, open only when the snow melts. According to the 2021-2025 averages of Vegagerðin, the Icelandic Road and Coastal Administration, **F208 to Landmannalaugar from Sigalda opens on average on 2 June** (between 23 May and 23 June), while **F26 across Sprengisandur opens around 6 July**. They start closing in September. F-roads are for 4x4s only, and only where your rental contract allows it; check road conditions every day on umferdin.is and safetravel.is.

## When can you see the northern lights in Iceland?

You need three things: darkness, clear skies and solar activity. It is dark enough roughly **from late August to mid-April**, and the safest months are **September to March**. The official forecast is the Icelandic Met Office one, with a cloud-cover map and an activity index for the next three days. Practical advice: stay at least 4-5 nights, sleep away from Reykjavík's lights and watch the cloud map more than the index. Where and how to see it, in Iceland and beyond, is in the [northern lights guide](/consigli/aurora-boreale-dove-quando).

## Winter: short days, ice caves and tricky roads

On 21 December in Reykjavík the sun rises at 11:22 and sets at 15:29: just over **four hours of light**. You drive in the dark, on snow and ice, and roads in the north and the East Fjords can close for days. In winter it is best to stay in the south-west, between Reykjavík, the Golden Circle and the south coast as far as Jökulsárlón, with a fixed base and a few spare days.

It is also the season for the Vatnajökull **ice caves**, visited only with a licensed guide, roughly from mid-November to mid-March. **March** is often the best winter month: auroras still, but longer days and fewer storms than December and January.

## When is Iceland cheapest?

Flights are cheapest **in May**: according to KAYAK, Milan-Keflavík averaged about €140 return, against about €461 in August. May also has long days and little rain, but the highlands are still closed. In winter, outside the festive season, cars and accommodation also get cheaper. The full budget is in the guide to [how much a trip to Iceland costs](/consigli/quanto-costa-un-viaggio-in-islanda).

## Frequently asked questions

**What is the best month to go to Iceland?**
July for the Ring Road and the highlands, with every road open and the mildest weather. September for fewer crowds and some chance of northern lights.

**When can you see the northern lights in Iceland?**
From September to March, with some chance in late August and April. You need dark nights, clear skies and some luck: stay at least 4-5 nights.

**What is the cheapest month to go to Iceland?**
May for flights, averaging around €140 return from Milan. In winter cars and accommodation are cheaper too, but the days are very short.

**Is Iceland cold in summer?**
Cool: in Reykjavík July highs are around 15 °C, and at night it can drop close to 0 °C, with strong wind. Bring warm, waterproof layers.

**Can you drive the Ring Road in winter?**
You can, but you need experience on snow and ice, days with four hours of light, and roads in the north and east that can close. Spring or autumn is better, or stay in the south-west.

**When is puffin season in Iceland?**
From late April or early May to mid-August, in the cliff colonies such as Dyrhólaey.

To choose between Iceland and Norway, see the [comparison of the two](/consigli/islanda-o-norvegia); for month-by-month ideas, the guides to where to travel in [June](/consigli/dove-andare-a-giugno), [July](/consigli/dove-andare-a-luglio) and [September](/consigli/dove-andare-a-settembre). Every stop is on the [Iceland](/destinazioni/islanda) page.`,
    },
    es: {
      titolo: 'Cuándo viajar a Islandia: verano, auroras boreales y mes a mes',
      titoloSeo: 'Cuándo viajar a Islandia: la mejor época',
      descrizione:
        'Cuándo viajar a Islandia: junio-agosto para la Ring Road y las tierras altas, septiembre-marzo para la aurora boreal. Mes a mes, luz, gente y precios.',
      lead:
        'La mejor época para viajar a Islandia es el verano, de junio a agosto: carreteras abiertas, luz casi toda la noche y el clima más suave. Para la aurora boreal hacen falta noches oscuras, de septiembre a marzo.',
      corpo: `Para la vuelta a la isla por la Ring Road y para las tierras altas los mejores meses son **junio, julio y agosto**: máximas de 13-15 °C en Reikiavik, poca lluvia, días larguísimos y las pistas de montaña abiertas. **Septiembre** es un buen término medio, con menos gente y las primeras auroras. **De octubre a marzo** los días se acortan hasta cuatro horas de luz, pero es la temporada de la aurora boreal y de las cuevas de hielo. Yo estuve en Islandia a finales de julio, en tienda, y lo que vi está aquí junto a los datos de la web.

## ¿Cuál es la mejor época para viajar a Islandia?

Depende de lo que quieras ver:

- **Ring Road, cascadas, tierras altas y senderismo:** de mediados de junio a finales de agosto.
- **Aurora boreal:** de septiembre a marzo, con margen a finales de agosto y en abril.
- **Frailecillos:** de mayo a mediados de agosto.
- **Cuevas de hielo del Vatnajökull:** más o menos de mediados de noviembre a mediados de marzo, solo con guía.
- **Ballenas:** desde Reikiavik todo el año, desde Húsavík de abril a octubre.

Para un primer viaje, **julio** o **principios de septiembre**: en julio está todo abierto, en septiembre hay menos gente y se puede esperar la primera aurora.

## El clima de Islandia mes a mes

Temperaturas medias de Reikiavik y la costa suroeste: en el norte y el interior hace más frío.

| Mes | Máx/mín | Lluvia | Valoración | A tener en cuenta |
|---|---|---|---|---|
| Enero | 3/-2 °C | mucha | no recomendado | 4-5 horas de luz, carreteras del norte en riesgo |
| Febrero | 3/-2 °C | mucha | no recomendado | auroras, cuevas de hielo |
| Marzo | 4/-1 °C | media | bueno | auroras y días que se alargan |
| Abril | 7/1 °C | media | bueno | llegan los frailecillos |
| Mayo | 10/4 °C | poca | bueno | vuelos más baratos, tierras altas aún cerradas |
| Junio | 13/7 °C | poca | ideal | sol de medianoche, abren las primeras pistas F |
| Julio | 15/9 °C | poca | ideal | todas las tierras altas abiertas, temporada alta |
| Agosto | 14/9 °C | media | ideal | el mes más concurrido y más caro |
| Septiembre | 11/6 °C | mucha | bueno | primeras auroras, pistas F cerrando |
| Octubre | 8/3 °C | media | bueno | auroras, primeras nevadas en el norte |
| Noviembre | 5/0 °C | mucha | no recomendado | días cortísimos, empiezan las cuevas de hielo |
| Diciembre | 3/-2 °C | mucha | no recomendado | unas 4 horas de luz, luces de Navidad en Reikiavik |

## El verano: luz, carreteras abiertas y gente

El verano islandés es fresco: incluso en julio las máximas rondan los 15 °C y de noche se puede bajar cerca de 0. Yo dormí en tienda a finales de julio y lo comprobé: capas de abrigo e impermeables también en agosto, y un antifaz para dormir, porque en la tienda nunca se hace de noche. A las dos de la madrugada, junto al avión abandonado de Sólheimasandur, todavía había luz. El viento es el verdadero enemigo: las puertas del coche hay que sujetarlas siempre bien, o pueden romperse.

El 21 de junio en Reikiavik el sol se queda sobre el horizonte unas **21 horas**. Es cuando más se conduce, porque la luz lo permite, y cuando se ve toda la isla. El precio es la gente: en 2026 salieron de Keflavík unos 314.000 extranjeros en agosto, frente a 119.000 en enero, y agosto es el mes más lleno todos los años desde 2022. Coche, campings y guesthouses para julio y agosto se reservan con semanas o meses de antelación. Mi ruta está en el viaje [Islandia en tienda](/viaggi/islanda-2023), y cómo organizarla en la guía de [Islandia en tienda](/consigli/islanda-in-tenda).

## ¿Cuándo abren las pistas F de las tierras altas?

Las pistas F del interior, como la de Landmannalaugar, abren solo cuando se derrite la nieve. Según las medias 2021-2025 de Vegagerðin, la administración de carreteras islandesa, **la F208 a Landmannalaugar desde Sigalda abre de media el 2 de junio** (entre el 23 de mayo y el 23 de junio), y **la F26 del Sprengisandur hacia el 6 de julio**. En septiembre empiezan a cerrar. Por las pistas F solo se va en 4x4 y solo si el contrato de alquiler lo permite; el estado de las carreteras se mira cada día en umferdin.is y safetravel.is.

## ¿Cuándo se ve la aurora boreal en Islandia?

Hacen falta tres cosas: oscuridad, cielo despejado y actividad solar. Hay oscuridad más o menos **de finales de agosto a mediados de abril**, y los meses más seguros son **de septiembre a marzo**. La previsión oficial es la de la Oficina Meteorológica de Islandia, con el mapa de nubes y el índice de actividad para los tres días siguientes. El consejo práctico: quedarse al menos 4-5 noches, dormir lejos de las luces de Reikiavik y mirar más el mapa de nubes que el índice. Dónde y cómo verla, también fuera de Islandia, está en la guía de la [aurora boreal](/consigli/aurora-boreale-dove-quando).

## El invierno: pocas horas de luz, cuevas de hielo y carreteras difíciles

El 21 de diciembre en Reikiavik el sol sale a las 11:22 y se pone a las 15:29: poco más de **cuatro horas de luz**. Se conduce a oscuras, con nieve y hielo, y las carreteras del norte y de los fiordos del este pueden cerrar varios días. En invierno conviene quedarse en el suroeste, entre Reikiavik, el Círculo Dorado y la costa sur hasta Jökulsárlón, con una base fija y algunos días de margen.

Es también la temporada de las **cuevas de hielo** del Vatnajökull, que se visitan solo con guía autorizado, más o menos de mediados de noviembre a mediados de marzo. **Marzo** suele ser el mejor mes del invierno: todavía hay auroras, pero los días son más largos y hay menos temporales que en diciembre y enero.

## ¿Cuándo es más barato viajar a Islandia?

Los vuelos son más baratos **en mayo**: según KAYAK, Milán-Keflavík costaba de media unos 140 € ida y vuelta, frente a unos 461 € en agosto. Mayo tiene además días ya largos y poca lluvia, pero las tierras altas siguen cerradas. En invierno, fuera de las fiestas, bajan también coches y alojamiento. El presupuesto completo está en la guía de [cuánto cuesta un viaje a Islandia](/consigli/quanto-costa-un-viaggio-in-islanda).

## Preguntas frecuentes

**¿Cuál es el mejor mes para viajar a Islandia?**
Julio para la Ring Road y las tierras altas, con todas las carreteras abiertas y el clima más suave. Septiembre si quieres menos gente y alguna posibilidad de aurora boreal.

**¿Cuándo se ven las auroras boreales en Islandia?**
De septiembre a marzo, con margen a finales de agosto y en abril. Hacen falta noches oscuras, cielo despejado y algo de suerte: mejor quedarse al menos 4-5 noches.

**¿Cuál es el mes más barato para ir a Islandia?**
Mayo para los vuelos, con medias de unos 140 € desde Milán. En invierno también cuestan menos coche y alojamiento, pero los días son cortísimos.

**¿Hace frío en Islandia en verano?**
Fresco: en Reikiavik las máximas de julio rondan los 15 °C, y de noche se puede bajar cerca de 0 °C, con viento fuerte. Hacen falta capas de abrigo e impermeables.

**¿Se puede hacer la Ring Road en invierno?**
Se puede, pero con experiencia en nieve y hielo, días de cuatro horas de luz y carreteras del norte y del este que pueden cerrar. Mejor primavera u otoño, o quedarse en el suroeste.

**¿Cuándo hay frailecillos en Islandia?**
De finales de abril o principios de mayo a mediados de agosto, en las colonias de los acantilados como Dyrhólaey.

Para elegir entre Islandia y Noruega está la [comparación entre los dos](/consigli/islanda-o-norvegia); para ideas mes a mes, las guías de dónde viajar en [junio](/consigli/dove-andare-a-giugno), [julio](/consigli/dove-andare-a-luglio) y [septiembre](/consigli/dove-andare-a-settembre). Las etapas están en la página de [Islandia](/destinazioni/islanda).`,
    },
  },
}
