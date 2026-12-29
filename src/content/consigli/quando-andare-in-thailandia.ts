import type { Consiglio } from './tipi'

/*
 * Note di redazione (non visibili). Verifica: 29 dicembre 2026.
 *
 * Parole chiave: it «quando andare in Thailandia», «periodo migliore per andare in Thailandia»,
 * «Thailandia mese per mese», «Thailandia ad agosto»; en «best time to visit Thailand», «when to
 * visit Thailand», «Thailand weather by month»; es «cuándo viajar a Tailandia», «mejor época para
 * viajar a Tailandia».
 *
 * Non duplica thailandia-quale-mare-quando (Andamane o Golfo, isola per isola): qui la risposta
 * generale mese per mese per tutto il Paese, Bangkok e nord compresi, con rimando a quella guida
 * per la scelta della costa.
 *
 * Dati del sito: src/content/paesi-mesi/thailandia.ts (voti, temperature e pioggia di
 * Phuket/Krabi); src/content/paesi/thailandia.ts (stagioni sfasate delle due coste, Similan chiuse
 * da metà maggio a metà ottobre, Songkran, Loi Krathong, Full Moon Party); viaggi thailandia
 * (giro di marzo 2025 da Bangkok a Khao Sok, Krabi e Phi Phi; a Khao Sok la sera può piovere
 * anche in stagione) e thailandia-nord (stagione fresca novembre-febbraio, fumo degli incendi
 * agricoli, Elephant Nature Park visitato da Rick).
 *
 * Fonti dei fatti non personali:
 * - Stagioni ufficiali: calda da metà febbraio a metà maggio, piovosa da metà maggio a metà ottobre,
 *   fresca da metà ottobre a metà febbraio: Thailand.go.th https://thailand.go.th/issue-focus-detail/009_142 ;
 *   inizio della stagione delle piogge 2026 il 15 maggio, costa est del Sud piovosa fino a dicembre:
 *   Thai Meteorological Department via nationthailand.com (2026).
 * - Fumo agricolo e inquinamento a Chiang Mai: governo britannico, Foreign travel advice Thailand,
 *   Health https://www.gov.uk/foreign-travel-advice/thailand/health (nessuna data ufficiale dei mesi:
 *   nel testo «intorno a marzo» come nei dati del sito).
 * - Loi Krathong 2027 stimato al 14 novembre, Yi Peng a Chiang Mai 13-15 novembre (calendario
 *   lunare, date non ufficiali): umetravel.com e tripcabinet.com (verificato 29/12/2026).
 * - Capodanno cinese 2027: 6 febbraio.
 */
export const consiglioQuandoThailandia: Consiglio = {
  slug: 'quando-andare-in-thailandia',
  aggiornato: '2026-12-29',
  immagine: '/images/thailandia/cheow-lan-torri-riccardo.jpg',
  imageAlt: {
    it: "Due torri di roccia calcarea coperte di vegetazione sul lago Cheow Lan, a Khao Sok, con gli schizzi d'acqua della barca in primo piano",
    en: 'Two limestone towers covered in vegetation on Cheow Lan Lake, Khao Sok, with spray from the boat in the foreground',
    es: 'Dos torres de piedra caliza cubiertas de vegetación en el lago Cheow Lan, en Khao Sok, con salpicaduras de la barca en primer plano',
  },
  viaggi: ['thailandia', 'thailandia-nord'],
  testi: {
    it: {
      titolo: 'Quando andare in Thailandia: mesi migliori, monsoni e feste',
      titoloSeo: 'Quando andare in Thailandia: il periodo migliore',
      descrizione:
        'Quando andare in Thailandia: da novembre a marzo per Bangkok, il nord e le Andamane, il Golfo anche d\'estate, monsone da maggio a ottobre. Mese per mese, con le feste.',
      lead:
        "Il periodo migliore per andare in Thailandia è la stagione fresca e secca, da novembre a febbraio, con marzo e aprile ancora buoni ma molto caldi. Da maggio a ottobre piove di più, ma le isole del Golfo restano una buona scelta anche d'estate.",
      corpo: `Per un giro classico, Bangkok, il nord e il mare delle Andamane, i mesi migliori sono **da novembre a febbraio**: meno caldo, poca pioggia, mare calmo a Phuket, Krabi e Phi Phi. **Marzo e aprile** sono ancora asciutti ma i più caldi dell'anno. **Da metà maggio a metà ottobre** è la stagione delle piogge, e sulle Andamane il mare si muove. La Thailandia però ha due mari con stagioni sfasate: quando piove a Phuket, Koh Samui è spesso al sole. Io la Thailandia l'ho vista in più viaggi, e il giro verso il mare del sud l'ho fatto a marzo 2025, in piena stagione secca sulle Andamane.

## Qual è il periodo migliore per andare in Thailandia?

Dipende da dove si va:

- **Bangkok e il centro:** da novembre a febbraio, nella stagione fresca.
- **Il nord, Chiang Mai e Chiang Rai:** da novembre a febbraio. Intorno a marzo può arrivare il fumo degli incendi agricoli.
- **Mare delle Andamane, Phuket, Krabi, Phi Phi e Similan:** da novembre ad aprile.
- **Golfo di Thailandia, Koh Samui, Phangan e Tao:** da gennaio ad aprile e da luglio a settembre.

Se il viaggio è il primo e si vuole un po' di tutto, **gennaio e febbraio** mettono d'accordo tutto: nord fresco, Bangkok sopportabile, tutte e due le coste asciutte.

## Le tre stagioni della Thailandia

Il servizio meteorologico thailandese divide l'anno in tre stagioni:

- **Fresca, da metà ottobre a metà febbraio:** è l'alta stagione. Al nord le mattine sono fresche, a Bangkok si cammina senza sudare troppo.
- **Calda, da metà febbraio a metà maggio:** le massime salgono sopra i 34 °C, ad aprile spesso di più. Il mare delle Andamane è ancora al suo meglio.
- **Delle piogge, da metà maggio a metà ottobre:** nel 2026 è cominciata il 15 maggio. Piove soprattutto con acquazzoni di poche ore, ma sulle Andamane il monsone di sud-ovest porta mare mosso e gite in barca annullate. Sulla costa est del Sud, cioè sul Golfo, la pioggia arriva più tardi e dura fino a dicembre.

## La Thailandia mese per mese

Temperature medie di Phuket e Krabi, sul mare delle Andamane: Bangkok è simile, il nord è più fresco d'inverno.

| Mese | Max/min | Pioggia | Giudizio | Da sapere |
|---|---|---|---|---|
| Gennaio | 33/25 °C | poca | ideale | alta stagione su tutte e due le coste |
| Febbraio | 34/25 °C | poca | ideale | Capodanno cinese il 6 febbraio 2027 |
| Marzo | 34/25 °C | media | ideale | al nord possibile fumo degli incendi agricoli |
| Aprile | 34/26 °C | molta | buono | il mese più caldo; Songkran dal 13 al 15 |
| Maggio | 33/26 °C | molta | sconsigliato | arriva il monsone sulle Andamane; Similan chiuse da metà mese |
| Giugno | 32/26 °C | molta | sconsigliato | meglio il Golfo |
| Luglio | 32/25 °C | molta | sconsigliato | Andamane mosse: meglio Koh Samui |
| Agosto | 32/25 °C | molta | sconsigliato | Golfo buono, Andamane mosse |
| Settembre | 32/25 °C | molta | sconsigliato | Andamane mosse, Similan chiuse |
| Ottobre | 32/25 °C | molta | sconsigliato | le Similan riaprono il 15; il Golfo peggiora |
| Novembre | 32/25 °C | molta | buono | Andamane in stagione; Loi Krathong il 14 novembre 2027 |
| Dicembre | 32/24 °C | media | ideale | Natale e Capodanno: tutto pieno e caro |

## Il mare: Andamane o Golfo?

È la prima scelta da fare, e la regola è una: **prima si decide il mese, poi si sceglie la costa**. Il **mare delle Andamane**, a ovest, è asciutto da novembre ad aprile e prende il monsone da maggio a ottobre; il parco marino delle **Similan** è aperto solo dal 15 ottobre al 15 maggio. Il **Golfo**, a est, è al meglio da gennaio ad aprile e da luglio a settembre, e piove di più tra ottobre e dicembre. Isola per isola, con il calendario delle due coste, è tutto nella guida [Thailandia, quale mare e quando](/consigli/thailandia-quale-mare-quando).

Una cosa che ho visto di persona: «stagione secca» non vuol dire zero pioggia. A Khao Sok, nella giungla tra Bangkok e il mare, la sera può piovere anche a marzo. Il giro di undici giorni, da Bangkok a Khao Sok, Krabi e Koh Phi Phi, è nel viaggio [Thailandia, da Bangkok al mare del sud](/viaggi/thailandia).

## Bangkok e il nord

- **Bangkok** è calda tutto l'anno. Da novembre a febbraio è più sopportabile; ad aprile il caldo è pesante, e da maggio a ottobre arrivano gli acquazzoni del pomeriggio, che però durano poco. I [rooftop bar di Bangkok](/consigli/bangkok-rooftop-bar) sono all'aperto: con la pioggia chiudono le terrazze.
- **Chiang Mai, Pai e Chiang Rai** sono al meglio **da novembre a febbraio**, nella stagione fresca: le mattine in montagna sono fredde, serve un maglione. In certi periodi, di solito intorno a marzo, il nord è coperto dal fumo degli incendi di campi e boschi, e secondo il governo britannico l'inquinamento può raggiungere livelli pericolosi: prima di partire si guarda l'indice della qualità dell'aria. Tutto il giro, con l'Elephant Nature Park dove sono stato, è nel viaggio [Thailandia del nord in due settimane](/viaggi/thailandia-nord).

## Feste: Songkran, Loi Krathong e Capodanno cinese

- **Songkran**, il capodanno thailandese, dal **13 al 15 aprile**: il Paese diventa una grande battaglia d'acqua. Bellissimo ma caotico, con molti servizi chiusi e tutto prenotato.
- **Loi Krathong**, la festa delle ceste galleggianti, nella luna piena di novembre: nel 2027 cade intorno al **14 novembre**. A Chiang Mai negli stessi giorni c'è **Yi Peng**, con le lanterne che salgono in cielo.
- **Capodanno cinese**, il **6 febbraio 2027**: festa grande a Chinatown, a Bangkok.
- **Full Moon Party** a Koh Phangan ogni mese, con la luna piena: le date escono con un anno di anticipo.

## Si può andare in Thailandia d'estate?

Sì, con la costa giusta. **Luglio e agosto**, i mesi delle ferie italiane, sono stagione delle piogge sulle Andamane: mare mosso, bandiere rosse sulle spiagge di Phuket, gite in barca annullate e Similan chiuse. Il **Golfo** invece è nella sua seconda stagione buona: Koh Samui, Koh Phangan e Koh Tao sono la scelta più sicura. Bangkok e il nord si visitano lo stesso, mettendo in conto gli acquazzoni.

## Quando costa meno andare in Thailandia?

I mesi più cari sono **dicembre e gennaio**, con Natale e Capodanno che fanno salire molto i prezzi sulle isole, e il periodo di **Songkran**. Costano meno **maggio, giugno, settembre e ottobre**, la stagione delle piogge, quando gli hotel delle Andamane abbassano i prezzi. Il budget giorno per giorno è nella guida a [quanto costa un viaggio in Thailandia](/consigli/quanto-costa-un-viaggio-in-thailandia).

## Domande frequenti

**Qual è il mese migliore per andare in Thailandia?**
Gennaio e febbraio: stagione fresca e secca, nord piacevole e tutte e due le coste al sole. Novembre e dicembre sono ugualmente belli sulle Andamane, ma dicembre costa di più.

**Quando non andare in Thailandia?**
Da maggio a ottobre sul mare delle Andamane, per il monsone, e tra ottobre e dicembre nel Golfo. Ad aprile fa molto caldo ovunque.

**Si può andare in Thailandia ad agosto?**
Sì, scegliendo il Golfo, Koh Samui, Koh Phangan e Koh Tao, dove agosto è un mese buono. Phuket, Krabi e Phi Phi in agosto hanno mare mosso e piogge.

**Qual è il mese più caldo in Thailandia?**
Aprile, con massime oltre i 34 °C anche al mare, e a Bangkok di più. È anche il mese di Songkran.

**Quando andare a Chiang Mai?**
Da novembre a febbraio, nella stagione fresca. Intorno a marzo si controlla la qualità dell'aria per il fumo degli incendi agricoli.

**Quando piove in Thailandia?**
Da metà maggio a metà ottobre in quasi tutto il Paese; sulla costa del Golfo la pioggia dura fino a dicembre.

Per scegliere tra la Thailandia e l'Indonesia c'è il confronto [Bali o Thailandia](/consigli/bali-o-thailandia); per le idee mese per mese, le guide su dove andare a [gennaio](/consigli/dove-andare-a-gennaio), [febbraio](/consigli/dove-andare-a-febbraio) e [luglio](/consigli/dove-andare-a-luglio). Tutte le tappe, da [Bangkok](/destinazioni/thailandia/bangkok) a [Krabi](/destinazioni/thailandia/krabi) e [Chiang Mai](/destinazioni/thailandia/chiang-mai), sono nella pagina della [Thailandia](/destinazioni/thailandia).`,
    },
    en: {
      titolo: 'Best time to visit Thailand: months, monsoons and festivals',
      titoloSeo: 'Best time to visit Thailand: month by month',
      descrizione:
        'The best time to visit Thailand: November to March for Bangkok, the north and the Andaman coast, the Gulf in summer too, monsoon May to October. By month, with festivals.',
      lead:
        'The best time to visit Thailand is the cool, dry season, from November to February, with March and April still good but very hot. From May to October it rains more, but the Gulf islands remain a good choice in summer too.',
      corpo: `For a classic trip, Bangkok, the north and the Andaman coast, the best months are **November to February**: less heat, little rain, a calm sea in Phuket, Krabi and Phi Phi. **March and April** are still dry but the hottest of the year. **From mid-May to mid-October** is the rainy season, and the Andaman Sea gets rough. Thailand has two seas with opposite seasons, though: when it rains in Phuket, Koh Samui is often sunny. I have seen Thailand over several trips, and I did the route down to the southern sea in March 2025, in the middle of the Andaman dry season.

## When is the best time to visit Thailand?

It depends on where you go:

- **Bangkok and the centre:** November to February, in the cool season.
- **The north, Chiang Mai and Chiang Rai:** November to February. Around March farm-fire smoke can arrive.
- **Andaman coast, Phuket, Krabi, Phi Phi and the Similans:** November to April.
- **Gulf of Thailand, Koh Samui, Phangan and Tao:** January to April and July to September.

For a first trip with a bit of everything, **January and February** suit everything: a cool north, a bearable Bangkok, both coasts dry.

## Thailand's three seasons

The Thai weather service divides the year into three seasons:

- **Cool, mid-October to mid-February:** the high season. Mornings in the north are cool, and in Bangkok you can walk without sweating too much.
- **Hot, mid-February to mid-May:** highs climb above 34 °C, often more in April. The Andaman Sea is still at its best.
- **Rainy, mid-May to mid-October:** in 2026 it began on 15 May. Rain mostly comes in downpours of a few hours, but on the Andaman side the south-west monsoon brings rough seas and cancelled boat trips. On the east coast of the South, the Gulf, the rain arrives later and lasts until December.

## Thailand weather by month

Average temperatures for Phuket and Krabi, on the Andaman Sea: Bangkok is similar, the north cooler in winter.

| Month | High/low | Rain | Verdict | Good to know |
|---|---|---|---|---|
| January | 33/25 °C | low | ideal | high season on both coasts |
| February | 34/25 °C | low | ideal | Chinese New Year on 6 February 2027 |
| March | 34/25 °C | medium | ideal | possible farm-fire smoke in the north |
| April | 34/26 °C | high | good | the hottest month; Songkran 13-15 |
| May | 33/26 °C | high | not advised | monsoon reaches the Andaman coast; Similans close mid-month |
| June | 32/26 °C | high | not advised | the Gulf is better |
| July | 32/25 °C | high | not advised | rough Andaman Sea: Koh Samui is better |
| August | 32/25 °C | high | not advised | good Gulf, rough Andaman |
| September | 32/25 °C | high | not advised | rough Andaman Sea, Similans closed |
| October | 32/25 °C | high | not advised | the Similans reopen on the 15th; the Gulf gets worse |
| November | 32/25 °C | high | good | Andaman season starts; Loi Krathong on 14 November 2027 |
| December | 32/24 °C | medium | ideal | Christmas and New Year: everything full and pricey |

## The sea: Andaman or Gulf?

This is the first choice to make, and there is one rule: **pick the month first, then the coast**. The **Andaman Sea**, to the west, is dry from November to April and gets the monsoon from May to October; the **Similan** marine park is open only from 15 October to 15 May. The **Gulf**, to the east, is at its best from January to April and July to September, and is wettest between October and December. Island by island, with the calendar of both coasts, it is all in the guide [Thailand, which coast and when](/consigli/thailandia-quale-mare-quando).

One thing I saw for myself: "dry season" does not mean zero rain. In Khao Sok, in the jungle between Bangkok and the sea, it can rain in the evening even in March. The eleven-day route, from Bangkok to Khao Sok, Krabi and Koh Phi Phi, is in the [Thailand, from Bangkok to the southern sea](/viaggi/thailandia) trip.

## Bangkok and the north

- **Bangkok** is hot all year. From November to February it is more bearable; in April the heat is heavy, and from May to October come afternoon downpours, which do not last long. The [Bangkok rooftop bars](/consigli/bangkok-rooftop-bar) are open-air: when it rains the terraces close.
- **Chiang Mai, Pai and Chiang Rai** are best **from November to February**, in the cool season: mountain mornings are cold, so bring a jumper. At times, usually around March, the north is covered by smoke from field and forest fires, and according to the UK government the pollution can reach dangerous levels: check the air quality index before you go. The whole route, with the Elephant Nature Park I visited, is in the [Northern Thailand in two weeks](/viaggi/thailandia-nord) trip.

## Festivals: Songkran, Loi Krathong and Chinese New Year

- **Songkran**, the Thai New Year, from **13 to 15 April**: the country turns into one big water fight. Wonderful but chaotic, with many services closed and everything booked.
- **Loi Krathong**, the festival of floating baskets, on the November full moon: in 2027 it falls around **14 November**. In Chiang Mai, on the same days, there is **Yi Peng**, with lanterns rising into the sky.
- **Chinese New Year**, on **6 February 2027**: a big celebration in Bangkok's Chinatown.
- **Full Moon Party** on Koh Phangan every month, at full moon: dates are published a year ahead.

## Can you visit Thailand in summer?

Yes, on the right coast. **July and August**, Europe's holiday months, are rainy season on the Andaman side: rough sea, red flags on Phuket's beaches, cancelled boat trips and closed Similans. The **Gulf**, on the other hand, is in its second good season: Koh Samui, Koh Phangan and Koh Tao are the safest choice. Bangkok and the north can still be visited, allowing for downpours.

## When is Thailand cheapest?

The priciest months are **December and January**, with Christmas and New Year pushing island prices up a lot, and the **Songkran** period. **May, June, September and October**, the rainy season, cost less, when Andaman hotels lower their prices. The day-by-day budget is in the guide to [how much a trip to Thailand costs](/consigli/quanto-costa-un-viaggio-in-thailandia).

## Frequently asked questions

**What is the best month to visit Thailand?**
January and February: cool, dry season, a pleasant north and sun on both coasts. November and December are just as good on the Andaman side, but December costs more.

**When should you not go to Thailand?**
May to October on the Andaman Sea, because of the monsoon, and October to December in the Gulf. April is very hot everywhere.

**Can you visit Thailand in August?**
Yes, if you choose the Gulf, Koh Samui, Koh Phangan and Koh Tao, where August is a good month. Phuket, Krabi and Phi Phi have rough seas and rain in August.

**What is the hottest month in Thailand?**
April, with highs above 34 °C even by the sea, and more in Bangkok. It is also Songkran month.

**When is the best time to visit Chiang Mai?**
November to February, in the cool season. Around March, check the air quality because of farm-fire smoke.

**When does it rain in Thailand?**
From mid-May to mid-October in most of the country; on the Gulf coast the rain lasts until December.

To choose between Thailand and Indonesia, see [Bali or Thailand](/consigli/bali-o-thailandia); for month-by-month ideas, the guides to where to travel in [January](/consigli/dove-andare-a-gennaio), [February](/consigli/dove-andare-a-febbraio) and [July](/consigli/dove-andare-a-luglio). Every stop, from [Bangkok](/destinazioni/thailandia/bangkok) to [Krabi](/destinazioni/thailandia/krabi) and [Chiang Mai](/destinazioni/thailandia/chiang-mai), is on the [Thailand](/destinazioni/thailandia) page.`,
    },
    es: {
      titolo: 'Cuándo viajar a Tailandia: mejores meses, monzones y fiestas',
      titoloSeo: 'Cuándo viajar a Tailandia: la mejor época',
      descrizione:
        'Cuándo viajar a Tailandia: de noviembre a marzo para Bangkok, el norte y el Andamán, el Golfo también en verano, monzón de mayo a octubre. Mes a mes, con las fiestas.',
      lead:
        'La mejor época para viajar a Tailandia es la estación fresca y seca, de noviembre a febrero, con marzo y abril todavía buenos pero muy calurosos. De mayo a octubre llueve más, pero las islas del Golfo siguen siendo una buena opción también en verano.',
      corpo: `Para un viaje clásico, Bangkok, el norte y el mar de Andamán, los mejores meses son **de noviembre a febrero**: menos calor, poca lluvia y mar en calma en Phuket, Krabi y Phi Phi. **Marzo y abril** siguen siendo secos pero son los más calurosos del año. **De mediados de mayo a mediados de octubre** es la temporada de lluvias, y en el Andamán el mar se agita. Pero Tailandia tiene dos mares con estaciones desfasadas: cuando llueve en Phuket, Koh Samui suele estar al sol. Yo he visto Tailandia en varios viajes, y la ruta hacia el mar del sur la hice en marzo de 2025, en plena temporada seca en el Andamán.

## ¿Cuál es la mejor época para viajar a Tailandia?

Depende de adónde vayas:

- **Bangkok y el centro:** de noviembre a febrero, en la estación fresca.
- **El norte, Chiang Mai y Chiang Rai:** de noviembre a febrero. Hacia marzo puede llegar el humo de las quemas agrícolas.
- **Mar de Andamán, Phuket, Krabi, Phi Phi y Similan:** de noviembre a abril.
- **Golfo de Tailandia, Koh Samui, Phangan y Tao:** de enero a abril y de julio a septiembre.

Para un primer viaje con un poco de todo, **enero y febrero** encajan con todo: norte fresco, Bangkok llevadero y las dos costas secas.

## Las tres estaciones de Tailandia

El servicio meteorológico tailandés divide el año en tres estaciones:

- **Fresca, de mediados de octubre a mediados de febrero:** es la temporada alta. En el norte las mañanas son frescas y en Bangkok se camina sin sudar demasiado.
- **Calurosa, de mediados de febrero a mediados de mayo:** las máximas pasan de 34 °C, en abril a menudo más. El mar de Andamán sigue en su mejor momento.
- **De lluvias, de mediados de mayo a mediados de octubre:** en 2026 empezó el 15 de mayo. Llueve sobre todo en chaparrones de pocas horas, pero en el Andamán el monzón del suroeste trae mar agitado y excursiones en barco canceladas. En la costa este del sur, el Golfo, la lluvia llega más tarde y dura hasta diciembre.

## El clima de Tailandia mes a mes

Temperaturas medias de Phuket y Krabi, en el mar de Andamán: Bangkok es parecida, el norte más fresco en invierno.

| Mes | Máx/mín | Lluvia | Valoración | A tener en cuenta |
|---|---|---|---|---|
| Enero | 33/25 °C | poca | ideal | temporada alta en las dos costas |
| Febrero | 34/25 °C | poca | ideal | Año Nuevo chino el 6 de febrero de 2027 |
| Marzo | 34/25 °C | media | ideal | posible humo de quemas agrícolas en el norte |
| Abril | 34/26 °C | mucha | bueno | el mes más caluroso; Songkran del 13 al 15 |
| Mayo | 33/26 °C | mucha | no recomendado | llega el monzón al Andamán; Similan cerradas desde mediados |
| Junio | 32/26 °C | mucha | no recomendado | mejor el Golfo |
| Julio | 32/25 °C | mucha | no recomendado | Andamán agitado: mejor Koh Samui |
| Agosto | 32/25 °C | mucha | no recomendado | Golfo bueno, Andamán agitado |
| Septiembre | 32/25 °C | mucha | no recomendado | Andamán agitado, Similan cerradas |
| Octubre | 32/25 °C | mucha | no recomendado | las Similan reabren el 15; el Golfo empeora |
| Noviembre | 32/25 °C | mucha | bueno | empieza la temporada en el Andamán; Loi Krathong el 14 de noviembre de 2027 |
| Diciembre | 32/24 °C | media | ideal | Navidad y Año Nuevo: todo lleno y caro |

## El mar: ¿Andamán o Golfo?

Es la primera decisión, y la regla es una: **primero se elige el mes, luego la costa**. El **mar de Andamán**, al oeste, está seco de noviembre a abril y recibe el monzón de mayo a octubre; el parque marino de las **Similan** solo abre del 15 de octubre al 15 de mayo. El **Golfo**, al este, está en su mejor momento de enero a abril y de julio a septiembre, y llueve más entre octubre y diciembre. Isla por isla, con el calendario de las dos costas, está todo en la guía [Tailandia, qué mar y cuándo](/consigli/thailandia-quale-mare-quando).

Algo que vi en persona: «temporada seca» no significa cero lluvia. En Khao Sok, en la selva entre Bangkok y el mar, por la noche puede llover incluso en marzo. La ruta de once días, de Bangkok a Khao Sok, Krabi y Koh Phi Phi, está en el viaje [Tailandia, de Bangkok al mar del sur](/viaggi/thailandia).

## Bangkok y el norte

- **Bangkok** es calurosa todo el año. De noviembre a febrero es más llevadera; en abril el calor pesa, y de mayo a octubre llegan los chaparrones de la tarde, que duran poco. Los [rooftop bars de Bangkok](/consigli/bangkok-rooftop-bar) están al aire libre: cuando llueve cierran las terrazas.
- **Chiang Mai, Pai y Chiang Rai** están en su mejor momento **de noviembre a febrero**, en la estación fresca: en la montaña las mañanas son frías y hace falta un jersey. En ciertas épocas, normalmente hacia marzo, el norte queda cubierto por el humo de las quemas de campos y bosques, y según el gobierno británico la contaminación puede llegar a niveles peligrosos: antes de ir, mira el índice de calidad del aire. Toda la ruta, con el Elephant Nature Park donde estuve, está en el viaje [Norte de Tailandia en dos semanas](/viaggi/thailandia-nord).

## Fiestas: Songkran, Loi Krathong y Año Nuevo chino

- **Songkran**, el Año Nuevo tailandés, del **13 al 15 de abril**: el país se convierte en una gran batalla de agua. Precioso pero caótico, con muchos servicios cerrados y todo reservado.
- **Loi Krathong**, la fiesta de las cestas flotantes, en la luna llena de noviembre: en 2027 cae hacia el **14 de noviembre**. En Chiang Mai, esos mismos días, está **Yi Peng**, con los farolillos que suben al cielo.
- **Año Nuevo chino**, el **6 de febrero de 2027**: gran fiesta en Chinatown, en Bangkok.
- **Full Moon Party** en Koh Phangan cada mes, con la luna llena: las fechas se publican con un año de antelación.

## ¿Se puede viajar a Tailandia en verano?

Sí, eligiendo la costa adecuada. **Julio y agosto**, los meses de vacaciones en Europa, son temporada de lluvias en el Andamán: mar agitado, banderas rojas en las playas de Phuket, excursiones en barco canceladas y Similan cerradas. El **Golfo**, en cambio, vive su segunda temporada buena: Koh Samui, Koh Phangan y Koh Tao son la opción más segura. Bangkok y el norte se visitan igual, contando con los chaparrones.

## ¿Cuándo es más barato viajar a Tailandia?

Los meses más caros son **diciembre y enero**, con Navidad y Año Nuevo, que disparan los precios en las islas, y la época de **Songkran**. Cuestan menos **mayo, junio, septiembre y octubre**, la temporada de lluvias, cuando los hoteles del Andamán bajan precios. El presupuesto día a día está en la guía de [cuánto cuesta un viaje a Tailandia](/consigli/quanto-costa-un-viaggio-in-thailandia).

## Preguntas frecuentes

**¿Cuál es el mejor mes para viajar a Tailandia?**
Enero y febrero: estación fresca y seca, norte agradable y sol en las dos costas. Noviembre y diciembre son igual de buenos en el Andamán, pero diciembre es más caro.

**¿Cuándo no conviene viajar a Tailandia?**
De mayo a octubre en el mar de Andamán, por el monzón, y de octubre a diciembre en el Golfo. En abril hace mucho calor en todas partes.

**¿Se puede viajar a Tailandia en agosto?**
Sí, eligiendo el Golfo, Koh Samui, Koh Phangan y Koh Tao, donde agosto es un buen mes. Phuket, Krabi y Phi Phi tienen en agosto mar agitado y lluvias.

**¿Cuál es el mes más caluroso en Tailandia?**
Abril, con máximas de más de 34 °C incluso en la costa, y más en Bangkok. Es también el mes de Songkran.

**¿Cuándo ir a Chiang Mai?**
De noviembre a febrero, en la estación fresca. Hacia marzo hay que mirar la calidad del aire por el humo de las quemas agrícolas.

**¿Cuándo llueve en Tailandia?**
De mediados de mayo a mediados de octubre en casi todo el país; en la costa del Golfo la lluvia dura hasta diciembre.

Para elegir entre Tailandia e Indonesia está la comparación [Bali o Tailandia](/consigli/bali-o-thailandia); para ideas mes a mes, las guías de dónde viajar en [enero](/consigli/dove-andare-a-gennaio), [febrero](/consigli/dove-andare-a-febbraio) y [julio](/consigli/dove-andare-a-luglio). Todas las etapas, de [Bangkok](/destinazioni/thailandia/bangkok) a [Krabi](/destinazioni/thailandia/krabi) y [Chiang Mai](/destinazioni/thailandia/chiang-mai), están en la página de [Tailandia](/destinazioni/thailandia).`,
    },
  },
}
