import type { Consiglio } from './tipi'

/*
 * Note di redazione (non visibili). Verifica: 29 dicembre 2026.
 *
 * Parole chiave: it «quando andare in India», «periodo migliore per andare in India», «India mese per
 * mese», «quando andare in Rajasthan», «quando andare in Kerala»; en «best time to visit India», «when
 * to visit India», «India weather by month»; es «cuándo viajar a India», «mejor época para viajar a India».
 *
 * Dati del sito: src/content/paesi-mesi/india.ts (voti, temperature e pioggia di Jaipur/Rajasthan);
 * src/content/paesi/india.ts (stagioni del Nord e del Sud, feste); viaggi india-rajasthan-varanasi
 * (sezione «Quando andare mese per mese»), india-rajasthan-10-giorni, india-sud-taj-mahal.
 * Prima persona solo dal viaggio di Rick: fine febbraio 2026, Varanasi e Rajasthan, due notti in
 * cuccetta, Taj Mahal al tramonto e all'alba, safari a Ranthambore con tre tigri.
 *
 * Fonti dei fatti non personali:
 * - Diwali 29/10/2027; Holi 22/3/2027 secondo il panchang di Nuova Delhi, 23/3/2027 nella lista
 *   delle festività del governo centrale (Holika Dahan il 22): astrosage.com/2027/hindu-holidays-2027.asp ;
 *   officeholidays.com/countries/india/2027 (verificato 29/12/2026).
 * - Date normali del monsone (IMD, aggiornate nel 2020): arrivo in Kerala 1 giugno, a Delhi 27 giugno,
 *   inizio del ritiro dal Rajasthan occidentale 17 settembre https://mausam.imd.gov.in/
 * - Dev Deepawali e fiera di Pushkar seguono la luna piena di Kartik: data
 *   2027 non riportata (non verificata su fonte ufficiale).
 */
export const consiglioQuandoIndia: Consiglio = {
  slug: 'quando-andare-in-india',
  aggiornato: '2026-12-29',
  immagine: '/images/india/agra-taj-mahal-alba-riccardo.jpg',
  imageAlt: {
    it: "Il Taj Mahal all'alba nella luce rosata, con i quattro minareti, il canale d'acqua e i cipressi del giardino in primo piano",
    en: 'The Taj Mahal at dawn in pink light, with its four minarets, the water channel and the garden cypresses in the foreground',
    es: 'El Taj Mahal al amanecer con luz rosada, con sus cuatro minaretes, el canal de agua y los cipreses del jardín en primer plano',
  },
  viaggi: ['india-rajasthan-varanasi', 'india-rajasthan-10-giorni', 'india-sud-taj-mahal'],
  testi: {
    it: {
      titolo: 'Quando andare in India: mesi migliori, monsone, caldo e feste',
      titoloSeo: 'Quando andare in India: il periodo migliore',
      descrizione:
        "Quando andare in India: da ottobre a marzo per Rajasthan, Varanasi e il Sud, caldo estremo da aprile a giugno, monsone d'estate. Mese per mese, con Holi e Diwali.",
      lead:
        "Il periodo migliore per andare in India è da ottobre a marzo: giornate tiepide, poca pioggia e notti fresche al Nord. Da aprile a giugno il Rajasthan supera i 40 °C, e da giugno a settembre arriva il monsone.",
      corpo: `Per il Nord, cioè Delhi, Agra, il Rajasthan e Varanasi, i mesi migliori sono **da novembre a febbraio**, con ottobre e marzo ancora buoni. Per il Sud, Kerala e Tamil Nadu, la finestra è **da dicembre a marzo**. **Da aprile a giugno** il caldo è estremo, oltre i 40-45 °C nel deserto del Thar e sul Gange, e **da giugno a settembre** c'è il monsone. Io sono stato in India a fine febbraio 2026, tra Varanasi e il Rajasthan: qui metto insieme quel viaggio e i dati degli altri itinerari del sito.

## Qual è il periodo migliore per andare in India?

Dipende dalla zona:

- **Rajasthan, Agra e Delhi:** da novembre a febbraio, con ottobre e marzo ancora buoni.
- **Varanasi:** novembre e febbraio sono i mesi più equilibrati; dicembre e gennaio hanno nebbia fitta all'alba.
- **Kerala e Tamil Nadu:** da dicembre a marzo.
- **Feste:** Diwali il 29 ottobre 2027, Holi il 22-23 marzo 2027.

Se il viaggio è il primo, **febbraio** mette d'accordo quasi tutto: clima mite ovunque, meno nebbia che a gennaio, caldo non ancora arrivato.

## L'India mese per mese

Temperature medie di Jaipur, in Rajasthan: Delhi e Varanasi sono simili, il Sud è più caldo d'inverno.

| Mese | Max/min | Pioggia | Giudizio | Da sapere |
|---|---|---|---|---|
| Gennaio | 23/8 °C | poca | ideale | mattine fredde e nebbia tra Delhi e Agra: treni in ritardo |
| Febbraio | 26/12 °C | poca | ideale | il mese più equilibrato, meno nebbia |
| Marzo | 32/17 °C | poca | buono | comincia il caldo; Holi il 22-23 marzo 2027 |
| Aprile | 38/23 °C | poca | sconsigliato | caldo forte |
| Maggio | 41/27 °C | poca | sconsigliato | oltre 40-45 °C in Rajasthan e sul Gange |
| Giugno | 40/28 °C | media | sconsigliato | il monsone arriva in Kerala a inizio mese |
| Luglio | 35/26 °C | molta | sconsigliato | monsone: a Varanasi il Gange sommerge i ghat |
| Agosto | 33/25 °C | molta | sconsigliato | monsone; Udaipur verde e laghi pieni |
| Settembre | 34/24 °C | media | sconsigliato | il monsone si ritira dal Rajasthan |
| Ottobre | 34/20 °C | poca | buono | fine monsone; Diwali il 29 ottobre 2027 |
| Novembre | 30/14 °C | poca | ideale | il mese migliore per Rajasthan e Varanasi |
| Dicembre | 25/10 °C | poca | ideale | alta stagione; nebbia al mattino al Nord |

## Inverno: la stagione giusta, con la nebbia

**Da novembre a febbraio** il Nord è secco e mite: di giorno si sta in maglietta, la sera serve un pile. Nel deserto, vicino a Jaisalmer, le notti vanno sotto zero o quasi, e a Jodhpur e Udaipur a gennaio si scende a 5-8 °C.

Il problema è la **nebbia** di dicembre e gennaio. Tra Delhi, Agra e Varanasi al mattino può essere fitta: il Taj Mahal all'alba resta invisibile per un paio d'ore, le barche sul Gange possono fermarsi e i treni notturni accumulano ritardi anche di molte ore. Chi parte in quei mesi tiene almeno 4-5 ore di margine tra un volo interno e quello per l'Italia. A Delhi e Agra, tra novembre e gennaio, anche l'aria è spesso pessima: chi soffre d'asma porta i farmaci e una mascherina FFP2.

**Febbraio** è il mese che ho scelto io: Varanasi all'alba, poi il Rajasthan, con le due notti in cuccetta da Delhi a Varanasi e da Varanasi ad Agra. Il Taj Mahal l'ho visto due volte, al tramonto e il giorno dopo all'alba, e a Ranthambore, nel safari del mattino, abbiamo visto tre tigri. Il giro completo è nel viaggio [Varanasi e il Rajasthan in 19 giorni](/viaggi/india-rajasthan-varanasi).

## Primavera: Holi e l'arrivo del caldo

A **marzo** il caldo comincia a farsi sentire, sui 32 °C a Jaipur, ma si viaggia ancora bene. È il mese di **Holi**, la festa dei colori: nel 2027 cade il **22 marzo** secondo il calendario di Nuova Delhi (il 23 nella lista delle festività del governo, con il falò di Holika Dahan la sera del 22). È spettacolare a Varanasi e a Pushkar, ma è una giornata caotica, con colori ovunque e molestie possibili verso le donne nelle zone affollate: conviene viverla con un gruppo e con vestiti da buttare.

**Da aprile a giugno** il Nord diventa un forno: a maggio la media delle massime a Jaipur è di 41 °C, e nel Thar e sul Gange si superano i 45. È il periodo da evitare.

## Il monsone: quando arriva e dove

Il monsone di sud-ovest arriva in **Kerala intorno al 1° giugno** e a **Delhi verso il 27 giugno**, secondo le date medie del servizio meteorologico indiano; dal Rajasthan comincia a ritirarsi verso **metà settembre**. In quei mesi piove forte a scrosci e l'umidità è alta. A Varanasi il Gange si alza, sommerge i ghat più bassi e le barche possono essere sospese; l'aarti della sera si sposta sulle terrazze. Udaipur invece è verde, con i laghi pieni.

Il Sud ha anche un secondo monsone: quello di **nord-est**, che tra **ottobre e dicembre** porta pioggia sulla costa del Tamil Nadu, a Chennai e Mamallapuram, con rischio di cicloni. Per questo il Sud va meglio **da dicembre a marzo**: è la stagione dell'itinerario [Delhi, Agra e l'India del Sud](/viaggi/india-sud-taj-mahal), con le backwaters del Kerala e i templi di Madurai.

## Feste: Diwali, Holi e la luna di Kartik

- **Diwali**, la festa delle luci, è il **29 ottobre 2027**. Città illuminate, fuochi d'artificio, ma treni pieni e prezzi alti per una settimana.
- **Dev Deepawali** a Varanasi accende tutti i ghat con migliaia di lampade, nella luna piena di Kartik (a novembre). Nello stesso periodo c'è la fiera dei cammelli di Pushkar.
- **Holi**, il 22-23 marzo 2027.

Le feste seguono il calendario lunare e cambiano ogni anno: prima di prenotare si controlla la data dell'anno giusto.

## Quando costa meno andare in India?

I mesi più cari e pieni sono **novembre**, con Diwali e le feste, e **dicembre-gennaio**, l'alta stagione. Costano meno **febbraio-marzo**, che restano belli, e i mesi caldi e del monsone, che però per il Nord sono sconsigliati. I treni si prenotano su IRCTC **60 giorni prima**: noi li abbiamo prenotati a novembre per fine febbraio e abbiamo fatto comunque fatica a trovare tutto. Il budget completo è nella guida a [quanto costa un viaggio in India](/consigli/quanto-costa-un-viaggio-in-india).

## Domande frequenti

**Qual è il mese migliore per andare in India?**
Per il Rajasthan e Varanasi novembre e febbraio: clima mite, cielo limpido, niente nebbia o quasi. Per il Sud febbraio e marzo.

**Quando non andare in India?**
Da aprile a giugno al Nord, per il caldo oltre i 40 °C, e da giugno a settembre in Kerala, per il monsone.

**Si può andare in India ad agosto?**
Sì, ma è il monsone: piove forte, fa caldo umido e a Varanasi i ghat sono sommersi. Udaipur e il Rajasthan in compenso sono verdi.

**Quando andare in Rajasthan?**
Da ottobre a marzo, con novembre-febbraio come mesi migliori. A dicembre e gennaio le notti nel deserto sono gelide.

**Quando andare in Kerala?**
Da dicembre a marzo. Da giugno ad agosto il monsone porta piogge forti e mare agitato.

**Quando c'è la nebbia in India?**
A dicembre e gennaio, al mattino, tra Delhi, Agra e Varanasi: ritarda treni e voli e nasconde il Taj Mahal all'alba.

Per le idee mese per mese ci sono le guide su dove andare a [novembre](/consigli/dove-andare-a-novembre), [gennaio](/consigli/dove-andare-a-gennaio) e [febbraio](/consigli/dove-andare-a-febbraio). Tutte le tappe, da [Varanasi](/destinazioni/india/varanasi) a [Jaipur](/destinazioni/india/jaipur) e [Udaipur](/destinazioni/india/udaipur), sono nella pagina dell'[India](/destinazioni/india); il giro corto è nel [Rajasthan in 10 giorni](/viaggi/india-rajasthan-10-giorni).`,
    },
    en: {
      titolo: 'Best time to visit India: months, monsoon, heat and festivals',
      titoloSeo: 'Best time to visit India: month by month',
      descrizione:
        'The best time to visit India: October to March for Rajasthan, Varanasi and the South, extreme heat April to June, monsoon in summer. By month, with Holi and Diwali.',
      lead:
        'The best time to visit India is October to March: mild days, little rain and cool nights in the North. From April to June Rajasthan tops 40 °C, and from June to September the monsoon arrives.',
      corpo: `For the North, meaning Delhi, Agra, Rajasthan and Varanasi, the best months are **November to February**, with October and March still good. For the South, Kerala and Tamil Nadu, the window is **December to March**. **From April to June** the heat is extreme, above 40-45 °C in the Thar desert and on the Ganges, and **from June to September** comes the monsoon. I was in India in late February 2026, between Varanasi and Rajasthan: this guide puts that trip together with the data from the other routes on this site.

## When is the best time to visit India?

It depends on the region:

- **Rajasthan, Agra and Delhi:** November to February, with October and March still good.
- **Varanasi:** November and February are the most balanced months; December and January bring thick fog at dawn.
- **Kerala and Tamil Nadu:** December to March.
- **Festivals:** Diwali on 29 October 2027, Holi on 22-23 March 2027.

For a first trip, **February** suits almost everything: mild weather everywhere, less fog than in January, and the heat has not arrived yet.

## India weather by month

Average temperatures for Jaipur, in Rajasthan: Delhi and Varanasi are similar, the South is warmer in winter.

| Month | High/low | Rain | Verdict | Good to know |
|---|---|---|---|---|
| January | 23/8 °C | low | ideal | cold mornings and fog between Delhi and Agra: trains run late |
| February | 26/12 °C | low | ideal | the most balanced month, less fog |
| March | 32/17 °C | low | good | heat begins; Holi on 22-23 March 2027 |
| April | 38/23 °C | low | not advised | strong heat |
| May | 41/27 °C | low | not advised | over 40-45 °C in Rajasthan and on the Ganges |
| June | 40/28 °C | medium | not advised | the monsoon reaches Kerala early in the month |
| July | 35/26 °C | high | not advised | monsoon: in Varanasi the Ganges floods the ghats |
| August | 33/25 °C | high | not advised | monsoon; green Udaipur and full lakes |
| September | 34/24 °C | medium | not advised | the monsoon withdraws from Rajasthan |
| October | 34/20 °C | low | good | end of the monsoon; Diwali on 29 October 2027 |
| November | 30/14 °C | low | ideal | the best month for Rajasthan and Varanasi |
| December | 25/10 °C | low | ideal | high season; morning fog in the North |

## Winter: the right season, with fog

**From November to February** the North is dry and mild: T-shirt weather by day, a fleece in the evening. In the desert near Jaisalmer nights drop to around freezing, and in Jodhpur and Udaipur January lows are 5-8 °C.

The catch is the **fog** of December and January. Between Delhi, Agra and Varanasi it can be thick in the morning: the Taj Mahal at dawn stays invisible for a couple of hours, boats on the Ganges may stop and night trains run hours late. If you travel in those months, leave at least 4-5 hours between a domestic flight and your flight home. In Delhi and Agra the air is often very poor between November and January: if you have asthma, bring your medication and an FFP2 mask.

**February** is the month I chose: Varanasi at dawn, then Rajasthan, with two nights in a sleeper berth from Delhi to Varanasi and from Varanasi to Agra. I saw the Taj Mahal twice, at sunset and the next morning at dawn, and on the morning safari at Ranthambore we saw three tigers. The full route is in the [Varanasi and Rajasthan in 19 days](/viaggi/india-rajasthan-varanasi) trip.

## Spring: Holi and the arrival of the heat

In **March** the heat starts to build, around 32 °C in Jaipur, but travel is still fine. It is the month of **Holi**, the festival of colours: in 2027 it falls on **22 March** by the New Delhi calendar (23 March in the government holiday list, with the Holika Dahan bonfire on the evening of the 22nd). It is spectacular in Varanasi and Pushkar, but it is a chaotic day, with colour everywhere and possible harassment of women in crowded areas: go with a group and wear clothes you can throw away.

**From April to June** the North turns into an oven: in May the average high in Jaipur is 41 °C, and in the Thar and on the Ganges it goes over 45. This is the period to avoid.

## The monsoon: when and where

The south-west monsoon reaches **Kerala around 1 June** and **Delhi around 27 June**, according to the Indian weather service's normal dates; it starts to withdraw from Rajasthan around **mid-September**. In those months it rains hard in bursts and humidity is high. In Varanasi the Ganges rises, floods the lower ghats and boats may be suspended; the evening aarti moves to the terraces. Udaipur, on the other hand, is green, with full lakes.

The South also has a second monsoon: the **north-east** one, which brings rain to the Tamil Nadu coast, Chennai and Mamallapuram, between **October and December**, with a risk of cyclones. That is why the South is best **from December to March**: the season of the [Delhi, Agra and South India](/viaggi/india-sud-taj-mahal) route, with the Kerala backwaters and the temples of Madurai.

## Festivals: Diwali, Holi and the Kartik moon

- **Diwali**, the festival of lights, is on **29 October 2027**. Cities lit up and fireworks, but full trains and high prices for a week.
- **Dev Deepawali** in Varanasi lights every ghat with thousands of lamps, on the Kartik full moon (in November). The Pushkar camel fair falls in the same period.
- **Holi**, on 22-23 March 2027.

Festivals follow the lunar calendar and move every year: check the date for the right year before booking.

## When is India cheapest?

The priciest and busiest months are **November**, with Diwali and the festivals, and **December-January**, the high season. **February-March** cost less and are still lovely, as do the hot and monsoon months, which are not advised for the North. Trains are booked on IRCTC **60 days ahead**: we booked in November for late February and still struggled to get everything. The full budget is in the guide to [how much a trip to India costs](/consigli/quanto-costa-un-viaggio-in-india).

## Frequently asked questions

**What is the best month to visit India?**
For Rajasthan and Varanasi, November and February: mild weather, clear skies, little or no fog. For the South, February and March.

**When should you not go to India?**
April to June in the North, for heat above 40 °C, and June to September in Kerala, for the monsoon.

**Can you visit India in August?**
Yes, but it is the monsoon: heavy rain, humid heat and flooded ghats in Varanasi. Udaipur and Rajasthan, on the other hand, are green.

**When is the best time to visit Rajasthan?**
October to March, with November-February the best months. In December and January desert nights are freezing.

**When is the best time to visit Kerala?**
December to March. From June to August the monsoon brings heavy rain and rough seas.

**When is it foggy in India?**
In December and January, in the mornings, between Delhi, Agra and Varanasi: it delays trains and flights and hides the Taj Mahal at dawn.

For month-by-month ideas, see the guides to where to travel in [November](/consigli/dove-andare-a-novembre), [January](/consigli/dove-andare-a-gennaio) and [February](/consigli/dove-andare-a-febbraio). Every stop, from [Varanasi](/destinazioni/india/varanasi) to [Jaipur](/destinazioni/india/jaipur) and [Udaipur](/destinazioni/india/udaipur), is on the [India](/destinazioni/india) page; the short route is [Rajasthan in 10 days](/viaggi/india-rajasthan-10-giorni).`,
    },
    es: {
      titolo: 'Cuándo viajar a India: mejores meses, monzón, calor y fiestas',
      titoloSeo: 'Cuándo viajar a India: la mejor época',
      descrizione:
        'Cuándo viajar a India: de octubre a marzo para Rajastán, Benarés y el sur, calor extremo de abril a junio, monzón en verano. Mes a mes, con Holi y Diwali.',
      lead:
        'La mejor época para viajar a India es de octubre a marzo: días templados, poca lluvia y noches frescas en el norte. De abril a junio Rajastán supera los 40 °C, y de junio a septiembre llega el monzón.',
      corpo: `Para el norte, es decir Delhi, Agra, Rajastán y Benarés, los mejores meses son **de noviembre a febrero**, con octubre y marzo todavía buenos. Para el sur, Kerala y Tamil Nadu, la ventana es **de diciembre a marzo**. **De abril a junio** el calor es extremo, por encima de 40-45 °C en el desierto del Thar y en el Ganges, y **de junio a septiembre** llega el monzón. Yo estuve en India a finales de febrero de 2026, entre Benarés y Rajastán: aquí junto ese viaje con los datos de las demás rutas de la web.

## ¿Cuál es la mejor época para viajar a India?

Depende de la zona:

- **Rajastán, Agra y Delhi:** de noviembre a febrero, con octubre y marzo todavía buenos.
- **Benarés:** noviembre y febrero son los meses más equilibrados; diciembre y enero traen niebla espesa al amanecer.
- **Kerala y Tamil Nadu:** de diciembre a marzo.
- **Fiestas:** Diwali el 29 de octubre de 2027, Holi el 22-23 de marzo de 2027.

Para un primer viaje, **febrero** encaja con casi todo: clima suave en todas partes, menos niebla que en enero y todavía sin calor.

## El clima de India mes a mes

Temperaturas medias de Jaipur, en Rajastán: Delhi y Benarés son parecidas, el sur es más cálido en invierno.

| Mes | Máx/mín | Lluvia | Valoración | A tener en cuenta |
|---|---|---|---|---|
| Enero | 23/8 °C | poca | ideal | mañanas frías y niebla entre Delhi y Agra: trenes con retraso |
| Febrero | 26/12 °C | poca | ideal | el mes más equilibrado, menos niebla |
| Marzo | 32/17 °C | poca | bueno | empieza el calor; Holi el 22-23 de marzo de 2027 |
| Abril | 38/23 °C | poca | no recomendado | calor fuerte |
| Mayo | 41/27 °C | poca | no recomendado | más de 40-45 °C en Rajastán y en el Ganges |
| Junio | 40/28 °C | media | no recomendado | el monzón llega a Kerala a principios de mes |
| Julio | 35/26 °C | mucha | no recomendado | monzón: en Benarés el Ganges cubre los ghats |
| Agosto | 33/25 °C | mucha | no recomendado | monzón; Udaipur verde y lagos llenos |
| Septiembre | 34/24 °C | media | no recomendado | el monzón se retira de Rajastán |
| Octubre | 34/20 °C | poca | bueno | fin del monzón; Diwali el 29 de octubre de 2027 |
| Noviembre | 30/14 °C | poca | ideal | el mejor mes para Rajastán y Benarés |
| Diciembre | 25/10 °C | poca | ideal | temporada alta; niebla por la mañana en el norte |

## Invierno: la temporada buena, con niebla

**De noviembre a febrero** el norte es seco y templado: de día se va en camiseta, por la noche hace falta un forro polar. En el desierto, cerca de Jaisalmer, las noches bajan a cero o casi, y en Jodhpur y Udaipur en enero se llega a 5-8 °C.

El problema es la **niebla** de diciembre y enero. Entre Delhi, Agra y Benarés puede ser espesa por la mañana: el Taj Mahal al amanecer queda invisible un par de horas, las barcas del Ganges pueden parar y los trenes nocturnos acumulan horas de retraso. Si viajas en esos meses, deja al menos 4-5 horas entre un vuelo interno y el vuelo de vuelta. En Delhi y Agra, entre noviembre y enero, el aire también suele ser pésimo: quien tenga asma, que lleve sus medicinas y una mascarilla FFP2.

**Febrero** es el mes que elegí yo: Benarés al amanecer y luego Rajastán, con dos noches en litera de Delhi a Benarés y de Benarés a Agra. Vi el Taj Mahal dos veces, al atardecer y al día siguiente al amanecer, y en Ranthambore, en el safari de la mañana, vimos tres tigres. La ruta completa está en el viaje [Benarés y Rajastán en 19 días](/viaggi/india-rajasthan-varanasi).

## Primavera: Holi y la llegada del calor

En **marzo** el calor empieza a notarse, unos 32 °C en Jaipur, pero todavía se viaja bien. Es el mes de **Holi**, la fiesta de los colores: en 2027 cae el **22 de marzo** según el calendario de Nueva Delhi (el 23 en la lista de festivos del gobierno, con la hoguera de Holika Dahan la noche del 22). Es espectacular en Benarés y Pushkar, pero es un día caótico, con colores por todas partes y posible acoso a las mujeres en las zonas abarrotadas: mejor vivirla en grupo y con ropa que se pueda tirar.

**De abril a junio** el norte es un horno: en mayo la máxima media de Jaipur es de 41 °C, y en el Thar y en el Ganges se superan los 45. Es la época que hay que evitar.

## El monzón: cuándo llega y dónde

El monzón del suroeste llega a **Kerala hacia el 1 de junio** y a **Delhi hacia el 27 de junio**, según las fechas medias del servicio meteorológico indio; de Rajastán empieza a retirarse hacia **mediados de septiembre**. En esos meses llueve fuerte a chaparrones y la humedad es alta. En Benarés el Ganges sube, cubre los ghats más bajos y las barcas pueden suspenderse; el aarti de la tarde se traslada a las terrazas. Udaipur, en cambio, está verde y con los lagos llenos.

El sur tiene además un segundo monzón: el del **noreste**, que entre **octubre y diciembre** trae lluvia a la costa de Tamil Nadu, Chennai y Mamallapuram, con riesgo de ciclones. Por eso el sur va mejor **de diciembre a marzo**: es la temporada de la ruta [Delhi, Agra y el sur de India](/viaggi/india-sud-taj-mahal), con los backwaters de Kerala y los templos de Madurai.

## Fiestas: Diwali, Holi y la luna de Kartik

- **Diwali**, la fiesta de las luces, es el **29 de octubre de 2027**. Ciudades iluminadas y fuegos artificiales, pero trenes llenos y precios altos durante una semana.
- **Dev Deepawali** en Benarés ilumina todos los ghats con miles de lámparas, en la luna llena de Kartik (en noviembre). En las mismas fechas está la feria de camellos de Pushkar.
- **Holi**, el 22-23 de marzo de 2027.

Las fiestas siguen el calendario lunar y cambian cada año: antes de reservar, comprueba la fecha del año que toca.

## ¿Cuándo es más barato viajar a India?

Los meses más caros y llenos son **noviembre**, con Diwali y las fiestas, y **diciembre-enero**, la temporada alta. Cuestan menos **febrero-marzo**, que siguen siendo bonitos, y los meses de calor y de monzón, que para el norte no se recomiendan. Los trenes se reservan en IRCTC **60 días antes**: nosotros los reservamos en noviembre para finales de febrero y aun así nos costó encontrarlo todo. El presupuesto completo está en la guía de [cuánto cuesta un viaje a India](/consigli/quanto-costa-un-viaggio-in-india).

## Preguntas frecuentes

**¿Cuál es el mejor mes para viajar a India?**
Para Rajastán y Benarés, noviembre y febrero: clima suave, cielo despejado y poca o ninguna niebla. Para el sur, febrero y marzo.

**¿Cuándo no conviene viajar a India?**
De abril a junio en el norte, por el calor de más de 40 °C, y de junio a septiembre en Kerala, por el monzón.

**¿Se puede viajar a India en agosto?**
Sí, pero es el monzón: llueve fuerte, hace calor húmedo y en Benarés los ghats están cubiertos. Udaipur y Rajastán, en cambio, están verdes.

**¿Cuándo ir a Rajastán?**
De octubre a marzo, con noviembre-febrero como mejores meses. En diciembre y enero las noches en el desierto son heladas.

**¿Cuándo ir a Kerala?**
De diciembre a marzo. De junio a agosto el monzón trae lluvias fuertes y mar agitado.

**¿Cuándo hay niebla en India?**
En diciembre y enero, por la mañana, entre Delhi, Agra y Benarés: retrasa trenes y vuelos y esconde el Taj Mahal al amanecer.

Para ideas mes a mes están las guías de dónde viajar en [noviembre](/consigli/dove-andare-a-novembre), [enero](/consigli/dove-andare-a-gennaio) y [febrero](/consigli/dove-andare-a-febbraio). Todas las etapas, de [Benarés](/destinazioni/india/varanasi) a [Jaipur](/destinazioni/india/jaipur) y [Udaipur](/destinazioni/india/udaipur), están en la página de [India](/destinazioni/india); la ruta corta es [Rajastán en 10 días](/viaggi/india-rajasthan-10-giorni).`,
    },
  },
}
