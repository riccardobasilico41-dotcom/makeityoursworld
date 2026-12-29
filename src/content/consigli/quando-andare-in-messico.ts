import type { Consiglio } from './tipi'

/*
 * Note di redazione (non visibili). Verifica: 29 dicembre 2026.
 *
 * Parole chiave: it «quando andare in Messico», «periodo migliore per andare in Messico», «Messico
 * mese per mese», «quando andare nello Yucatán»; en «best time to visit Mexico», «when to visit
 * Mexico», «Mexico weather by month»; es «cuándo viajar a México», «mejor época para viajar a México».
 *
 * Dati del sito: src/content/paesi-mesi/messico.ts (voti, temperature e pioggia di Mérida/Yucatán);
 * viaggi messico-beach-life, messico-island-hopping, messico-yucatan-completo,
 * messico-dia-de-los-muertos, messico-cdmx-baja-california (stagioni di squalo balena, balene,
 * Día de los Muertos, nortes). Prima persona solo dove i viaggi la danno: più viaggi di Rick in
 * Messico, d'estate e d'inverno; Chichén Itzá visitata quattro volte; bioluminescenza a Holbox.
 *
 * Fonti dei fatti non personali:
 * - Uragani atlantici 1 giugno-30 novembre, grosso tra agosto e ottobre; Pacifico orientale
 *   15 maggio-30 novembre: NOAA CPC https://cpc.ncep.noaa.gov/products/outlooks/Background.html ;
 *   https://www.cpc.ncep.noaa.gov/products/Epac_hurr/Background.html
 * - Sargasso: 2025 e 2026 i due anni peggiori; arrivi già da gennaio 2026; 138.000 t raccolte in
 *   Quintana Roo nel 2026: USF Optical Oceanography Lab, bollettini 07 e 08/2026
 *   https://optics.marine.usf.edu/projects/SaWS/pdf/Sargassum_outlook_2026_bulletin07_USF.pdf ;
 *   Por Esto 4/7/2026 e 1/10/2026 (poresto.com). I mesi di picco «primavera-fine estate» sono una
 *   sintesi dei bollettini, non una data ufficiale.
 * - Piogge a Città del Messico 15 maggio-30 novembre 2026, più forti maggio-settembre: SMN citato
 *   da tusbuenasnoticias.com 19/5/2026.
 * - Santuari della farfalla monarca aperti 20/11/2026-31/3/2027 (Turismo Michoacán, via
 *   grupoanimal.mx ed elcongresista.mx).
 * - Pasqua 2027 il 28 marzo (Settimana Santa 21-28 marzo); calendario SEP 2026-27: vacanze
 *   invernali 21/12/2026-5/1/2027, Semana Santa 22/3-2/4/2027, scuole chiuse dal 10/7/2027:
 *   Infobae 16/7/2026.
 * - Squalo balena 15 maggio-17 settembre 2026: Por Esto 28/2/2026.
 * - Nortes da ottobre a marzo, circa 25 fronti freddi previsti sulla penisola nel 2026-27:
 *   Diario de Yucatán 25/9/2026.
 */
export const consiglioQuandoMessico: Consiglio = {
  slug: 'quando-andare-in-messico',
  aggiornato: '2026-12-29',
  immagine: '/images/messico/chichen-itza-castillo-riccardo.jpg',
  imageAlt: {
    it: 'La piramide di El Castillo a Chichén Itzá sotto un cielo azzurro con nuvole bianche, con un gruppo di visitatori sul prato',
    en: 'The El Castillo pyramid at Chichén Itzá under a blue sky with white clouds, with a group of visitors on the lawn',
    es: 'La pirámide de El Castillo en Chichén Itzá bajo un cielo azul con nubes blancas, con un grupo de visitantes en el césped',
  },
  viaggi: [
    'messico-beach-life',
    'messico-yucatan-completo',
    'messico-island-hopping',
    'messico-dia-de-los-muertos',
    'messico-cdmx-baja-california',
  ],
  testi: {
    it: {
      titolo: 'Quando andare in Messico: mesi migliori, uragani e sargasso',
      titoloSeo: 'Quando andare in Messico: il periodo migliore',
      descrizione:
        'Quando andare in Messico: da dicembre ad aprile per Yucatán e Caraibi, uragani da giugno a novembre, sargasso, squalo balena e balene. Mese per mese.',
      lead:
        "Il periodo migliore per andare in Messico è la stagione secca, da dicembre ad aprile: poca pioggia, caldo sopportabile e nessun uragano. Da giugno a novembre piove di più ed è la stagione degli uragani, ma è anche il periodo dello squalo balena a Holbox.",
      corpo: `Per lo Yucatán e la Riviera Maya, il Messico che si visita di più, i mesi migliori sono **da dicembre a marzo**, con aprile ancora buono ma già molto caldo. **Novembre** apre la stagione secca. **Da maggio a ottobre** fanno caldo umido e piogge, e **dal 1° giugno al 30 novembre** è la stagione degli uragani nell'Atlantico. Il Messico però è grande: Città del Messico, Oaxaca e la Baja California hanno calendari diversi. In Messico sono stato più volte, d'estate e d'inverno, e qui metto insieme quello che ho visto con i dati dei viaggi del sito.

## Qual è il periodo migliore per andare in Messico?

Dipende da cosa si cerca:

- **Mare dei Caraibi, cenote e siti maya:** da dicembre ad aprile.
- **Squalo balena a Holbox e Isla Mujeres:** da metà maggio a metà settembre (nel 2026 la stagione è andata dal 15 maggio al 17 settembre).
- **Balene grigie in Baja California:** da metà febbraio a fine marzo, con le madri e i piccoli nelle lagune.
- **Día de los Muertos:** le notti del 31 ottobre, 1 e 2 novembre, meglio a Oaxaca.
- **Farfalle monarca in Michoacán:** i santuari sono aperti dal 20 novembre 2026 al 31 marzo 2027.

Se il viaggio è il primo e si vuole un po' di tutto, **febbraio e marzo** mettono d'accordo quasi tutto: Yucatán asciutto, balene in Baja, Città del Messico soleggiata.

## Il Messico mese per mese

Temperature medie di Mérida, nello Yucatán: sulla costa caraibica fa un po' meno caldo, a Città del Messico molto meno per via della quota.

| Mese | Max/min | Pioggia | Giudizio | Da sapere |
|---|---|---|---|---|
| Gennaio | 31/17 °C | poca | ideale | nortes: vento e mare mosso qualche giorno |
| Febbraio | 32/18 °C | poca | ideale | balene grigie in Baja |
| Marzo | 35/19 °C | poca | ideale | Settimana Santa (21-28 marzo 2027): tutto pieno |
| Aprile | 36/21 °C | poca | buono | caldo forte nei siti senza ombra |
| Maggio | 37/22 °C | media | sconsigliato | il mese più caldo; da metà mese lo squalo balena |
| Giugno | 35/23 °C | molta | sconsigliato | inizia la stagione degli uragani |
| Luglio | 35/23 °C | molta | sconsigliato | squalo balena al massimo, vacanze messicane |
| Agosto | 35/23 °C | molta | sconsigliato | squalo balena; uragani più probabili |
| Settembre | 34/23 °C | molta | sconsigliato | picco degli uragani |
| Ottobre | 33/21 °C | media | sconsigliato | fine mese: Día de los Muertos |
| Novembre | 32/19 °C | poca | buono | comincia la stagione secca; Hanal Pixán a Mérida |
| Dicembre | 31/18 °C | poca | ideale | Natale e Capodanno: Riviera Maya piena e cara |

## Stagione secca e stagione delle piogge

Nello Yucatán la stagione secca va più o meno **da novembre ad aprile**. Il cielo è spesso limpido, le serate fresche, il mare calmo quasi sempre. L'unico disturbo sono i **nortes**, i fronti freddi che da ottobre a marzo portano vento da nord e un paio di giorni di mare mosso: per la stagione 2026-27 il servizio meteo messicano ne prevede circa 25 sulla penisola. In quei giorni le gite in barca possono saltare, quindi conviene lasciare un giorno di margine per Isla Contoy o le uscite di snorkeling.

**Maggio** è il mese più caldo, con massime sui 37 °C a Mérida: a Chichén Itzá, Uxmal o Calakmul si entra all'apertura e si esce prima di mezzogiorno. Io a Chichén Itzá sono stato quattro volte, e il consiglio vale in ogni stagione: alle 8, prima dei pullman da Cancún.

**Da giugno a ottobre** piove spesso, di solito con acquazzoni nel pomeriggio, e l'umidità è alta. Si viaggia lo stesso, e i prezzi sono più bassi, ma serve flessibilità.

## Quando c'è la stagione degli uragani in Messico?

Sulla costa caraibica e nel Golfo la stagione degli uragani atlantici va **dal 1° giugno al 30 novembre**, con il grosso tra **agosto e ottobre**. Sul Pacifico, da Los Cabos a Puerto Escondido, la stagione comincia prima, il **15 maggio**, e il picco è tra luglio e settembre. Un uragano non è frequente in una singola settimana, ma quando arriva chiude aeroporti e traghetti per giorni. Chi parte in questi mesi fa un'assicurazione che copra il maltempo e tiene l'ultima notte vicino all'aeroporto.

## Quando c'è il sargasso a Cancún e Tulum?

Il sargasso è l'alga bruna che arriva dall'Atlantico sulle spiagge del Quintana Roo, da Cancún a Mahahual. Negli ultimi anni è arrivato in quantità soprattutto **dalla primavera alla fine dell'estate**, ma nel 2026 i primi arrivi ci sono stati già a gennaio. Il **2025 e il 2026 sono stati i due anni peggiori mai registrati**: nel 2026 in Quintana Roo ne sono state raccolte circa 138.000 tonnellate. Ci sono giorni in cui una spiaggia è pulita e quella a dieci chilometri no. Prima di scegliere l'hotel conviene guardare i bollettini aggiornati della Red de Monitoreo del Sargazo. Per scegliere l'isola c'è la guida a [Holbox, Cozumel, Isla Mujeres o Isla Contoy](/consigli/holbox-cozumel-isla-mujeres-o-contoy).

## Quando c'è lo squalo balena?

A Holbox e Isla Mujeres **da metà maggio a metà settembre**, con luglio e agosto come mesi migliori. È l'escursione che consiglio di più in tutto il Messico: otto ore in barca, e si nuota accanto al pesce più grande del mondo. Il prezzo da pagare è l'estate: caldo, piogge e uragani possibili. A Holbox, nella stessa stagione, la sera c'è anche la **bioluminescenza** a Punta Mosquito, per me uno dei momenti più belli dei viaggi in Messico. I giorni sull'isola sono nel viaggio [Messico island hopping](/viaggi/messico-island-hopping).

## Città del Messico, Oaxaca e la Baja California

- **Città del Messico** sta a 2.240 metri: d'inverno le notti sono fresche e le giornate asciutte e soleggiate. La stagione delle piogge nel 2026 è andata dal 15 maggio al 30 novembre, con gli acquazzoni più forti da maggio a settembre. Tra novembre e maggio, nella stagione secca, l'inquinamento dell'aria raggiunge i picchi più alti.
- **Oaxaca e il Día de los Muertos:** le tre notti dei morti sono il 31 ottobre e l'1 e 2 novembre. Gli alloggi in quei giorni costano il doppio o il triplo e vanno presi 4-6 mesi prima. Il giro completo è nel viaggio [Día de los Muertos](/viaggi/messico-dia-de-los-muertos).
- **Baja California Sur:** dicembre e gennaio hanno lo squalo balena a La Paz e le megattere, febbraio e marzo sono i mesi pieni con le balene grigie e la balenottera azzurra a Loreto, da maggio a ottobre fa molto caldo e niente balene. Tutto nel viaggio [Città del Messico e Baja California](/viaggi/messico-cdmx-baja-california).

## Quando costa meno andare in Messico?

I mesi più cari sono **dicembre-gennaio**, la **Settimana Santa** e **luglio-agosto**, quando viaggiano anche i messicani: nel calendario scolastico 2026-27 le vacanze di Natale vanno dal 21 dicembre al 5 gennaio, quelle di Pasqua dal 22 marzo al 2 aprile, e l'estate da metà luglio. Costano meno **maggio-giugno** e **settembre-novembre**, con il rischio del caldo, delle piogge e degli uragani. Il budget giorno per giorno è nella guida a [quanto costa un viaggio in Messico](/consigli/quanto-costa-un-viaggio-in-messico).

## Domande frequenti

**Qual è il mese migliore per andare in Messico?**
Per lo Yucatán e la Riviera Maya, febbraio e marzo: stagione secca, mare calmo, caldo sopportabile. Dicembre e gennaio sono ugualmente belli ma più cari e più affollati.

**Quando non andare in Messico?**
Da agosto a ottobre se si vuole il mare dei Caraibi senza rischi: è il picco degli uragani, piove spesso e il sargasso può essere tanto. Anche maggio è pesante per il caldo nei siti maya.

**Quando andare al mare in Messico?**
Sui Caraibi da dicembre ad aprile. Per lo squalo balena serve l'estate, da metà maggio a metà settembre, accettando caldo e piogge.

**Qual è il periodo più caldo in Messico?**
Nello Yucatán aprile e maggio, con massime medie sui 36-37 °C a Mérida. Da giugno l'umidità sale e arrivano le piogge.

**Quando andare nello Yucatán?**
Da novembre ad aprile, la stagione secca. Nei siti maya si entra all'apertura, alle 8, in ogni stagione.

**Si può andare in Messico ad agosto?**
Sì, ed è la stagione dello squalo balena, ma è il mese più caro per i voli, fa caldo umido e gli uragani sono più probabili: serve un'assicurazione e qualche giorno di margine.

Per scegliere tra Messico e Costa Rica c'è il [confronto tra i due Paesi](/consigli/messico-o-costa-rica); per le idee mese per mese, le guide su dove andare a [gennaio](/consigli/dove-andare-a-gennaio), [febbraio](/consigli/dove-andare-a-febbraio) e [marzo](/consigli/dove-andare-a-marzo). Tappe, cenote e ristoranti sono nella pagina del [Messico](/destinazioni/messico), nella guida a [quali cenote scegliere](/consigli/quali-cenote-scegliere) e in quella su [dove mangiare a Mérida](/consigli/dove-mangiare-a-merida).`,
    },
    en: {
      titolo: 'Best time to visit Mexico: months, hurricanes and sargassum',
      titoloSeo: 'Best time to visit Mexico: month by month',
      descrizione:
        'The best time to visit Mexico: December to April for Yucatán and the Caribbean, hurricanes June to November, sargassum, whale sharks and whales. By month.',
      lead:
        'The best time to visit Mexico is the dry season, from December to April: little rain, bearable heat and no hurricanes. June to November is wetter and is hurricane season, but it is also whale shark season in Holbox.',
      corpo: `For Yucatán and the Riviera Maya, the most visited part of Mexico, the best months are **December to March**, with April still good but already very hot. **November** opens the dry season. **May to October** brings humid heat and rain, and **1 June to 30 November** is the Atlantic hurricane season. Mexico is a big country, though: Mexico City, Oaxaca and Baja California run on different calendars. I have been to Mexico several times, in summer and in winter, and this guide puts together what I saw with the data from the trips on this site.

## When is the best time to visit Mexico?

It depends on what you are after:

- **Caribbean beaches, cenotes and Maya sites:** December to April.
- **Whale sharks off Holbox and Isla Mujeres:** mid-May to mid-September (in 2026 the season ran from 15 May to 17 September).
- **Grey whales in Baja California:** mid-February to late March, with mothers and calves in the lagoons.
- **Day of the Dead:** the nights of 31 October, 1 and 2 November, best in Oaxaca.
- **Monarch butterflies in Michoacán:** the sanctuaries are open from 20 November 2026 to 31 March 2027.

For a first trip with a bit of everything, **February and March** suit almost everything: dry Yucatán, whales in Baja, sunny Mexico City.

## Mexico weather by month

Average temperatures for Mérida, in Yucatán: the Caribbean coast is slightly less hot, Mexico City much cooler because of the altitude.

| Month | High/low | Rain | Verdict | Good to know |
|---|---|---|---|---|
| January | 31/17 °C | low | ideal | nortes: wind and rough sea on some days |
| February | 32/18 °C | low | ideal | grey whales in Baja |
| March | 35/19 °C | low | ideal | Holy Week (21-28 March 2027): everything full |
| April | 36/21 °C | low | good | strong heat at sites without shade |
| May | 37/22 °C | medium | not advised | hottest month; whale sharks from mid-month |
| June | 35/23 °C | high | not advised | hurricane season starts |
| July | 35/23 °C | high | not advised | whale shark peak, Mexican holidays |
| August | 35/23 °C | high | not advised | whale sharks; hurricanes more likely |
| September | 34/23 °C | high | not advised | hurricane peak |
| October | 33/21 °C | medium | not advised | end of month: Day of the Dead |
| November | 32/19 °C | low | good | dry season begins; Hanal Pixán in Mérida |
| December | 31/18 °C | low | ideal | Christmas and New Year: Riviera Maya full and pricey |

## Dry season and rainy season

In Yucatán the dry season runs roughly **from November to April**. Skies are often clear, evenings cool and the sea almost always calm. The only nuisance is the **nortes**, cold fronts that between October and March bring northerly wind and a couple of days of rough sea: for 2026-27 the Mexican weather service expects about 25 of them over the peninsula. Boat trips can be cancelled on those days, so leave a spare day for Isla Contoy or snorkelling trips.

**May** is the hottest month, with highs around 37 °C in Mérida: at Chichén Itzá, Uxmal or Calakmul go in at opening time and leave before noon. I have been to Chichén Itzá four times, and the advice holds in every season: be there at 8 am, before the coaches from Cancún.

**From June to October** it rains often, usually in afternoon downpours, and humidity is high. You can still travel, and prices are lower, but you need to be flexible.

## When is hurricane season in Mexico?

On the Caribbean and Gulf coasts the Atlantic hurricane season runs **from 1 June to 30 November**, with most storms between **August and October**. On the Pacific side, from Los Cabos to Puerto Escondido, it starts earlier, on **15 May**, and peaks from July to September. A hurricane in any given week is not common, but when one hits it closes airports and ferries for days. If you travel in these months, get insurance that covers bad weather and spend the last night near the airport.

## When is sargassum season in Cancún and Tulum?

Sargassum is the brown seaweed that drifts in from the Atlantic onto the beaches of Quintana Roo, from Cancún to Mahahual. In recent years it has arrived in large amounts mostly **from spring to late summer**, but in 2026 the first landings came as early as January. **2025 and 2026 were the two worst years on record**: in 2026 about 138,000 tonnes were collected in Quintana Roo. One beach can be clean while another ten kilometres away is not. Check the latest reports from the Red de Monitoreo del Sargazo before choosing a hotel. To pick an island, see [Holbox, Cozumel, Isla Mujeres or Isla Contoy](/consigli/holbox-cozumel-isla-mujeres-o-contoy).

## When is whale shark season?

Off Holbox and Isla Mujeres **from mid-May to mid-September**, with July and August the best months. It is the trip I recommend most in all of Mexico: eight hours on a boat, swimming next to the biggest fish in the world. The price is summer: heat, rain and possible hurricanes. In the same season Holbox also has **bioluminescence** at Punta Mosquito in the evening, for me one of the best moments of my trips to Mexico. The island days are in the [Mexico island hopping](/viaggi/messico-island-hopping) trip.

## Mexico City, Oaxaca and Baja California

- **Mexico City** sits at 2,240 metres: in winter the nights are cool and the days dry and sunny. In 2026 the rainy season ran from 15 May to 30 November, with the heaviest downpours from May to September. Between November and May, in the dry season, air pollution reaches its highest peaks.
- **Oaxaca and the Day of the Dead:** the three nights are 31 October and 1 and 2 November. Accommodation costs two or three times more on those dates and should be booked 4-6 months ahead. The full route is in the [Day of the Dead](/viaggi/messico-dia-de-los-muertos) trip.
- **Baja California Sur:** December and January have whale sharks at La Paz and humpbacks; February and March are the full months, with grey whales and blue whales at Loreto; May to October is very hot, with no whales. All in the [Mexico City and Baja California](/viaggi/messico-cdmx-baja-california) trip.

## When is Mexico cheapest?

The priciest periods are **December-January**, **Holy Week** and **July-August**, when Mexicans travel too: in the 2026-27 school calendar the Christmas break runs from 21 December to 5 January, the Easter break from 22 March to 2 April, and summer from mid-July. **May-June** and **September-November** cost less, with the risk of heat, rain and hurricanes. The day-by-day budget is in the guide to [how much a trip to Mexico costs](/consigli/quanto-costa-un-viaggio-in-messico).

## Frequently asked questions

**What is the best month to visit Mexico?**
For Yucatán and the Riviera Maya, February and March: dry season, calm sea, bearable heat. December and January are just as good but pricier and busier.

**When should you not go to Mexico?**
August to October if you want the Caribbean without risk: it is the hurricane peak, it rains often and sargassum can be heavy. May is also tough because of the heat at the Maya sites.

**When is the best time for beaches in Mexico?**
On the Caribbean, December to April. For whale sharks you need summer, from mid-May to mid-September, and must accept heat and rain.

**What is the hottest month in Mexico?**
In Yucatán, April and May, with average highs around 36-37 °C in Mérida. From June humidity rises and the rains arrive.

**When is the best time to visit Yucatán?**
From November to April, the dry season. At the Maya sites, go in at opening time, 8 am, in any season.

**Can you visit Mexico in August?**
Yes, and it is whale shark season, but it is the most expensive month for flights, the heat is humid and hurricanes are more likely: get insurance and keep a few spare days.

To choose between Mexico and Costa Rica, see the [comparison of the two](/consigli/messico-o-costa-rica); for month-by-month ideas, the guides to where to travel in [January](/consigli/dove-andare-a-gennaio), [February](/consigli/dove-andare-a-febbraio) and [March](/consigli/dove-andare-a-marzo). Places, cenotes and restaurants are on the [Mexico](/destinazioni/messico) page, in the guide to [which cenotes to choose](/consigli/quali-cenote-scegliere) and in [where to eat in Mérida](/consigli/dove-mangiare-a-merida).`,
    },
    es: {
      titolo: 'Cuándo viajar a México: mejores meses, huracanes y sargazo',
      titoloSeo: 'Cuándo viajar a México: la mejor época',
      descrizione:
        'Cuándo viajar a México: de diciembre a abril para Yucatán y el Caribe, huracanes de junio a noviembre, sargazo, tiburón ballena y ballenas. Mes a mes.',
      lead:
        'La mejor época para viajar a México es la temporada seca, de diciembre a abril: poca lluvia, calor llevadero y sin huracanes. De junio a noviembre llueve más y es temporada de huracanes, pero también es la del tiburón ballena en Holbox.',
      corpo: `Para Yucatán y la Riviera Maya, la parte de México más visitada, los mejores meses son **de diciembre a marzo**, con abril todavía bueno pero ya muy caluroso. **Noviembre** abre la temporada seca. **De mayo a octubre** hay calor húmedo y lluvias, y **del 1 de junio al 30 de noviembre** es la temporada de huracanes en el Atlántico. Pero México es enorme: Ciudad de México, Oaxaca y Baja California tienen calendarios distintos. He estado en México varias veces, en verano y en invierno, y aquí junto lo que vi con los datos de los viajes de la web.

## ¿Cuál es la mejor época para viajar a México?

Depende de lo que busques:

- **Playas del Caribe, cenotes y sitios mayas:** de diciembre a abril.
- **Tiburón ballena en Holbox e Isla Mujeres:** de mediados de mayo a mediados de septiembre (en 2026 la temporada fue del 15 de mayo al 17 de septiembre).
- **Ballena gris en Baja California:** de mediados de febrero a finales de marzo, con las madres y las crías en las lagunas.
- **Día de Muertos:** las noches del 31 de octubre y el 1 y 2 de noviembre, mejor en Oaxaca.
- **Mariposa monarca en Michoacán:** los santuarios abren del 20 de noviembre de 2026 al 31 de marzo de 2027.

Para un primer viaje con un poco de todo, **febrero y marzo** encajan con casi todo: Yucatán seco, ballenas en Baja, Ciudad de México soleada.

## El clima de México mes a mes

Temperaturas medias de Mérida, en Yucatán: en la costa del Caribe hace algo menos de calor, en Ciudad de México mucho menos por la altitud.

| Mes | Máx/mín | Lluvia | Valoración | A tener en cuenta |
|---|---|---|---|---|
| Enero | 31/17 °C | poca | ideal | nortes: viento y mar picado algunos días |
| Febrero | 32/18 °C | poca | ideal | ballena gris en Baja |
| Marzo | 35/19 °C | poca | ideal | Semana Santa (21-28 de marzo de 2027): todo lleno |
| Abril | 36/21 °C | poca | bueno | calor fuerte en los sitios sin sombra |
| Mayo | 37/22 °C | media | no recomendado | el mes más caluroso; tiburón ballena desde mediados |
| Junio | 35/23 °C | mucha | no recomendado | empieza la temporada de huracanes |
| Julio | 35/23 °C | mucha | no recomendado | tiburón ballena en su mejor momento, vacaciones mexicanas |
| Agosto | 35/23 °C | mucha | no recomendado | tiburón ballena; huracanes más probables |
| Septiembre | 34/23 °C | mucha | no recomendado | pico de huracanes |
| Octubre | 33/21 °C | media | no recomendado | a final de mes, Día de Muertos |
| Noviembre | 32/19 °C | poca | bueno | empieza la temporada seca; Hanal Pixán en Mérida |
| Diciembre | 31/18 °C | poca | ideal | Navidad y Año Nuevo: Riviera Maya llena y cara |

## Temporada seca y temporada de lluvias

En Yucatán la temporada seca va más o menos **de noviembre a abril**. El cielo suele estar despejado, las noches frescas y el mar casi siempre en calma. La única molestia son los **nortes**, los frentes fríos que de octubre a marzo traen viento del norte y un par de días de mar picado: para la temporada 2026-27 el servicio meteorológico mexicano prevé unos 25 en la península. Esos días las excursiones en barco pueden cancelarse, así que conviene dejar un día de margen para Isla Contoy o el snorkel.

**Mayo** es el mes más caluroso, con máximas de unos 37 °C en Mérida: en Chichén Itzá, Uxmal o Calakmul se entra a la apertura y se sale antes del mediodía. Yo he estado cuatro veces en Chichén Itzá, y el consejo vale en cualquier época: a las 8, antes de los autobuses de Cancún.

**De junio a octubre** llueve a menudo, normalmente con chaparrones por la tarde, y la humedad es alta. Se puede viajar, y los precios bajan, pero hace falta flexibilidad.

## ¿Cuándo es la temporada de huracanes en México?

En el Caribe y el Golfo la temporada de huracanes del Atlántico va **del 1 de junio al 30 de noviembre**, con la mayoría de tormentas **entre agosto y octubre**. En el Pacífico, de Los Cabos a Puerto Escondido, empieza antes, el **15 de mayo**, y el pico es de julio a septiembre. Un huracán en una semana concreta no es frecuente, pero cuando llega cierra aeropuertos y ferris varios días. Si viajas en estos meses, contrata un seguro que cubra el mal tiempo y pasa la última noche cerca del aeropuerto.

## ¿Cuándo hay sargazo en Cancún y Tulum?

El sargazo es el alga parda que llega del Atlántico a las playas de Quintana Roo, de Cancún a Mahahual. En los últimos años ha llegado en grandes cantidades sobre todo **de la primavera al final del verano**, pero en 2026 los primeros arribos llegaron ya en enero. **2025 y 2026 fueron los dos peores años registrados**: en 2026 se recogieron en Quintana Roo unas 138.000 toneladas. Una playa puede estar limpia y otra a diez kilómetros no. Antes de elegir hotel, mira los boletines actualizados de la Red de Monitoreo del Sargazo. Para elegir isla está la guía de [Holbox, Cozumel, Isla Mujeres o Isla Contoy](/consigli/holbox-cozumel-isla-mujeres-o-contoy).

## ¿Cuándo hay tiburón ballena?

En Holbox e Isla Mujeres **de mediados de mayo a mediados de septiembre**, con julio y agosto como mejores meses. Es la excursión que más recomiendo de todo México: ocho horas en barco y se nada junto al pez más grande del mundo. El precio es el verano: calor, lluvias y posibles huracanes. En Holbox, en la misma temporada, por la noche está además la **bioluminiscencia** de Punta Mosquito, para mí uno de los mejores momentos de mis viajes a México. Los días en la isla están en el viaje [México island hopping](/viaggi/messico-island-hopping).

## Ciudad de México, Oaxaca y Baja California

- **Ciudad de México** está a 2.240 metros: en invierno las noches son frescas y los días secos y soleados. En 2026 la temporada de lluvias fue del 15 de mayo al 30 de noviembre, con los chaparrones más fuertes de mayo a septiembre. Entre noviembre y mayo, en la temporada seca, la contaminación del aire alcanza sus picos.
- **Oaxaca y el Día de Muertos:** las tres noches son el 31 de octubre y el 1 y 2 de noviembre. El alojamiento esos días cuesta el doble o el triple y se reserva con 4-6 meses de antelación. La ruta completa está en el viaje del [Día de Muertos](/viaggi/messico-dia-de-los-muertos).
- **Baja California Sur:** diciembre y enero tienen tiburón ballena en La Paz y ballenas jorobadas; febrero y marzo son los meses plenos, con ballena gris y ballena azul en Loreto; de mayo a octubre hace mucho calor y no hay ballenas. Todo en el viaje [Ciudad de México y Baja California](/viaggi/messico-cdmx-baja-california).

## ¿Cuándo es más barato viajar a México?

Las épocas más caras son **diciembre-enero**, la **Semana Santa** y **julio-agosto**, cuando también viajan los mexicanos: en el calendario escolar 2026-27 las vacaciones de Navidad van del 21 de diciembre al 5 de enero, las de Semana Santa del 22 de marzo al 2 de abril, y el verano desde mediados de julio. Cuestan menos **mayo-junio** y **septiembre-noviembre**, con el riesgo del calor, las lluvias y los huracanes. El presupuesto día a día está en la guía de [cuánto cuesta un viaje a México](/consigli/quanto-costa-un-viaggio-in-messico).

## Preguntas frecuentes

**¿Cuál es el mejor mes para viajar a México?**
Para Yucatán y la Riviera Maya, febrero y marzo: temporada seca, mar en calma, calor llevadero. Diciembre y enero son igual de buenos pero más caros y concurridos.

**¿Cuándo no conviene viajar a México?**
De agosto a octubre si quieres el Caribe sin riesgos: es el pico de huracanes, llueve a menudo y puede haber mucho sargazo. Mayo también es duro por el calor en los sitios mayas.

**¿Cuándo ir a la playa en México?**
En el Caribe, de diciembre a abril. Para el tiburón ballena hace falta el verano, de mediados de mayo a mediados de septiembre, aceptando calor y lluvias.

**¿Cuál es el mes más caluroso en México?**
En Yucatán, abril y mayo, con máximas medias de unos 36-37 °C en Mérida. Desde junio sube la humedad y llegan las lluvias.

**¿Cuándo ir a Yucatán?**
De noviembre a abril, la temporada seca. En los sitios mayas se entra a la apertura, a las 8, en cualquier época.

**¿Se puede viajar a México en agosto?**
Sí, y es temporada de tiburón ballena, pero es el mes más caro para volar, el calor es húmedo y los huracanes son más probables: hace falta seguro y algunos días de margen.

Para elegir entre México y Costa Rica está la [comparación entre los dos](/consigli/messico-o-costa-rica); para ideas mes a mes, las guías de dónde viajar en [enero](/consigli/dove-andare-a-gennaio), [febrero](/consigli/dove-andare-a-febbraio) y [marzo](/consigli/dove-andare-a-marzo). Lugares, cenotes y restaurantes están en la página de [México](/destinazioni/messico), en la guía de [qué cenotes elegir](/consigli/quali-cenote-scegliere) y en [dónde comer en Mérida](/consigli/dove-mangiare-a-merida).`,
    },
  },
}
