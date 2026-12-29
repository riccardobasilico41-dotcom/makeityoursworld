import type { Consiglio } from './tipi'

/*
 * Note di redazione (non visibili). Verifica: 29 dicembre 2026.
 *
 * Parole chiave: it «quando andare a Bali», «periodo migliore per Bali», «Bali stagione delle
 * piogge», «quando andare in Indonesia», «Komodo quando andare», «Raja Ampat periodo migliore»;
 * en «best time to visit Bali», «Bali rainy season», «best time to visit Indonesia», «best time
 * for Komodo / Raja Ampat»; es «cuándo viajar a Bali», «mejor época para ir a Bali», «época de
 * lluvias en Bali».
 *
 * Dati del sito: src/content/paesi-mesi/indonesia.ts (voti, temperature e pioggia di Bali, note
 * su Raja Ampat e Nyepi); viaggio indonesia-isola-per-isola (stagioni per isola: Bali e Nusa
 * aprile-ottobre, Lombok e Gili stagione secca, Komodo aprile-dicembre, Flores maggio-ottobre,
 * Giava maggio-settembre, Sumatra giugno-settembre, Sulawesi maggio-ottobre, Raja Ampat
 * ottobre-aprile con venti da sud-est da maggio a settembre); viaggi giava-bali-gili e
 * indonesia-itinerario (Rick: sei viaggi in Indonesia, tratto Giava-Bali-Gili ad agosto 2024;
 * Ijen di notte con la maschera, alba al Bromo «divisa con centinaia di jeep», danza Kecak a
 * Uluwatu); bali-sulawesi-raja-ampat (Rick a Raja Ampat ad agosto 2026: vento che ha allungato
 * un paio di trasferimenti, mare «clamoroso», dieci giorni senza pioggia, grandi pelagici meno
 * visibili d'estate); bali-nusa-komodo (tre notti su Nusa Penida, liveaboard a Komodo).
 *
 * Fonti dei fatti non personali:
 * - Nyepi 2027 lunedì 8 marzo (Tahun Baru Saka 1949) e Idul Fitri 1448 H il 10-11 marzo 2027:
 *   SKB 3 Menteri sulle festività 2027 (Setneg)
 *   https://setneg.go.id/baca/index/inilah_skb_3_menteri_libur_nasional_dan_cuti_bersama_2027 ;
 *   chiusura dell'aeroporto di Denpasar per 24 ore a ogni Nyepi (prassi confermata ogni anno con
 *   un avviso ufficiale, per il 2027 non ancora pubblicato).
 * - Rinjani: tutti i sentieri chiusi dal 1° gennaio al 31 marzo 2027 (Balai TNGR, via Media
 *   Indonesia e Koran Jakarta, 24/12/2026).
 * - Voli Italia-Denpasar: KAYAK aggiornato 29/12/2026, media 965 € A/R, febbraio il mese più
 *   economico (653 €), agosto 1.273 € e dicembre 1.132 € i più cari; compagnie più scelte Etihad,
 *   Qatar, Turkish, Emirates https://www.kayak.it/voli/Italia-IT0/Bali-Denpasar-DPS
 * - Tassa turistica di Bali 150.000 IDR ed e-VOA: viaggio indonesia-isola-per-isola (verificato
 *   a ottobre-novembre 2026 su lovebali.baliprov.go.id ed evisa.imigrasi.go.id).
 * - Ogoh-ogoh la sera prima del Nyepi: bali.com (guida al Nyepi).
 * - Lasciati fuori: date 2027 di Galungan e Kuningan, temperature del mare, statistiche di arrivi.
 */
export const consiglioQuandoBali: Consiglio = {
  slug: 'quando-andare-a-bali',
  aggiornato: '2026-12-29',
  immagine: '/images/indonesia/jatiluwih-terrazze-riccardo.jpg',
  imageAlt: {
    it: "Le risaie a terrazze di Jatiluwih, a Bali, lucide d'acqua fino all'orizzonte, viste dal drone",
    en: 'The Jatiluwih rice terraces in Bali, glistening with water to the horizon, seen from a drone',
    es: 'Las terrazas de arroz de Jatiluwih, en Bali, brillantes de agua hasta el horizonte, vistas desde un dron',
  },
  viaggi: ['giava-bali-gili', 'bali-nusa-komodo', 'bali-sulawesi-raja-ampat', 'indonesia-isola-per-isola'],
  testi: {
    it: {
      titolo: 'Quando andare a Bali e in Indonesia: mesi migliori, Lombok, Komodo, Raja Ampat',
      titoloSeo: 'Quando andare a Bali: il periodo migliore',
      descrizione:
        "Quando andare a Bali: stagione secca da aprile a ottobre, monsone da novembre a marzo, Nyepi l'8 marzo 2027. Mese per mese, Gili, Komodo, Raja Ampat e voli.",
      lead:
        "Il periodo migliore per andare a Bali è la stagione secca, da aprile a ottobre, con luglio, agosto e settembre come mesi più asciutti. Da novembre a marzo c'è il monsone, e il Nyepi, l'8 marzo 2027, ferma l'isola per 24 ore. Raja Ampat ha la stagione opposta, da ottobre ad aprile.",
      corpo: `A Bali fa caldo tutto l'anno, con massime tra 29 e 32 °C: quello che cambia è la pioggia. Per Bali, le Nusa, Lombok, le Gili e Komodo i mesi migliori sono **da aprile a ottobre**, con **luglio, agosto e settembre** come i più asciutti, ma anche i più pieni e cari. **Da dicembre a febbraio** il monsone porta piogge forti su Bali, Giava e Flores. Io in Indonesia ci sono stato sei volte: il tratto da Giava alle Gili l'ho fatto ad agosto 2024, in piena stagione secca, e Raja Ampat ad agosto 2026, che su tutte le guide è la stagione sbagliata.

## Qual è il periodo migliore per andare a Bali?

Dipende dall'isola. Le più visitate seguono lo stesso calendario di Bali, Raja Ampat va al contrario:

- **Bali e le Nusa (Penida, Lembongan):** da aprile a ottobre. A marzo c'è il Nyepi.
- **Lombok e le Gili:** nella stagione secca. Il Rinjani chiude nei mesi delle piogge: nel 2027 dal 1° gennaio al 31 marzo.
- **Komodo e Flores:** da aprile a dicembre per il parco di Komodo, da maggio a ottobre per Flores.
- **Giava (Borobudur, Bromo, Ijen):** da maggio a settembre, con i cieli più tersi per le albe.
- **Sulawesi:** da maggio a ottobre.
- **Raja Ampat:** da ottobre ad aprile, con il mare più calmo, mante e grandi pelagici.

Per un primo viaggio tra Bali, le Gili e Komodo, **maggio, giugno e settembre** sono i mesi migliori: stagione secca, ma fuori dal pieno di luglio e agosto.

## Bali mese per mese

Temperature medie di Bali, quasi uguali tutto l'anno: la differenza la fanno la pioggia e la folla.

| Mese | Max/min | Pioggia | Giudizio | Da sapere |
|---|---|---|---|---|
| Gennaio | 31/25 °C | molta | sconsigliato | monsone su Bali, Giava e Flores; Raja Ampat al suo meglio |
| Febbraio | 31/25 °C | molta | sconsigliato | il mese più piovoso, ma i voli più economici |
| Marzo | 31/25 °C | molta | buono | Nyepi l'8 marzo 2027: aeroporto chiuso 24 ore |
| Aprile | 31/25 °C | media | ideale | inizio della stagione secca, riapre il Rinjani |
| Maggio | 31/25 °C | media | ideale | secco, meno gente che in estate |
| Giugno | 30/25 °C | media | ideale | ottimo per Komodo, Flores e Giava |
| Luglio | 29/24 °C | poca | ideale | stagione secca e alta stagione: prenotare presto |
| Agosto | 29/24 °C | poca | ideale | il mese più pieno e i voli più cari |
| Settembre | 30/24 °C | poca | ideale | ancora secco, folla in calo |
| Ottobre | 31/25 °C | media | ideale | fine della secca; si apre la finestra di Raja Ampat |
| Novembre | 32/25 °C | molta | buono | tornano le piogge, prezzi più bassi |
| Dicembre | 31/25 °C | molta | sconsigliato | piogge forti; Natale e Capodanno tutto pieno |

## Da aprile a ottobre: la stagione secca

È il periodo in cui funziona quasi tutto l'arcipelago. A [Bali](/destinazioni/indonesia/bali) le risaie di Jatiluwih e Sidemen sono verdi, e a Uluwatu, al tramonto, c'è la danza Kecak: di Bali è la cosa che mi è rimasta impressa più di qualsiasi risaia. Alle [Gili](/destinazioni/indonesia/lombok-gili) il mare è calmo per le barche veloci, e a [Komodo](/destinazioni/indonesia/komodo) si dorme in barca per essere a Padar all'alba. Su [Giava](/destinazioni/indonesia/giava) è la stagione delle albe: all'Ijen sono salito al buio con la maschera antigas, e l'alba sul Bromo è spettacolare, anche se si divide con centinaia di jeep. Il giro che ho fatto ad agosto è nel viaggio [Giava, Bali e Gili in due settimane](/viaggi/giava-bali-gili); quello con le Nusa e Komodo in [Bali, Nusa Penida e Komodo](/viaggi/bali-nusa-komodo).

**Luglio e agosto** sono il picco: voli più cari, alloggi pieni, code a Kelingking e sui punti panoramici. **Maggio, giugno e settembre** hanno lo stesso tempo con meno gente.

## Da novembre a marzo: il monsone

Da novembre la pioggia torna, e **dicembre, gennaio e febbraio** sono i mesi più bagnati: acquazzoni forti, umidità alta e mare più mosso per le traversate. Non piove tutto il giorno, e i prezzi scendono, ma le escursioni in barca e i trekking diventano incerti: il Rinjani, a Lombok, resta chiuso da gennaio a marzo. Tra **Natale e Capodanno** Bali è comunque piena. **Marzo** è un mese di passaggio: si può andare, ma attenzione al Nyepi.

## Raja Ampat: la stagione al contrario

[Raja Ampat](/destinazioni/indonesia/raja-ampat), in Papua, segue un altro calendario: il periodo migliore va **da ottobre ad aprile**, con il mare più calmo, le mante e i grandi pelagici. Da maggio a settembre soffiano i venti da sud-est, i trasferimenti si allungano e le uscite nelle zone esposte possono saltare. Io ci sono stato ad agosto 2026: il vento ha allungato un paio di trasferimenti tra le isole, ma il mare è stato clamoroso lo stesso, con dieci giorni senza una goccia di pioggia. D'estate però i grandi pelagici si vedono meno. Il viaggio è [Bali, Sulawesi e Raja Ampat in 12 giorni](/viaggi/bali-sulawesi-raja-ampat).

## Il Nyepi e le feste del 2027

Il **Nyepi**, il capodanno balinese, nel 2027 cade **lunedì 8 marzo**. Per 24 ore Bali si ferma: niente luci, niente rumore, nessuno in strada, e l'**aeroporto di Denpasar chiude**. Chi è sull'isola resta in albergo. La sera prima si sfila con gli ogoh-ogoh, i grandi pupazzi di cartapesta. Nella stessa settimana, il 10 e 11 marzo 2027, c'è l'**Idul Fitri**, la fine del Ramadan, la festa più sentita in Indonesia: voli interni e traghetti si riempiono.

Per entrare in Indonesia servono il visto **e-VOA**, da chiedere online, e la **All Indonesia Arrival Card**, gratuita. A Bali si paga anche una **tassa turistica** di 150.000 rupie a persona, online sul sito ufficiale Love Bali.

## Quando costa meno andare a Bali?

Secondo i dati di KAYAK sui voli dall'Italia, **febbraio** è il mese più economico (mediana intorno ai 653 € andata e ritorno), **agosto** il più caro (circa 1.273 €), seguito da **dicembre** (circa 1.132 €). La media dell'anno è di circa 965 €. Il budget completo è nella guida a [quanto costa un viaggio a Bali](/consigli/quanto-costa-un-viaggio-a-bali).

## Domande frequenti

**Qual è il mese migliore per andare a Bali?**
Giugno e settembre: stagione secca, mare calmo e meno gente che a luglio e agosto. Maggio è quasi altrettanto buono.

**Conviene andare a Bali nella stagione delle piogge?**
Si può, soprattutto a novembre e a marzo: piove a scrosci e i prezzi scendono. Dicembre, gennaio e febbraio sono i mesi più bagnati, con barche e trekking incerti.

**Com'è Bali ad agosto?**
Asciutta e calda, ma è il mese più pieno: voli cari, alloggi da prenotare presto e code nei posti più famosi. Io ci sono stato ad agosto, ed è il mese che dà più garanzie sul tempo.

**Quando è il Nyepi nel 2027?**
Lunedì 8 marzo 2027. Per 24 ore Bali si ferma e l'aeroporto chiude: chi è sull'isola resta in albergo.

**Quando andare a Komodo?**
Da aprile a dicembre per il parco, con il mare più tranquillo nei mesi secchi. Per Flores il periodo migliore va da maggio a ottobre.

**Quando andare a Raja Ampat?**
Da ottobre ad aprile, quando il mare è più calmo. Da maggio a settembre c'è vento; io ci sono stato ad agosto e il mare era bellissimo, ma un paio di trasferimenti si sono allungati.

Per scegliere tra Bali e la Thailandia c'è il [confronto tra le due mete](/consigli/bali-o-thailandia), e per le Gili la guida [Gili Trawangan, Air o Meno](/consigli/gili-trawangan-air-o-meno). Tutte le isole, una per una, sono nella guida [Indonesia isola per isola](/viaggi/indonesia-isola-per-isola) e nella pagina dell'[Indonesia](/destinazioni/indonesia); le idee mese per mese nelle guide su dove andare a [giugno](/consigli/dove-andare-a-giugno), ad [agosto](/consigli/dove-andare-ad-agosto) e a [settembre](/consigli/dove-andare-a-settembre).`,
    },
    en: {
      titolo: 'Best time to visit Bali and Indonesia: months, Lombok, Komodo, Raja Ampat',
      titoloSeo: 'Best time to visit Bali: month by month',
      descrizione:
        'Best time to visit Bali: dry season April to October, monsoon November to March, Nyepi on 8 March 2027. Month by month, Gili, Komodo, Raja Ampat, flights.',
      lead:
        'The best time to visit Bali is the dry season, April to October, with July, August and September the driest months. From November to March it is monsoon season, and Nyepi, on 8 March 2027, shuts the island down for 24 hours. Raja Ampat has the opposite season, October to April.',
      corpo: `Bali is hot all year, with highs of 29-32 °C: what changes is the rain. For Bali, the Nusa islands, Lombok, the Gilis and Komodo the best months are **April to October**, with **July, August and September** the driest, but also the busiest and dearest. **From December to February** the monsoon brings heavy rain to Bali, Java and Flores. I have been to Indonesia six times: I did the stretch from Java to the Gilis in August 2024, in the heart of the dry season, and Raja Ampat in August 2026, which every guide calls the wrong season.

## When is the best time to visit Bali?

It depends on the island. The most visited ones follow Bali's calendar, Raja Ampat runs the other way:

- **Bali and the Nusa islands (Penida, Lembongan):** April to October. Nyepi falls in March.
- **Lombok and the Gilis:** the dry season. Rinjani closes in the rainy months: in 2027 from 1 January to 31 March.
- **Komodo and Flores:** April to December for Komodo National Park, May to October for Flores.
- **Java (Borobudur, Bromo, Ijen):** May to September, with the clearest skies for sunrise.
- **Sulawesi:** May to October.
- **Raja Ampat:** October to April, with calmer seas, mantas and big pelagics.

For a first trip covering Bali, the Gilis and Komodo, **May, June and September** are the best months: dry season, but outside the July-August peak.

## Bali weather by month

Average temperatures for Bali, nearly the same all year: the difference is rain and crowds.

| Month | High/low | Rain | Verdict | Good to know |
|---|---|---|---|---|
| January | 31/25 °C | high | not advised | monsoon on Bali, Java and Flores; Raja Ampat at its best |
| February | 31/25 °C | high | not advised | the wettest month, but the cheapest flights |
| March | 31/25 °C | high | good | Nyepi on 8 March 2027: airport closed for 24 hours |
| April | 31/25 °C | medium | ideal | dry season starts, Rinjani reopens |
| May | 31/25 °C | medium | ideal | dry, fewer people than in summer |
| June | 30/25 °C | medium | ideal | great for Komodo, Flores and Java |
| July | 29/24 °C | low | ideal | dry season and peak season: book early |
| August | 29/24 °C | low | ideal | the busiest month and the priciest flights |
| September | 30/24 °C | low | ideal | still dry, crowds thinning |
| October | 31/25 °C | medium | ideal | end of the dry season; Raja Ampat window opens |
| November | 32/25 °C | high | good | rain returns, lower prices |
| December | 31/25 °C | high | not advised | heavy rain; Christmas and New Year fully booked |

## April to October: the dry season

This is when almost the whole archipelago works. In [Bali](/destinazioni/indonesia/bali) the rice terraces of Jatiluwih and Sidemen are green, and at Uluwatu, at sunset, there is the Kecak dance: of everything in Bali, it is what stayed with me more than any rice field. In the [Gilis](/destinazioni/indonesia/lombok-gili) the sea is calm for the fast boats, and in [Komodo](/destinazioni/indonesia/komodo) you sleep on a boat to be on Padar at sunrise. On [Java](/destinazioni/indonesia/giava) it is sunrise season: I climbed Ijen in the dark with a gas mask, and sunrise over Bromo is spectacular, even if you share it with hundreds of jeeps. The route I did in August is in the [Java, Bali and the Gilis in two weeks](/viaggi/giava-bali-gili) trip; the one with the Nusa islands and Komodo in [Bali, Nusa Penida and Komodo](/viaggi/bali-nusa-komodo).

**July and August** are the peak: dearer flights, full accommodation, queues at Kelingking and the viewpoints. **May, June and September** have the same weather with fewer people.

## November to March: the monsoon

From November the rain returns, and **December, January and February** are the wettest months: heavy downpours, high humidity and rougher seas for crossings. It does not rain all day, and prices drop, but boat trips and treks become uncertain: Rinjani, on Lombok, stays closed from January to March. Between **Christmas and New Year** Bali is full anyway. **March** is a transition month: it works, but watch out for Nyepi.

## Raja Ampat: the opposite season

[Raja Ampat](/destinazioni/indonesia/raja-ampat), in Papua, follows another calendar: the best time is **October to April**, with calmer seas, mantas and big pelagics. From May to September south-easterly winds blow, transfers take longer and trips to exposed spots can be cancelled. I was there in August 2026: the wind stretched a couple of transfers between islands, but the sea was stunning all the same, with ten days without a drop of rain. In summer, though, the big pelagics are seen less. The trip is [Bali, Sulawesi and Raja Ampat in 12 days](/viaggi/bali-sulawesi-raja-ampat).

## Nyepi and the 2027 holidays

**Nyepi**, the Balinese New Year, falls on **Monday 8 March** in 2027. For 24 hours Bali stops: no lights, no noise, nobody on the streets, and **Denpasar airport closes**. Anyone on the island stays at their hotel. The evening before, the ogoh-ogoh, giant papier-mâché figures, are paraded. In the same week, on 10 and 11 March 2027, comes **Eid al-Fitr**, the end of Ramadan and Indonesia's biggest holiday: domestic flights and ferries fill up.

To enter Indonesia you need the **e-VOA** visa, applied for online, and the free **All Indonesia Arrival Card**. Bali also charges a **tourist levy** of 150,000 rupiah per person, paid online on the official Love Bali site.

## When is Bali cheapest?

According to KAYAK data on flights from Italy, **February** is the cheapest month (median around €653 return), **August** the dearest (about €1,273), followed by **December** (about €1,132). The yearly average is about €965. The full budget is in the guide to [how much a trip to Bali costs](/consigli/quanto-costa-un-viaggio-a-bali).

## Frequently asked questions

**What is the best month to visit Bali?**
June and September: dry season, calm sea and fewer people than in July and August. May is almost as good.

**Is it worth visiting Bali in the rainy season?**
It can be, especially in November and March: rain comes in bursts and prices fall. December, January and February are the wettest months, with boats and treks uncertain.

**What is Bali like in August?**
Dry and hot, but it is the busiest month: expensive flights, accommodation to book early and queues at the famous spots. I was there in August, and it is the month that gives the best weather guarantee.

**When is Nyepi in 2027?**
Monday 8 March 2027. For 24 hours Bali stops and the airport closes: anyone on the island stays at their hotel.

**When is the best time to visit Komodo?**
April to December for the park, with the calmest seas in the dry months. For Flores the best time is May to October.

**When is the best time to visit Raja Ampat?**
October to April, when the sea is calmer. From May to September it is windy; I went in August and the sea was beautiful, but a couple of transfers took longer.

To choose between Bali and Thailand, see the [comparison of the two](/consigli/bali-o-thailandia), and for the Gilis the guide [Gili Trawangan, Air or Meno](/consigli/gili-trawangan-air-o-meno). Every island, one by one, is in the [Indonesia island by island](/viaggi/indonesia-isola-per-isola) guide and on the [Indonesia](/destinazioni/indonesia) page; month-by-month ideas are in the guides to where to travel in [June](/consigli/dove-andare-a-giugno), [August](/consigli/dove-andare-ad-agosto) and [September](/consigli/dove-andare-a-settembre).`,
    },
    es: {
      titolo: 'Cuándo viajar a Bali e Indonesia: mejores meses, Lombok, Komodo, Raja Ampat',
      titoloSeo: 'Cuándo viajar a Bali: la mejor época',
      descrizione:
        'Cuándo viajar a Bali: estación seca de abril a octubre, monzón de noviembre a marzo, Nyepi el 8 de marzo de 2027. Mes a mes, Gili, Komodo, Raja Ampat y vuelos.',
      lead:
        'La mejor época para viajar a Bali es la estación seca, de abril a octubre, con julio, agosto y septiembre como los meses más secos. De noviembre a marzo hay monzón, y el Nyepi, el 8 de marzo de 2027, paraliza la isla 24 horas. Raja Ampat tiene la temporada contraria, de octubre a abril.',
      corpo: `En Bali hace calor todo el año, con máximas de 29 a 32 °C: lo que cambia es la lluvia. Para Bali, las Nusa, Lombok, las Gili y Komodo los mejores meses son **de abril a octubre**, con **julio, agosto y septiembre** como los más secos, pero también los más llenos y caros. **De diciembre a febrero** el monzón trae lluvias fuertes a Bali, Java y Flores. Yo he estado en Indonesia seis veces: el tramo de Java a las Gili lo hice en agosto de 2024, en plena estación seca, y Raja Ampat en agosto de 2026, que todas las guías marcan como la temporada equivocada.

## ¿Cuál es la mejor época para viajar a Bali?

Depende de la isla. Las más visitadas siguen el calendario de Bali, Raja Ampat va al revés:

- **Bali y las Nusa (Penida, Lembongan):** de abril a octubre. En marzo está el Nyepi.
- **Lombok y las Gili:** en la estación seca. El Rinjani cierra en los meses de lluvia: en 2027, del 1 de enero al 31 de marzo.
- **Komodo y Flores:** de abril a diciembre para el parque de Komodo, de mayo a octubre para Flores.
- **Java (Borobudur, Bromo, Ijen):** de mayo a septiembre, con los cielos más despejados para los amaneceres.
- **Célebes (Sulawesi):** de mayo a octubre.
- **Raja Ampat:** de octubre a abril, con el mar más en calma, mantas y grandes pelágicos.

Para un primer viaje entre Bali, las Gili y Komodo, **mayo, junio y septiembre** son los mejores meses: estación seca, pero fuera del pico de julio y agosto.

## El clima de Bali mes a mes

Temperaturas medias de Bali, casi iguales todo el año: la diferencia la marcan la lluvia y la gente.

| Mes | Máx/mín | Lluvia | Valoración | A tener en cuenta |
|---|---|---|---|---|
| Enero | 31/25 °C | mucha | no recomendado | monzón en Bali, Java y Flores; Raja Ampat en su mejor momento |
| Febrero | 31/25 °C | mucha | no recomendado | el mes más lluvioso, pero los vuelos más baratos |
| Marzo | 31/25 °C | mucha | bueno | Nyepi el 8 de marzo de 2027: aeropuerto cerrado 24 horas |
| Abril | 31/25 °C | media | ideal | empieza la estación seca, reabre el Rinjani |
| Mayo | 31/25 °C | media | ideal | seco, menos gente que en verano |
| Junio | 30/25 °C | media | ideal | muy bueno para Komodo, Flores y Java |
| Julio | 29/24 °C | poca | ideal | estación seca y temporada alta: reservar pronto |
| Agosto | 29/24 °C | poca | ideal | el mes más lleno y los vuelos más caros |
| Septiembre | 30/24 °C | poca | ideal | todavía seco, baja la gente |
| Octubre | 31/25 °C | media | ideal | fin de la estación seca; se abre la ventana de Raja Ampat |
| Noviembre | 32/25 °C | mucha | bueno | vuelven las lluvias, precios más bajos |
| Diciembre | 31/25 °C | mucha | no recomendado | lluvias fuertes; Navidad y Año Nuevo todo lleno |

## De abril a octubre: la estación seca

Es la época en la que funciona casi todo el archipiélago. En [Bali](/destinazioni/indonesia/bali) las terrazas de arroz de Jatiluwih y Sidemen están verdes, y en Uluwatu, al atardecer, está la danza Kecak: de Bali es lo que más se me quedó grabado, más que cualquier arrozal. En las [Gili](/destinazioni/indonesia/lombok-gili) el mar está en calma para las lanchas rápidas, y en [Komodo](/destinazioni/indonesia/komodo) se duerme en barco para estar en Padar al amanecer. En [Java](/destinazioni/indonesia/giava) es la temporada de los amaneceres: al Ijen subí de noche con la máscara antigás, y el amanecer sobre el Bromo es espectacular, aunque se comparte con cientos de jeeps. La ruta que hice en agosto está en el viaje [Java, Bali y Gili en dos semanas](/viaggi/giava-bali-gili); la de las Nusa y Komodo en [Bali, Nusa Penida y Komodo](/viaggi/bali-nusa-komodo).

**Julio y agosto** son el pico: vuelos más caros, alojamientos llenos, colas en Kelingking y en los miradores. **Mayo, junio y septiembre** tienen el mismo tiempo con menos gente.

## De noviembre a marzo: el monzón

Desde noviembre vuelve la lluvia, y **diciembre, enero y febrero** son los meses más húmedos: chaparrones fuertes, mucha humedad y el mar más agitado para las travesías. No llueve todo el día, y los precios bajan, pero las excursiones en barco y los trekkings se vuelven inciertos: el Rinjani, en Lombok, sigue cerrado de enero a marzo. Entre **Navidad y Año Nuevo** Bali está llena igualmente. **Marzo** es un mes de transición: se puede ir, pero ojo con el Nyepi.

## Raja Ampat: la temporada al revés

[Raja Ampat](/destinazioni/indonesia/raja-ampat), en Papúa, sigue otro calendario: la mejor época va **de octubre a abril**, con el mar más en calma, las mantas y los grandes pelágicos. De mayo a septiembre soplan los vientos del sureste, los traslados se alargan y las salidas a las zonas expuestas pueden cancelarse. Yo estuve en agosto de 2026: el viento alargó un par de traslados entre islas, pero el mar fue espectacular igualmente, con diez días sin una gota de lluvia. En verano, eso sí, los grandes pelágicos se ven menos. El viaje es [Bali, Célebes y Raja Ampat en 12 días](/viaggi/bali-sulawesi-raja-ampat).

## El Nyepi y las fiestas de 2027

El **Nyepi**, el año nuevo balinés, en 2027 cae el **lunes 8 de marzo**. Durante 24 horas Bali se detiene: sin luces, sin ruido, nadie en la calle, y el **aeropuerto de Denpasar cierra**. Quien está en la isla se queda en el hotel. La noche antes desfilan los ogoh-ogoh, grandes figuras de cartón piedra. En la misma semana, el 10 y 11 de marzo de 2027, llega el **Idul Fitri**, el fin del Ramadán y la fiesta más importante de Indonesia: vuelos internos y ferris se llenan.

Para entrar en Indonesia hacen falta el visado **e-VOA**, que se pide en línea, y la **All Indonesia Arrival Card**, gratuita. En Bali se paga además una **tasa turística** de 150.000 rupias por persona, en línea en la web oficial Love Bali.

## ¿Cuándo es más barato viajar a Bali?

Según los datos de KAYAK sobre vuelos desde Italia, **febrero** es el mes más barato (mediana de unos 653 € ida y vuelta), **agosto** el más caro (unos 1.273 €), seguido de **diciembre** (unos 1.132 €). La media del año ronda los 965 €. El presupuesto completo está en la guía de [cuánto cuesta un viaje a Bali](/consigli/quanto-costa-un-viaggio-a-bali).

## Preguntas frecuentes

**¿Cuál es el mejor mes para viajar a Bali?**
Junio y septiembre: estación seca, mar en calma y menos gente que en julio y agosto. Mayo es casi igual de bueno.

**¿Conviene ir a Bali en época de lluvias?**
Se puede, sobre todo en noviembre y en marzo: llueve a ratos y los precios bajan. Diciembre, enero y febrero son los meses más húmedos, con barcos y trekkings inciertos.

**¿Cómo es Bali en agosto?**
Seca y calurosa, pero es el mes más lleno: vuelos caros, alojamiento que reservar pronto y colas en los sitios más famosos. Yo estuve en agosto, y es el mes que más garantías da con el tiempo.

**¿Cuándo es el Nyepi en 2027?**
El lunes 8 de marzo de 2027. Durante 24 horas Bali se detiene y el aeropuerto cierra: quien está en la isla se queda en el hotel.

**¿Cuándo ir a Komodo?**
De abril a diciembre para el parque, con el mar más tranquilo en los meses secos. Para Flores la mejor época va de mayo a octubre.

**¿Cuándo ir a Raja Ampat?**
De octubre a abril, cuando el mar está más en calma. De mayo a septiembre hay viento; yo fui en agosto y el mar era precioso, pero un par de traslados se alargaron.

Para elegir entre Bali y Tailandia está la [comparación entre las dos](/consigli/bali-o-thailandia), y para las Gili la guía [Gili Trawangan, Air o Meno](/consigli/gili-trawangan-air-o-meno). Todas las islas, una a una, están en la guía [Indonesia isla por isla](/viaggi/indonesia-isola-per-isola) y en la página de [Indonesia](/destinazioni/indonesia); las ideas mes a mes, en las guías de dónde viajar en [junio](/consigli/dove-andare-a-giugno), [agosto](/consigli/dove-andare-ad-agosto) y [septiembre](/consigli/dove-andare-a-settembre).`,
    },
  },
}
