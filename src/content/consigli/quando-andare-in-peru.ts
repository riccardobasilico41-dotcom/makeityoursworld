import type { Consiglio } from './tipi'

/*
 * Note di redazione (non visibili). Verifica: 29 dicembre 2026.
 *
 * Parole chiave: it «quando andare in Perù», «periodo migliore per andare in Perù», «Perù mese per
 * mese», «quando andare a Machu Picchu»; en «best time to visit Peru», «when to visit Machu Picchu»,
 * «Peru weather by month»; es «cuándo viajar a Perú», «mejor época para ir a Machu Picchu».
 *
 * Dati del sito: src/content/paesi-mesi/peru.ts (voti, temperature e pioggia di Cusco);
 * src/content/paesi/peru.ts (tre climi, garúa di Lima da giugno a novembre, acque alte e basse in
 * Amazzonia, Inti Raymi, Candelaria a Puno); viaggi peru-itinerario e peru-due-settimane
 * (stagione secca maggio-settembre, Cammino Inca chiuso a febbraio, tempi di prenotazione di
 * Cammino Inca e Huayna Picchu, altitudini). Prima persona solo dai viaggi: tre viaggi in Perù
 * (2018, 2021, 2024), parte andina nel 2018 e nel 2021 tutte e due le volte ad agosto; Machu Picchu
 * all'alba; l'errore di sottovalutare l'altitudine; Amazzonia «incredibile».
 *
 * Fonti dei fatti non personali:
 * - Chiusura annuale del Cammino Inca a febbraio per manutenzione (2026: dal 31 gennaio, riapertura
 *   il 1° marzo; nel 2025 prolungata al 31 marzo per piogge e frane): Ministerio de Cultura
 *   https://www.gob.pe/institucion/cultura/noticias/1359957 ; Infobae 13/3/2025. Date 2027 non ancora
 *   pubblicate al 7/12/2026 (pixidia.com): nel testo «di solito tutto febbraio».
 * - Pasqua 2027 il 28 marzo (Settimana Santa 21-28 marzo).
 * - Voli Roma-Lima: KAYAK, aggiornato 26/12/2026, luglio (1.371 €) e agosto (1.336 €) i mesi più cari
 *   https://www.kayak.it/voli/Roma-ROM/Lima-LIM
 */
export const consiglioQuandoPeru: Consiglio = {
  slug: 'quando-andare-in-peru',
  aggiornato: '2026-12-29',
  immagine: '/images/peru/valle-sacra-nuvole-riccardo.jpg',
  imageAlt: {
    it: 'La Valle Sacra tra nuvole basse, montagne ripide e terrazzamenti verdi',
    en: 'The Sacred Valley under low clouds, with steep mountains and green terraces',
    es: 'El Valle Sagrado entre nubes bajas, montañas empinadas y terrazas verdes',
  },
  viaggi: ['peru-due-settimane', 'peru-itinerario'],
  testi: {
    it: {
      titolo: 'Quando andare in Perù: mesi migliori per Machu Picchu e le Ande',
      titoloSeo: 'Quando andare in Perù: il periodo migliore',
      descrizione:
        'Quando andare in Perù: da maggio a settembre per Machu Picchu, Cusco e il Titicaca, piogge da dicembre a marzo, Cammino Inca chiuso a febbraio. Mese per mese.',
      lead:
        "Il periodo migliore per andare in Perù è la stagione secca delle Ande, da maggio a settembre: cielo limpido su Machu Picchu, sentieri asciutti e notti fredde. Da dicembre a marzo piove molto, e a febbraio il Cammino Inca chiude.",
      corpo: `Per Cusco, la Valle Sacra, Machu Picchu e il lago Titicaca i mesi migliori sono **da maggio a settembre**, la stagione secca andina. **Aprile e ottobre-novembre** sono mesi di passaggio, con qualche pioggia e meno gente. **Da dicembre a marzo** è la stagione delle piogge: sentieri fangosi, nuvole su Machu Picchu e, a febbraio, il Cammino Inca chiuso per manutenzione. Il Perù però ha tre climi: la costa di Lima, le Ande e l'Amazzonia seguono calendari diversi. In Perù sono stato tre volte, e la parte andina l'ho fatta due volte ad agosto, nel 2018 e nel 2021.

## Qual è il periodo migliore per andare in Perù?

Dipende da cosa si vuole fare:

- **Machu Picchu, Cusco e la Valle Sacra:** da maggio a settembre.
- **Cammino Inca, Salkantay e trek della Cordillera Blanca:** da maggio a settembre; il Cammino Inca chiude ogni anno a febbraio.
- **Lago Titicaca e Arequipa:** da maggio a settembre, con notti molto fredde a Puno.
- **Amazzonia:** da giugno a novembre, con le acque basse.
- **Inti Raymi a Cusco:** il 24 giugno.

Se il viaggio è il primo, **maggio** e **settembre** sono i compromessi migliori: stagione secca, valli ancora verdi a maggio, meno gente che a luglio e agosto.

## Il Perù mese per mese

Temperature medie di Cusco, a 3.400 metri: a Lima, sulla costa, fa più caldo e non piove quasi mai; in Amazzonia è caldo e umido tutto l'anno.

| Mese | Max/min | Pioggia | Giudizio | Da sapere |
|---|---|---|---|---|
| Gennaio | 21/8 °C | molta | sconsigliato | piogge forti sulle Ande |
| Febbraio | 20/8 °C | molta | sconsigliato | Cammino Inca chiuso; Candelaria a Puno |
| Marzo | 21/8 °C | molta | sconsigliato | Settimana Santa (21-28 marzo 2027) |
| Aprile | 21/6 °C | media | buono | fine delle piogge: valli verdi e meno gente |
| Maggio | 21/4 °C | poca | ideale | inizia la stagione secca |
| Giugno | 21/2 °C | poca | ideale | Inti Raymi il 24 a Cusco: città piena |
| Luglio | 21/1 °C | poca | ideale | alta stagione: Machu Picchu e treni da prenotare presto |
| Agosto | 22/3 °C | poca | ideale | alta stagione, notti gelide in quota |
| Settembre | 22/5 °C | poca | ideale | ancora secco, meno gente |
| Ottobre | 22/7 °C | media | buono | tornano le prime piogge |
| Novembre | 22/8 °C | media | buono | piogge in aumento |
| Dicembre | 21/8 °C | molta | sconsigliato | stagione delle piogge |

## La stagione secca: da maggio a settembre

È la stagione giusta per le Ande. Le giornate sono limpide e il sole a 3.400 metri scotta, ma appena tramonta la temperatura crolla: a Cusco a luglio la minima media è di 1 °C, e a Puno, sul Titicaca, a 3.812 metri, fa ancora più freddo. Servono strati, un piumino leggero e crema solare insieme.

Il prezzo da pagare è la folla. **Luglio e agosto** sono l'alta stagione: Machu Picchu, i treni per Aguas Calientes e gli ingressi a Huayna Picchu vanno presi con mesi di anticipo. I permessi del Cammino Inca escono a ottobre per l'anno dopo e per i mesi da maggio ad agosto si esauriscono con 5-6 mesi di anticipo, anche 8-12 per le date di punta. Huayna Picchu e la Montaña Machu Picchu, in alta stagione, con 3-4 mesi. I biglietti si comprano solo sul portale ufficiale, tuboleto.cultura.pe.

Io ad agosto ci sono stato due volte, e il momento che mi porto dietro è Machu Picchu all'alba: entrare tra i primi, con la cittadella ancora quasi vuota. Il giro di due settimane, da Lima ad Arequipa, il Titicaca, Cusco e Machu Picchu, è nel viaggio [Perù in due settimane](/viaggi/peru-due-settimane).

## La stagione delle piogge e la chiusura del Cammino Inca

**Da dicembre a marzo** sulle Ande piove molto. I sentieri in quota diventano fangosi, Machu Picchu è spesso tra le nuvole. Il **Cammino Inca** chiude ogni anno a **febbraio** per manutenzione: nel 2026 è stato chiuso dal 31 gennaio al 1° marzo, e nel 2025 la chiusura è stata prolungata fino al 31 marzo per piogge e frane. Le date del 2027 non erano ancora pubblicate a dicembre 2026. Machu Picchu resta aperto e ci si arriva in treno.

**Aprile** è il mese che chiude le piogge: valli verdi e meno gente, con qualche pioggia.

## Altitudine: il vero tema, in ogni stagione

Cusco sta a 3.400 metri, Puno a 3.812, Huaraz a circa 3.050. Il soroche, il mal d'altitudine, non dipende dal mese: servono almeno due giorni di acclimatamento a Cusco prima di qualsiasi sforzo, e conviene salire di quota per gradi, per esempio passando prima da Arequipa, a 2.300 metri. L'errore che non rifarei è proprio questo: sottovalutare l'altitudine, soprattutto nei trekking di più giorni. Le tappe e i tempi sono nel viaggio [Perù in 31 giorni](/viaggi/peru-itinerario).

## Lima e la costa

Lima ha un clima suo. **Da giugno a novembre** la copre la **garúa**, una foschia grigia e umida: non piove, ma il sole si vede poco. Per mangiare Lima va bene tutto l'anno: gli indirizzi sono nella guida su [dove mangiare a Lima](/consigli/dove-mangiare-a-lima).

## L'Amazzonia: acque alte e acque basse

In Amazzonia fa caldo e piove tutto l'anno: non c'è una vera stagione secca. Cambia il livello dei fiumi: **acque alte da dicembre a maggio**, con i fiumi gonfi, e **acque basse da giugno a novembre**. Da Cusco o da Lima la porta più comoda è Puerto Maldonado, con la riserva di Tambopata. Se riesci, dedica tempo all'Amazzonia: è incredibile. La scheda è nella pagina dell'[Amazzonia peruviana](/destinazioni/peru/amazzonia-peruviana).

## Feste: Inti Raymi e Candelaria

- **Inti Raymi**, la festa del sole, il **24 giugno** a Cusco: l'evento più importante dell'anno. Città piena e prezzi alle stelle, da prenotare con largo anticipo.
- **Virgen de la Candelaria** a Puno, a **febbraio**: una delle feste più grandi del continente.

## Quando costa meno andare in Perù?

I mesi più cari sono **giugno, luglio e agosto**, l'alta stagione andina e delle vacanze in Europa, e per i voli da Roma luglio e agosto sono i più cari dell'anno. Costano meno **aprile, ottobre e novembre**, i mesi di passaggio, e la stagione delle piogge, che però per le Ande è sconsigliata. Il budget giorno per giorno è nella guida a [quanto costa un viaggio in Perù](/consigli/quanto-costa-un-viaggio-in-peru).

## Domande frequenti

**Qual è il mese migliore per andare in Perù?**
Maggio, giugno e settembre: stagione secca sulle Ande, cielo limpido su Machu Picchu, meno gente che a luglio e agosto.

**Quando non andare in Perù?**
Da dicembre a marzo, se il viaggio è sulle Ande: piove molto, Machu Picchu è spesso tra le nuvole e a febbraio il Cammino Inca è chiuso.

**Quando andare a Machu Picchu?**
Da maggio a settembre, entrando all'apertura. Ad aprile e ottobre si sta bene con meno gente, mettendo in conto qualche pioggia.

**Si può andare in Perù ad agosto?**
Sì, ed è uno dei mesi migliori per il tempo: io ci sono stato due volte. È alta stagione: Machu Picchu, treni e alloggi vanno prenotati con mesi di anticipo, e le notti in quota sono gelide.

**Quando chiude il Cammino Inca?**
Ogni anno a febbraio, per manutenzione. Nel 2026 dal 31 gennaio al 1° marzo; le date del 2027 vanno controllate sul sito del Ministero della Cultura.

**Che tempo fa a Cusco?**
Di giorno 20-22 °C tutto l'anno; di notte da 1-2 °C nella stagione secca a 8 °C in quella delle piogge.

Per scegliere tra Perù e Bolivia c'è il [confronto tra i due Paesi](/consigli/peru-o-bolivia); per le idee mese per mese, le guide su dove andare a [maggio](/consigli/dove-andare-a-maggio), [giugno](/consigli/dove-andare-a-giugno) e [agosto](/consigli/dove-andare-ad-agosto). Tutte le tappe, da [Cusco](/destinazioni/peru/cusco) a [Machu Picchu](/destinazioni/peru/machu-picchu) e al [lago Titicaca](/destinazioni/peru/lago-titicaca), sono nella pagina del [Perù](/destinazioni/peru).`,
    },
    en: {
      titolo: 'Best time to visit Peru: months for Machu Picchu and the Andes',
      titoloSeo: 'Best time to visit Peru: month by month',
      descrizione:
        'The best time to visit Peru: May to September for Machu Picchu, Cusco and Titicaca, rain December to March, Inca Trail closed in February. Month by month.',
      lead:
        'The best time to visit Peru is the Andean dry season, from May to September: clear skies over Machu Picchu, dry trails and cold nights. From December to March it rains a lot, and in February the Inca Trail closes.',
      corpo: `For Cusco, the Sacred Valley, Machu Picchu and Lake Titicaca the best months are **May to September**, the Andean dry season. **April and October-November** are shoulder months, with some rain and fewer people. **December to March** is the rainy season: muddy trails, clouds over Machu Picchu and, in February, the Inca Trail closed for maintenance. Peru has three climates, though: the Lima coast, the Andes and the Amazon run on different calendars. I have been to Peru three times, and I did the Andean part twice in August, in 2018 and 2021.

## When is the best time to visit Peru?

It depends on what you want to do:

- **Machu Picchu, Cusco and the Sacred Valley:** May to September.
- **Inca Trail, Salkantay and Cordillera Blanca treks:** May to September; the Inca Trail closes every February.
- **Lake Titicaca and Arequipa:** May to September, with very cold nights in Puno.
- **The Amazon:** June to November, at low water.
- **Inti Raymi in Cusco:** 24 June.

For a first trip, **May** and **September** are the best compromise: dry season, valleys still green in May, fewer people than in July and August.

## Peru weather by month

Average temperatures for Cusco, at 3,400 metres: Lima, on the coast, is warmer and almost never rainy; the Amazon is hot and humid all year.

| Month | High/low | Rain | Verdict | Good to know |
|---|---|---|---|---|
| January | 21/8 °C | high | not advised | heavy rain in the Andes |
| February | 20/8 °C | high | not advised | Inca Trail closed; Candelaria in Puno |
| March | 21/8 °C | high | not advised | Holy Week (21-28 March 2027) |
| April | 21/6 °C | medium | good | end of the rains: green valleys, fewer people |
| May | 21/4 °C | low | ideal | dry season begins |
| June | 21/2 °C | low | ideal | Inti Raymi on the 24th in Cusco: city full |
| July | 21/1 °C | low | ideal | high season: book Machu Picchu and trains early |
| August | 22/3 °C | low | ideal | high season, freezing nights at altitude |
| September | 22/5 °C | low | ideal | still dry, fewer people |
| October | 22/7 °C | medium | good | the first rains return |
| November | 22/8 °C | medium | good | rain increasing |
| December | 21/8 °C | high | not advised | rainy season |

## The dry season: May to September

This is the right season for the Andes. Days are clear and the sun at 3,400 metres burns, but as soon as it sets the temperature plummets: in Cusco the average July low is 1 °C, and in Puno, on Titicaca, at 3,812 metres, it is colder still. You need layers, a light down jacket and sunscreen all at once.

The price is the crowds. **July and August** are high season: Machu Picchu, the trains to Aguas Calientes and Huayna Picchu tickets must be booked months ahead. Inca Trail permits are released in October for the following year and for May to August sell out 5-6 months ahead, even 8-12 for peak dates. Huayna Picchu and Machu Picchu Mountain, in high season, 3-4 months ahead. Tickets are only sold on the official portal, tuboleto.cultura.pe.

I went twice in August, and the moment I carry with me is Machu Picchu at dawn: going in among the first, with the citadel still almost empty. The two-week route, from Lima to Arequipa, Titicaca, Cusco and Machu Picchu, is in the [Peru in two weeks](/viaggi/peru-due-settimane) trip.

## The rainy season and the Inca Trail closure

**From December to March** it rains a lot in the Andes. High trails turn muddy, Machu Picchu is often in the clouds. The **Inca Trail** closes every year in **February** for maintenance: in 2026 it was closed from 31 January to 1 March, and in 2025 the closure was extended to 31 March because of rain and landslides. The 2027 dates had not yet been published in December 2026. Machu Picchu stays open and you reach it by train.

**April** is the month that closes the rains: green valleys and fewer people, with some rain.

## Altitude: the real issue, in every season

Cusco sits at 3,400 metres, Puno at 3,812, Huaraz at about 3,050. Soroche, altitude sickness, does not depend on the month: you need at least two days of acclimatisation in Cusco before any effort, and it helps to climb in stages, for example by going to Arequipa, at 2,300 metres, first. The mistake I would not make again is exactly this: underestimating the altitude, especially on multi-day treks. The stages and timings are in the [Peru in 31 days](/viaggi/peru-itinerario) trip.

## Lima and the coast

Lima has a climate of its own. **From June to November** it is covered by the **garúa**, a grey, damp haze: it does not rain, but you rarely see the sun. For food, Lima works all year round: addresses are in the guide to [where to eat in Lima](/consigli/dove-mangiare-a-lima).

## The Amazon: high water and low water

In the Amazon it is hot and rains all year: there is no real dry season. What changes is the river level: **high water from December to May**, with swollen rivers, and **low water from June to November**. From Cusco or Lima the easiest gateway is Puerto Maldonado, with the Tambopata reserve. If you can, make time for the Amazon: it is incredible. Details are on the [Peruvian Amazon](/destinazioni/peru/amazzonia-peruviana) page.

## Festivals: Inti Raymi and Candelaria

- **Inti Raymi**, the festival of the sun, on **24 June** in Cusco: the biggest event of the year. City full and sky-high prices, book well ahead.
- **Virgen de la Candelaria** in Puno, in **February**: one of the largest festivals on the continent.

## When is Peru cheapest?

The priciest months are **June, July and August**, the Andean high season and Europe's holidays, and for flights from Rome July and August are the most expensive of the year. **April, October and November**, the shoulder months, cost less, as does the rainy season, which is not advised for the Andes. The day-by-day budget is in the guide to [how much a trip to Peru costs](/consigli/quanto-costa-un-viaggio-in-peru).

## Frequently asked questions

**What is the best month to visit Peru?**
May, June and September: dry season in the Andes, clear skies over Machu Picchu, fewer people than in July and August.

**When should you not go to Peru?**
December to March, if your trip is in the Andes: it rains a lot, Machu Picchu is often in the clouds and in February the Inca Trail is closed.

**When is the best time to visit Machu Picchu?**
May to September, going in at opening time. April and October are pleasant with fewer people, allowing for some rain.

**Can you visit Peru in August?**
Yes, and it is one of the best months for weather: I have been twice. It is high season: Machu Picchu, trains and accommodation must be booked months ahead, and nights at altitude are freezing.

**When does the Inca Trail close?**
Every year in February, for maintenance. In 2026 from 31 January to 1 March; check the 2027 dates on the Ministry of Culture website.

**What is the weather like in Cusco?**
20-22 °C by day all year; at night from 1-2 °C in the dry season to 8 °C in the rainy season.

To choose between Peru and Bolivia, see the [comparison of the two](/consigli/peru-o-bolivia); for month-by-month ideas, the guides to where to travel in [May](/consigli/dove-andare-a-maggio), [June](/consigli/dove-andare-a-giugno) and [August](/consigli/dove-andare-ad-agosto). Every stop, from [Cusco](/destinazioni/peru/cusco) to [Machu Picchu](/destinazioni/peru/machu-picchu) and [Lake Titicaca](/destinazioni/peru/lago-titicaca), is on the [Peru](/destinazioni/peru) page.`,
    },
    es: {
      titolo: 'Cuándo viajar a Perú: mejores meses para Machu Picchu y los Andes',
      titoloSeo: 'Cuándo viajar a Perú: la mejor época',
      descrizione:
        'Cuándo viajar a Perú: de mayo a septiembre para Machu Picchu, Cusco y el Titicaca, lluvias de diciembre a marzo, Camino Inca cerrado en febrero. Mes a mes.',
      lead:
        'La mejor época para viajar a Perú es la temporada seca de los Andes, de mayo a septiembre: cielo despejado en Machu Picchu, senderos secos y noches frías. De diciembre a marzo llueve mucho, y en febrero cierra el Camino Inca.',
      corpo: `Para Cusco, el Valle Sagrado, Machu Picchu y el lago Titicaca los mejores meses son **de mayo a septiembre**, la temporada seca andina. **Abril y octubre-noviembre** son meses de transición, con algo de lluvia y menos gente. **De diciembre a marzo** es la temporada de lluvias: senderos embarrados, nubes en Machu Picchu y, en febrero, el Camino Inca cerrado por mantenimiento. Pero Perú tiene tres climas: la costa de Lima, los Andes y la Amazonía siguen calendarios distintos. He estado en Perú tres veces, y la parte andina la hice dos veces en agosto, en 2018 y en 2021.

## ¿Cuál es la mejor época para viajar a Perú?

Depende de lo que quieras hacer:

- **Machu Picchu, Cusco y el Valle Sagrado:** de mayo a septiembre.
- **Camino Inca, Salkantay y treks de la Cordillera Blanca:** de mayo a septiembre; el Camino Inca cierra cada año en febrero.
- **Lago Titicaca y Arequipa:** de mayo a septiembre, con noches muy frías en Puno.
- **Amazonía:** de junio a noviembre, con aguas bajas.
- **Inti Raymi en Cusco:** el 24 de junio.

Para un primer viaje, **mayo** y **septiembre** son el mejor equilibrio: temporada seca, valles todavía verdes en mayo y menos gente que en julio y agosto.

## El clima de Perú mes a mes

Temperaturas medias de Cusco, a 3.400 metros: en Lima, en la costa, hace más calor y casi nunca llueve; en la Amazonía hace calor húmedo todo el año.

| Mes | Máx/mín | Lluvia | Valoración | A tener en cuenta |
|---|---|---|---|---|
| Enero | 21/8 °C | mucha | no recomendado | lluvias fuertes en los Andes |
| Febrero | 20/8 °C | mucha | no recomendado | Camino Inca cerrado; Candelaria en Puno |
| Marzo | 21/8 °C | mucha | no recomendado | Semana Santa (21-28 de marzo de 2027) |
| Abril | 21/6 °C | media | bueno | fin de las lluvias: valles verdes y menos gente |
| Mayo | 21/4 °C | poca | ideal | empieza la temporada seca |
| Junio | 21/2 °C | poca | ideal | Inti Raymi el 24 en Cusco: ciudad llena |
| Julio | 21/1 °C | poca | ideal | temporada alta: reservar pronto Machu Picchu y trenes |
| Agosto | 22/3 °C | poca | ideal | temporada alta, noches heladas en altura |
| Septiembre | 22/5 °C | poca | ideal | todavía seco, menos gente |
| Octubre | 22/7 °C | media | bueno | vuelven las primeras lluvias |
| Noviembre | 22/8 °C | media | bueno | lluvias en aumento |
| Diciembre | 21/8 °C | mucha | no recomendado | temporada de lluvias |

## La temporada seca: de mayo a septiembre

Es la temporada buena para los Andes. Los días son despejados y el sol a 3.400 metros quema, pero en cuanto se pone la temperatura se desploma: en Cusco la mínima media de julio es de 1 °C, y en Puno, en el Titicaca, a 3.812 metros, hace todavía más frío. Hacen falta capas, un plumón ligero y crema solar a la vez.

El precio es la gente. **Julio y agosto** son temporada alta: Machu Picchu, los trenes a Aguas Calientes y las entradas a Huayna Picchu se reservan con meses de antelación. Los permisos del Camino Inca salen en octubre para el año siguiente y para los meses de mayo a agosto se agotan con 5-6 meses de antelación, incluso 8-12 para las fechas punta. Huayna Picchu y la Montaña Machu Picchu, en temporada alta, con 3-4 meses. Las entradas solo se compran en el portal oficial, tuboleto.cultura.pe.

Yo fui dos veces en agosto, y el momento que me llevo es Machu Picchu al amanecer: entrar entre los primeros, con la ciudadela todavía casi vacía. La ruta de dos semanas, de Lima a Arequipa, el Titicaca, Cusco y Machu Picchu, está en el viaje [Perú en dos semanas](/viaggi/peru-due-settimane).

## La temporada de lluvias y el cierre del Camino Inca

**De diciembre a marzo** llueve mucho en los Andes. Los senderos de altura se embarran, Machu Picchu suele estar entre nubes. El **Camino Inca** cierra cada año en **febrero** por mantenimiento: en 2026 estuvo cerrado del 31 de enero al 1 de marzo, y en 2025 el cierre se alargó hasta el 31 de marzo por lluvias y deslizamientos. Las fechas de 2027 aún no se habían publicado en diciembre de 2026. Machu Picchu sigue abierto y se llega en tren.

**Abril** es el mes que cierra las lluvias: valles verdes y menos gente, con algo de lluvia.

## La altitud: el verdadero tema, en cualquier época

Cusco está a 3.400 metros, Puno a 3.812, Huaraz a unos 3.050. El soroche, el mal de altura, no depende del mes: hacen falta al menos dos días de aclimatación en Cusco antes de cualquier esfuerzo, y conviene subir por etapas, por ejemplo pasando antes por Arequipa, a 2.300 metros. El error que no repetiría es justo este: subestimar la altitud, sobre todo en los treks de varios días. Las etapas y los tiempos están en el viaje [Perú en 31 días](/viaggi/peru-itinerario).

## Lima y la costa

Lima tiene su propio clima. **De junio a noviembre** la cubre la **garúa**, una neblina gris y húmeda: no llueve, pero el sol se ve poco. Para comer, Lima va bien todo el año: las direcciones están en la guía de [dónde comer en Lima](/consigli/dove-mangiare-a-lima).

## La Amazonía: aguas altas y aguas bajas

En la Amazonía hace calor y llueve todo el año: no hay una verdadera temporada seca. Cambia el nivel de los ríos: **aguas altas de diciembre a mayo**, con los ríos crecidos, y **aguas bajas de junio a noviembre**. Desde Cusco o Lima, la puerta más cómoda es Puerto Maldonado, con la reserva de Tambopata. Si puedes, dedica tiempo a la Amazonía: es increíble. La ficha está en la página de la [Amazonía peruana](/destinazioni/peru/amazzonia-peruviana).

## Fiestas: Inti Raymi y Candelaria

- **Inti Raymi**, la fiesta del sol, el **24 de junio** en Cusco: el evento más importante del año. Ciudad llena y precios por las nubes, hay que reservar con mucha antelación.
- **Virgen de la Candelaria** en Puno, en **febrero**: una de las fiestas más grandes del continente.

## ¿Cuándo es más barato viajar a Perú?

Los meses más caros son **junio, julio y agosto**, la temporada alta andina y de las vacaciones en Europa, y para los vuelos desde Roma julio y agosto son los más caros del año. Cuestan menos **abril, octubre y noviembre**, los meses de transición, y la temporada de lluvias, que para los Andes no se recomienda. El presupuesto día a día está en la guía de [cuánto cuesta un viaje a Perú](/consigli/quanto-costa-un-viaggio-in-peru).

## Preguntas frecuentes

**¿Cuál es el mejor mes para viajar a Perú?**
Mayo, junio y septiembre: temporada seca en los Andes, cielo despejado en Machu Picchu y menos gente que en julio y agosto.

**¿Cuándo no conviene viajar a Perú?**
De diciembre a marzo, si el viaje es por los Andes: llueve mucho, Machu Picchu suele estar entre nubes y en febrero el Camino Inca está cerrado.

**¿Cuándo ir a Machu Picchu?**
De mayo a septiembre, entrando a la apertura. En abril y octubre se está bien con menos gente, contando con alguna lluvia.

**¿Se puede viajar a Perú en agosto?**
Sí, y es uno de los mejores meses por el clima: yo fui dos veces. Es temporada alta: Machu Picchu, trenes y alojamiento se reservan con meses de antelación, y las noches en altura son heladas.

**¿Cuándo cierra el Camino Inca?**
Cada año en febrero, por mantenimiento. En 2026, del 31 de enero al 1 de marzo; las fechas de 2027 hay que comprobarlas en la web del Ministerio de Cultura.

**¿Qué tiempo hace en Cusco?**
De día 20-22 °C todo el año; de noche, de 1-2 °C en la temporada seca a 8 °C en la de lluvias.

Para elegir entre Perú y Bolivia está la [comparación entre los dos](/consigli/peru-o-bolivia); para ideas mes a mes, las guías de dónde viajar en [mayo](/consigli/dove-andare-a-maggio), [junio](/consigli/dove-andare-a-giugno) y [agosto](/consigli/dove-andare-ad-agosto). Todas las etapas, de [Cusco](/destinazioni/peru/cusco) a [Machu Picchu](/destinazioni/peru/machu-picchu) y el [lago Titicaca](/destinazioni/peru/lago-titicaca), están en la página de [Perú](/destinazioni/peru).`,
    },
  },
}
