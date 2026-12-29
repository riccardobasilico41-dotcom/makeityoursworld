import type { Consiglio } from './tipi'

/*
 * Note di redazione (non visibili). Verifica: 29 dicembre 2026.
 *
 * Parole chiave: it «quando andare in Sri Lanka», «periodo migliore per andare in Sri Lanka»,
 * «Sri Lanka mese per mese», «Sri Lanka monsoni»; en «best time to visit Sri Lanka», «Sri Lanka
 * weather by month», «Sri Lanka monsoon season»; es «cuándo viajar a Sri Lanka», «mejor época para
 * viajar a Sri Lanka», «Sri Lanka clima por meses».
 *
 * Dati del sito: src/content/paesi-mesi/sri-lanka.ts (voti, temperature e pioggia di Kandy e
 * dell'altopiano); src/content/paesi/sri-lanka.ts (due monsoni: sud-ovest maggio-settembre,
 * nord-est ottobre-gennaio; pellegrinaggio dell'Adam's Peak da dicembre a maggio; Poya mensili);
 * viaggio sri-lanka-2023 (Rick: 11-22 novembre 2023, con amici, van privato con autista; pioggia
 * e una gomma a terra il secondo giorno verso Anuradhapura; Adam's Peak salito di notte con
 * centinaia di pellegrini, in cima 3-6 °C con il vento, all'alba sole, nuvole e vento; a Yala
 * leopardo non visto; mare della costa sud-ovest calmo indicativamente da novembre ad aprile;
 * Yala, blocchi 1 e 2 chiusi dal 14 settembre al 15 ottobre 2026; Nuwara Eliya a 1.868 m).
 *
 * Fonti dei fatti non personali:
 * - ETA gratuita dal 25/5/2026 per 40 Paesi, tra cui Italia, Spagna e Regno Unito, 30 giorni,
 *   da chiedere comunque prima di partire: Department of Immigration and Emigration
 *   https://www.immigration.gov.lk/content/files/visa/Free%20Tourist%20Visas%20for%20Nationals%20of%2040%20Selected%20Countries.pdf
 * - Esala Poya 2027: 18 luglio (officeholidays.com, calendario dello Sri Lanka); la Perahera di
 *   Kandy si lega a questa luna, ma le date 2027 non sono ancora annunciate (le pubblica il
 *   Sri Dalada Maligawa qualche settimana prima): in pagina solo «tra luglio e agosto».
 * - Capodanno singalese e tamil: 13-14 aprile, festa fissa.
 * - Voli Italia-Colombo: KAYAK aggiornato 26/12/2026, media 797 € A/R, maggio il mese più
 *   economico (666 €), dicembre (984 €) e agosto (964 €) i più cari; compagnie più scelte Etihad,
 *   Turkish, Air Arabia, Qatar https://www.kayak.it/voli/Italia-IT0/Colombo-Bandaranaike-CMB
 * - Lasciati fuori: date 2027 della Perahera e del Vesak, temperature del mare, statistiche
 *   d'arrivo 2026 non verificate su fonte ufficiale.
 */
export const consiglioQuandoSriLanka: Consiglio = {
  slug: 'quando-andare-in-sri-lanka',
  aggiornato: '2026-12-29',
  immagine: '/images/sri-lanka/treno-colline-riccardo.jpg',
  imageAlt: {
    it: 'Un ragazzo sporto dal treno blu che corre tra le colline verdi e la nebbia degli altipiani dello Sri Lanka',
    en: 'A young man leaning out of the blue train running through the green hills and mist of the Sri Lankan highlands',
    es: 'Un chico asomado al tren azul que avanza entre las colinas verdes y la niebla de las tierras altas de Sri Lanka',
  },
  viaggi: ['sri-lanka-2023'],
  testi: {
    it: {
      titolo: 'Quando andare in Sri Lanka: mesi migliori, monsoni, costa est e ovest',
      titoloSeo: 'Quando andare in Sri Lanka: il periodo migliore',
      descrizione:
        'Quando andare in Sri Lanka: gennaio-marzo per il sud-ovest e il tè, luglio-settembre per la costa est. Mese per mese, monsoni, Adam’s Peak, feste e voli.',
      lead:
        "Il periodo migliore per andare in Sri Lanka è da gennaio a marzo, quando la costa sud-ovest e l'altopiano del tè sono asciutti. Da maggio a settembre piove a sud-ovest ma la costa est è al suo meglio: con due monsoni sfasati, l'isola si visita tutto l'anno cambiando lato.",
      corpo: `Per il giro classico, il triangolo culturale, Kandy, le piantagioni di tè, Ella e le spiagge del sud, i mesi migliori sono **gennaio, febbraio e marzo**, con massime di 27-30 °C a Kandy e poca pioggia. **Maggio e giugno** portano il monsone di sud-ovest su costa ovest, sud e altopiano; **ottobre** è il mese più incerto, con piogge intermonsoniche quasi ovunque. **Da luglio a settembre** conviene spostarsi sulla costa est. Io sono stato in Sri Lanka dall'11 al 22 novembre 2023, in van con autista da Negombo alle spiagge del sud: novembre è ancora bassa stagione per la pioggia sulla costa ovest e sud, e la pioggia mi è toccata già il secondo giorno, sulla strada per Anuradhapura.

## Qual è il periodo migliore per andare in Sri Lanka?

Dipende dal lato dell'isola:

- **Costa sud-ovest e sud (Negombo, Hikkaduwa, Mirissa):** da dicembre ad aprile; il mare è calmo indicativamente da novembre ad aprile.
- **Altopiano del tè (Kandy, Nuwara Eliya, Ella) e Adam's Peak:** da gennaio a marzo. Il pellegrinaggio all'Adam's Peak, con la scalinata illuminata, va da dicembre a maggio.
- **Costa est:** da maggio a settembre, con il momento migliore a luglio e agosto, quando il resto dell'isola ha ancora il monsone.
- **Triangolo culturale (Anuradhapura, Sigiriya, Polonnaruwa):** si visita quasi tutto l'anno; qui e sulla costa est le piogge più forti arrivano con il monsone di nord-est, da ottobre a gennaio.

Per un primo viaggio che unisce siti antichi, tè e mare, **febbraio e marzo** sono i mesi più sicuri.

## Lo Sri Lanka mese per mese

Temperature medie di Kandy e dell'altopiano: sulla costa fa più caldo, a Nuwara Eliya, a 1.868 metri, molto più fresco.

| Mese | Max/min | Pioggia | Giudizio | Da sapere |
|---|---|---|---|---|
| Gennaio | 27/18 °C | poca | ideale | sud-ovest e altopiano asciutti, stagione dell'Adam's Peak |
| Febbraio | 28/18 °C | poca | ideale | il mese più sicuro per il giro classico |
| Marzo | 30/18 °C | media | ideale | caldo in aumento, ancora buono ovunque tranne l'est |
| Aprile | 30/20 °C | molta | buono | Capodanno singalese e tamil il 13-14: trasporti e hotel pieni |
| Maggio | 29/20 °C | media | sconsigliato | monsone di sud-ovest su costa ovest, sud e altopiano |
| Giugno | 28/20 °C | media | sconsigliato | come maggio; la costa est comincia la stagione buona |
| Luglio | 27/20 °C | media | buono | costa est al meglio; Esala Perahera a Kandy (luglio-agosto) |
| Agosto | 28/19 °C | media | buono | costa est; voli tra i più cari dell'anno |
| Settembre | 28/19 °C | molta | buono | ultima finestra per l'est; Yala può chiudere qualche settimana |
| Ottobre | 28/19 °C | molta | sconsigliato | piogge intermonsoniche su quasi tutta l'isola |
| Novembre | 27/19 °C | molta | buono | ancora piovoso, ma poca folla e prezzi bassi |
| Dicembre | 27/18 °C | molta | buono | riparte la stagione dell'Adam's Peak; voli più cari dell'anno |

## Da gennaio a marzo: sud-ovest, tè e Adam's Peak

È la stagione in cui tutto il giro classico funziona. Sul [triangolo culturale](/destinazioni/sri-lanka/dambulla-sigiriya) fa caldo ma si sale bene sulla Rocca di Sigiriya; sull'altopiano tra [Kandy](/destinazioni/sri-lanka/kandy), [Nuwara Eliya](/destinazioni/sri-lanka/nuwara-eliya) ed [Ella](/destinazioni/sri-lanka/ella) le mattine sono limpide, e il treno panoramico tra Nanu Oya ed Ella regala le viste migliori. Al sud, a [Hikkaduwa](/destinazioni/sri-lanka/hikkaduwa), il mare è calmo. È anche il cuore della stagione del pellegrinaggio all'Adam's Peak, che parte da [Nallathanniya](/destinazioni/sri-lanka/nallathanniya): si sale di notte per essere in cima all'alba. Io l'ho fatto a novembre, in fila con centinaia di pellegrini: in cima c'erano tra 3 e 6 gradi con il vento, e serviva una felpa. Tutto il giro è nel viaggio [Sri Lanka in 12 giorni](/viaggi/sri-lanka-2023).

## Da maggio a settembre: la costa est

Con il monsone di sud-ovest, a **maggio e giugno** piove su Colombo, sulla costa sud e sull'altopiano, e il mare a ovest è mosso. La costa est, dall'altra parte delle montagne, entra invece nella sua stagione buona, che dura fino a settembre: è il lato da scegliere per chi parte d'estate. A **luglio e agosto** sull'altopiano piove meno che a inizio estate, e a Kandy c'è l'**Esala Perahera**, la processione con gli elefanti del Tempio del Dente: le date del 2027 le annuncia il tempio qualche settimana prima, e in quei giorni Kandy si riempie.

## Ottobre e novembre: i mesi della pioggia

**Ottobre** è il mese peggiore: tra un monsone e l'altro piove su quasi tutta l'isola. **Novembre** resta piovoso, soprattutto sulla costa ovest e sud, ma c'è poca gente e i prezzi sono bassi. Io ci sono andato proprio a novembre: la pioggia l'ho presa, ma il giro l'ho fatto tutto, safari a Minneriya e a Yala compresi. A Minneriya gli elefanti c'erano; a Yala il leopardo non l'abbiamo visto, la jeep accanto sì. Attenzione a Yala tra settembre e ottobre: il parco può chiudere qualche settimana, e nel 2026 i blocchi 1 e 2 sono rimasti chiusi dal 14 settembre al 15 ottobre.

## Feste e date da segnare

- **Poya, la luna piena:** ogni mese è festa nazionale. Non si vendono alcolici e molte attività rallentano: conviene guardare il calendario prima di fissare le tappe.
- **Capodanno singalese e tamil, 13-14 aprile:** il Paese va in vacanza, trasporti e alberghi sono pieni.
- **Esala Perahera a Kandy:** tra luglio e agosto, legata alla luna piena di Esala (nel 2027 il 18 luglio). Le date esatte escono qualche settimana prima.

Per entrare serve l'**ETA**, l'autorizzazione elettronica, da chiedere online prima di partire: dal 25 maggio 2026 è gratuita per chi ha il passaporto italiano, spagnolo o britannico e vale 30 giorni.

## Quando costa meno andare in Sri Lanka?

Secondo i dati di KAYAK sui voli dall'Italia, **maggio** è il mese più economico (mediana intorno ai 666 € andata e ritorno), **dicembre** il più caro (circa 984 €), seguito da **agosto** (circa 964 €). La media dell'anno è di circa 800 €. Novembre e la stagione delle piogge abbassano anche il prezzo degli alberghi. Il budget completo è nella guida a [quanto costa un viaggio in Sri Lanka](/consigli/quanto-costa-un-viaggio-in-sri-lanka).

## Domande frequenti

**Qual è il mese migliore per andare in Sri Lanka?**
Febbraio, seguito da gennaio e marzo: costa sud-ovest e altopiano asciutti, Adam's Peak in stagione, mare calmo al sud.

**Si può andare in Sri Lanka ad agosto?**
Sì, puntando sulla costa est, che da luglio a settembre è al suo meglio. Sulla costa ovest e al sud il mare è mosso, e i voli dall'Italia sono tra i più cari dell'anno.

**Quando c'è il monsone in Sri Lanka?**
Ce ne sono due: quello di sud-ovest, da maggio a settembre, sulla costa ovest, al sud e sull'altopiano; quello di nord-est, da ottobre a gennaio, sulla costa est e al nord. Ottobre ha piogge su quasi tutta l'isola.

**Conviene andare in Sri Lanka a novembre?**
Per chi accetta qualche acquazzone sì: c'è poca gente e i prezzi sono bassi. Io ci sono stato a metà novembre: la pioggia l'ho presa, ma il giro si fa.

**Quando salire sull'Adam's Peak?**
Nella stagione del pellegrinaggio, da dicembre a maggio, quando la scalinata è illuminata di notte. I mesi più limpidi per vedere l'alba dalla cima sono gennaio, febbraio e marzo.

**Serve il visto per lo Sri Lanka?**
Serve l'ETA online, da chiedere prima di partire. Dal 25 maggio 2026 per i cittadini italiani, spagnoli e britannici è gratuita e vale 30 giorni.

Per scegliere tra Sri Lanka e Maldive, o unirle, c'è il [confronto tra le due mete](/consigli/sri-lanka-o-maldive); per le idee mese per mese, le guide su dove andare a [gennaio](/consigli/dove-andare-a-gennaio), a [febbraio](/consigli/dove-andare-a-febbraio) e ad [agosto](/consigli/dove-andare-ad-agosto). Tutte le tappe sono nella pagina dello [Sri Lanka](/destinazioni/sri-lanka).`,
    },
    en: {
      titolo: 'Best time to visit Sri Lanka: months, monsoons, east and west coast',
      titoloSeo: 'Best time to visit Sri Lanka: month by month',
      descrizione:
        'Best time to visit Sri Lanka: January-March for the south-west and tea country, July-September for the east coast. Monsoons, Adam’s Peak, festivals, flights.',
      lead:
        "The best time to visit Sri Lanka is January to March, when the south-west coast and the tea country are dry. From May to September it rains in the south-west but the east coast is at its best: with two offset monsoons, the island works all year if you switch sides.",
      corpo: `For the classic route, the Cultural Triangle, Kandy, the tea plantations, Ella and the southern beaches, the best months are **January, February and March**, with highs of 27-30 °C in Kandy and little rain. **May and June** bring the south-west monsoon to the west coast, the south and the hills; **October** is the most uncertain month, with inter-monsoon rain almost everywhere. **From July to September** the east coast is the side to choose. I was in Sri Lanka from 11 to 22 November 2023, in a van with a driver from Negombo to the southern beaches: November is still a rainy low season on the west and south coasts, and the rain caught me on day two, on the road to Anuradhapura.

## When is the best time to visit Sri Lanka?

It depends on the side of the island:

- **South-west and south coast (Negombo, Hikkaduwa, Mirissa):** December to April; the sea is calm roughly from November to April.
- **Tea country (Kandy, Nuwara Eliya, Ella) and Adam's Peak:** January to March. The Adam's Peak pilgrimage season, with the stairway lit up, runs from December to May.
- **East coast:** May to September, at its best in July and August, while the rest of the island still has the monsoon.
- **Cultural Triangle (Anuradhapura, Sigiriya, Polonnaruwa):** can be visited almost all year; here and on the east coast the heaviest rain comes with the north-east monsoon, October to January.

For a first trip combining ancient sites, tea and the sea, **February and March** are the safest months.

## Sri Lanka weather by month

Average temperatures for Kandy and the hill country: the coast is hotter, Nuwara Eliya, at 1,868 metres, much cooler.

| Month | High/low | Rain | Verdict | Good to know |
|---|---|---|---|---|
| January | 27/18 °C | low | ideal | dry south-west and hills, Adam's Peak season |
| February | 28/18 °C | low | ideal | the safest month for the classic route |
| March | 30/18 °C | medium | ideal | getting hotter, still good everywhere except the east |
| April | 30/20 °C | high | good | Sinhala and Tamil New Year on 13-14 April: transport and hotels full |
| May | 29/20 °C | medium | not advised | south-west monsoon on the west and south coasts and the hills |
| June | 28/20 °C | medium | not advised | like May; the east coast starts its good season |
| July | 27/20 °C | medium | good | east coast at its best; Esala Perahera in Kandy (July-August) |
| August | 28/19 °C | medium | good | east coast; among the year's priciest flights |
| September | 28/19 °C | high | good | last window for the east; Yala may close for a few weeks |
| October | 28/19 °C | high | not advised | inter-monsoon rain over most of the island |
| November | 27/19 °C | high | good | still rainy, but few crowds and low prices |
| December | 27/18 °C | high | good | Adam's Peak season restarts; priciest flights of the year |

## January to March: the south-west, tea and Adam's Peak

This is the season when the whole classic route works. In the [Cultural Triangle](/destinazioni/sri-lanka/dambulla-sigiriya) it is hot, but climbing Sigiriya Rock is fine; in the hills between [Kandy](/destinazioni/sri-lanka/kandy), [Nuwara Eliya](/destinazioni/sri-lanka/nuwara-eliya) and [Ella](/destinazioni/sri-lanka/ella) the mornings are clear, and the scenic train between Nanu Oya and Ella has its best views. In the south, at [Hikkaduwa](/destinazioni/sri-lanka/hikkaduwa), the sea is calm. It is also the heart of the Adam's Peak pilgrimage season, starting from [Nallathanniya](/destinazioni/sri-lanka/nallathanniya): you climb at night to reach the top for sunrise. I did it in November, in a line with hundreds of pilgrims: at the top it was 3-6 degrees with the wind, and a fleece was essential. The whole route is in the [Sri Lanka in 12 days](/viaggi/sri-lanka-2023) trip.

## May to September: the east coast

With the south-west monsoon, **May and June** bring rain to Colombo, the south coast and the hills, and the sea in the west is rough. The east coast, on the other side of the mountains, enters its good season instead, which lasts until September: it is the side to pick for a summer trip. In **July and August** the hills get less rain than in early summer, and Kandy holds the **Esala Perahera**, the procession with the elephants of the Temple of the Tooth: the temple announces the 2027 dates a few weeks ahead, and Kandy fills up for those days.

## October and November: the rainy months

**October** is the worst month: between the two monsoons it rains over almost the whole island. **November** stays rainy, especially on the west and south coasts, but it is quiet and cheap. That is when I went: I got rain, but I did the whole route, safaris at Minneriya and Yala included. At Minneriya the elephants were there; at Yala we did not see the leopard, though the jeep next to us did. Watch out for Yala in September and October: the park can close for a few weeks, and in 2026 blocks 1 and 2 were closed from 14 September to 15 October.

## Festivals and dates to note

- **Poya, the full moon:** a public holiday every month. No alcohol is sold and many activities slow down: check the calendar before fixing your stops.
- **Sinhala and Tamil New Year, 13-14 April:** the country goes on holiday, and transport and hotels are full.
- **Esala Perahera in Kandy:** July or August, tied to the Esala full moon (18 July in 2027). Exact dates come out a few weeks before.

To enter you need an **ETA**, the electronic travel authorisation, applied for online before you leave: since 25 May 2026 it is free for Italian, Spanish and British passport holders, among 40 nationalities, and valid for 30 days.

## When is Sri Lanka cheapest?

According to KAYAK data on flights from Italy, **May** is the cheapest month (median around €666 return), **December** the dearest (about €984), followed by **August** (about €964). The yearly average is about €800. November and the rainy season also bring hotel prices down. The full budget is in the guide to [how much a trip to Sri Lanka costs](/consigli/quanto-costa-un-viaggio-in-sri-lanka).

## Frequently asked questions

**What is the best month to visit Sri Lanka?**
February, followed by January and March: dry south-west coast and hills, Adam's Peak in season, calm sea in the south.

**Can you visit Sri Lanka in August?**
Yes, if you focus on the east coast, which is at its best from July to September. On the west and south coasts the sea is rough, and flights are among the year's priciest.

**When is monsoon season in Sri Lanka?**
There are two: the south-west monsoon, May to September, on the west coast, the south and the hills; the north-east monsoon, October to January, on the east coast and in the north. October brings rain almost everywhere.

**Is November a good time to visit Sri Lanka?**
If you accept some downpours, yes: it is quiet and prices are low. I was there in mid-November: I got rain, but the route works.

**When should you climb Adam's Peak?**
In the pilgrimage season, December to May, when the stairway is lit at night. The clearest months for sunrise from the top are January, February and March.

**Do you need a visa for Sri Lanka?**
You need an online ETA before you travel. Since 25 May 2026 it is free for Italian, Spanish, British and US citizens, among others, and valid for 30 days.

To choose between Sri Lanka and the Maldives, or combine them, see the [comparison of the two](/consigli/sri-lanka-o-maldive); for month-by-month ideas, the guides to where to travel in [January](/consigli/dove-andare-a-gennaio), [February](/consigli/dove-andare-a-febbraio) and [August](/consigli/dove-andare-ad-agosto). Every stop is on the [Sri Lanka](/destinazioni/sri-lanka) page.`,
    },
    es: {
      titolo: 'Cuándo viajar a Sri Lanka: mejores meses, monzones, costa este y oeste',
      titoloSeo: 'Cuándo viajar a Sri Lanka: la mejor época',
      descrizione:
        'Cuándo viajar a Sri Lanka: enero-marzo para el suroeste y el té, julio-septiembre para la costa este. Mes a mes, monzones, Adam’s Peak, fiestas y vuelos.',
      lead:
        'La mejor época para viajar a Sri Lanka es de enero a marzo, cuando la costa suroeste y las tierras altas del té están secas. De mayo a septiembre llueve en el suroeste pero la costa este está en su mejor momento: con dos monzones desfasados, la isla se visita todo el año cambiando de lado.',
      corpo: `Para la ruta clásica, el triángulo cultural, Kandy, las plantaciones de té, Ella y las playas del sur, los mejores meses son **enero, febrero y marzo**, con máximas de 27 a 30 °C en Kandy y poca lluvia. **Mayo y junio** traen el monzón del suroeste a la costa oeste, el sur y las tierras altas; **octubre** es el mes más incierto, con lluvias entre monzones casi en todas partes. **De julio a septiembre** conviene la costa este. Yo estuve en Sri Lanka del 11 al 22 de noviembre de 2023, en furgoneta con chófer desde Negombo hasta las playas del sur: noviembre todavía es temporada baja por la lluvia en las costas oeste y sur, y la lluvia me pilló ya el segundo día, de camino a Anuradhapura.

## ¿Cuál es la mejor época para viajar a Sri Lanka?

Depende del lado de la isla:

- **Costa suroeste y sur (Negombo, Hikkaduwa, Mirissa):** de diciembre a abril; el mar está en calma más o menos de noviembre a abril.
- **Tierras altas del té (Kandy, Nuwara Eliya, Ella) y Adam's Peak:** de enero a marzo. La temporada de peregrinación al Adam's Peak, con la escalinata iluminada, va de diciembre a mayo.
- **Costa este:** de mayo a septiembre, con el mejor momento en julio y agosto, cuando el resto de la isla aún tiene el monzón.
- **Triángulo cultural (Anuradhapura, Sigiriya, Polonnaruwa):** se visita casi todo el año; aquí y en la costa este las lluvias más fuertes llegan con el monzón del noreste, de octubre a enero.

Para un primer viaje que une sitios antiguos, té y mar, **febrero y marzo** son los meses más seguros.

## El clima de Sri Lanka mes a mes

Temperaturas medias de Kandy y las tierras altas: en la costa hace más calor, en Nuwara Eliya, a 1.868 metros, mucho más fresco.

| Mes | Máx/mín | Lluvia | Valoración | A tener en cuenta |
|---|---|---|---|---|
| Enero | 27/18 °C | poca | ideal | suroeste y tierras altas secos, temporada del Adam's Peak |
| Febrero | 28/18 °C | poca | ideal | el mes más seguro para la ruta clásica |
| Marzo | 30/18 °C | media | ideal | sube el calor, todavía bueno salvo en el este |
| Abril | 30/20 °C | mucha | bueno | Año Nuevo cingalés y tamil el 13-14: transporte y hoteles llenos |
| Mayo | 29/20 °C | media | no recomendado | monzón del suroeste en las costas oeste y sur y en las tierras altas |
| Junio | 28/20 °C | media | no recomendado | como mayo; la costa este empieza su buena temporada |
| Julio | 27/20 °C | media | bueno | costa este en su mejor momento; Esala Perahera en Kandy (julio-agosto) |
| Agosto | 28/19 °C | media | bueno | costa este; vuelos entre los más caros del año |
| Septiembre | 28/19 °C | mucha | bueno | última ventana para el este; Yala puede cerrar unas semanas |
| Octubre | 28/19 °C | mucha | no recomendado | lluvias entre monzones en casi toda la isla |
| Noviembre | 27/19 °C | mucha | bueno | todavía lluvioso, pero poca gente y precios bajos |
| Diciembre | 27/18 °C | mucha | bueno | vuelve la temporada del Adam's Peak; vuelos más caros del año |

## De enero a marzo: suroeste, té y Adam's Peak

Es la temporada en la que funciona toda la ruta clásica. En el [triángulo cultural](/destinazioni/sri-lanka/dambulla-sigiriya) hace calor, pero se sube bien a la Roca de Sigiriya; en las tierras altas entre [Kandy](/destinazioni/sri-lanka/kandy), [Nuwara Eliya](/destinazioni/sri-lanka/nuwara-eliya) y [Ella](/destinazioni/sri-lanka/ella) las mañanas son despejadas, y el tren panorámico entre Nanu Oya y Ella tiene sus mejores vistas. En el sur, en [Hikkaduwa](/destinazioni/sri-lanka/hikkaduwa), el mar está en calma. Es también el corazón de la temporada de peregrinación al Adam's Peak, que sale de [Nallathanniya](/destinazioni/sri-lanka/nallathanniya): se sube de noche para estar arriba al amanecer. Yo lo hice en noviembre, en fila con cientos de peregrinos: arriba hacía entre 3 y 6 grados con viento, y una sudadera era imprescindible. Toda la ruta está en el viaje [Sri Lanka en 12 días](/viaggi/sri-lanka-2023).

## De mayo a septiembre: la costa este

Con el monzón del suroeste, en **mayo y junio** llueve en Colombo, en la costa sur y en las tierras altas, y el mar del oeste está agitado. La costa este, al otro lado de las montañas, entra en cambio en su buena temporada, que dura hasta septiembre: es el lado para quien viaja en verano. En **julio y agosto** en las tierras altas llueve menos que a principios del verano, y en Kandy se celebra la **Esala Perahera**, la procesión con los elefantes del Templo del Diente: el templo anuncia las fechas de 2027 unas semanas antes, y esos días Kandy se llena.

## Octubre y noviembre: los meses de la lluvia

**Octubre** es el peor mes: entre un monzón y otro llueve en casi toda la isla. **Noviembre** sigue lluvioso, sobre todo en las costas oeste y sur, pero hay poca gente y los precios son bajos. Yo fui justo en noviembre: me tocó lluvia, pero hice toda la ruta, safaris en Minneriya y en Yala incluidos. En Minneriya los elefantes estaban; en Yala no vimos el leopardo, el jeep de al lado sí. Ojo con Yala entre septiembre y octubre: el parque puede cerrar unas semanas, y en 2026 los bloques 1 y 2 estuvieron cerrados del 14 de septiembre al 15 de octubre.

## Fiestas y fechas a tener en cuenta

- **Poya, la luna llena:** cada mes es fiesta nacional. No se venden bebidas alcohólicas y muchas actividades bajan el ritmo: conviene mirar el calendario antes de fijar las etapas.
- **Año Nuevo cingalés y tamil, 13-14 de abril:** el país se va de vacaciones, transporte y hoteles van llenos.
- **Esala Perahera en Kandy:** entre julio y agosto, ligada a la luna llena de Esala (en 2027 el 18 de julio). Las fechas exactas salen unas semanas antes.

Para entrar hace falta la **ETA**, la autorización electrónica, que se pide en línea antes de salir: desde el 25 de mayo de 2026 es gratuita para los pasaportes español, italiano y británico, entre 40 nacionalidades, y vale 30 días.

## ¿Cuándo es más barato viajar a Sri Lanka?

Según los datos de KAYAK sobre vuelos desde Italia, **mayo** es el mes más barato (mediana de unos 666 € ida y vuelta), **diciembre** el más caro (unos 984 €), seguido de **agosto** (unos 964 €). La media del año ronda los 800 €. Noviembre y la temporada de lluvias bajan también el precio de los hoteles. El presupuesto completo está en la guía de [cuánto cuesta un viaje a Sri Lanka](/consigli/quanto-costa-un-viaggio-in-sri-lanka).

## Preguntas frecuentes

**¿Cuál es el mejor mes para viajar a Sri Lanka?**
Febrero, seguido de enero y marzo: costa suroeste y tierras altas secas, Adam's Peak en temporada, mar en calma en el sur.

**¿Se puede viajar a Sri Lanka en agosto?**
Sí, apostando por la costa este, que de julio a septiembre está en su mejor momento. En la costa oeste y en el sur el mar está agitado, y los vuelos están entre los más caros del año.

**¿Cuándo es el monzón en Sri Lanka?**
Hay dos: el del suroeste, de mayo a septiembre, en la costa oeste, el sur y las tierras altas; el del noreste, de octubre a enero, en la costa este y el norte. En octubre llueve en casi toda la isla.

**¿Conviene viajar a Sri Lanka en noviembre?**
Si se aceptan algunos chaparrones, sí: hay poca gente y los precios son bajos. Yo estuve a mediados de noviembre: me tocó lluvia, pero la ruta se hace.

**¿Cuándo subir al Adam's Peak?**
En la temporada de peregrinación, de diciembre a mayo, cuando la escalinata está iluminada de noche. Los meses más despejados para ver el amanecer desde la cima son enero, febrero y marzo.

**¿Hace falta visado para Sri Lanka?**
Hace falta la ETA en línea, antes de salir. Desde el 25 de mayo de 2026 es gratuita para los ciudadanos españoles, italianos y británicos, entre otros, y vale 30 días.

Para elegir entre Sri Lanka y Maldivas, o unirlas, está la [comparación entre las dos](/consigli/sri-lanka-o-maldive); para ideas mes a mes, las guías de dónde viajar en [enero](/consigli/dove-andare-a-gennaio), [febrero](/consigli/dove-andare-a-febbraio) y [agosto](/consigli/dove-andare-ad-agosto). Todas las etapas están en la página de [Sri Lanka](/destinazioni/sri-lanka).`,
    },
  },
}
