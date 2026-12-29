import type { Consiglio } from './tipi'

/*
 * Fonti (verificate il 22/12/2026; non visibili in pagina).
 * Indirizzi di Rick (Yerba Santa, Casa T'HŌ, Micaela Mar & Leña, MUGY, La Fundación Mezcalería, La Negrita,
 *   mercado municipal con cochinita e panuchos): appunti in src/content/viaggi/13-messico-beach-life.md e 95-messico-yucatan-completo.md.
 *   Controlli: Yerba Santa, Paseo de Montejo (opentable.com/r/yerba-santa-merida; foodandpleasure.com/yerba-santa-paseo-montejo);
 *   MUGY, Calle 62 #466 tra 55 e 57, Santa Lucía (escapadas.mexicodesconocido.com.mx; afar.com);
 *   Micaela Mar y Leña: Guida Michelin México 2026, selezionato, $$ (guide.michelin.com/mx/es/yucatan/restaurantes).
 * Aggiunte:
 *   - Mercado Lucas de Gálvez (il mercato municipale, dal 1887) e Mercado de Santiago con la taquería La Lupita
 *     (cochinita e relleno negro, finiscono presto): posta.com.mx/yucatan/que-comer-en-el-mercado-de-santiago-en-merida; yucatantoday.com/en/blog/meridas-markets.
 *   - Taquerías Kisín: Bib Gourmand 2026, C. 30 #301 tra 37 e 37 A, San Ramón Norte; progetto di Roberto Solís
 *     (guide.michelin.com/mx/es/yucatan/merida_2068208/restaurante/taquerias-kisin).
 *   - Pancho Maíz: Bib Gourmand 2026, Young Chef Award a Xóchitl Valdés; Calle 59, Parque de la Mejorada; lun-sab 9-16
 *     (guide.michelin.com/mx/es/yucatan/restaurantes; foodandpleasure.com/pancho-maiz-merida).
 *   - Ramiro Cocina: Michelin 2026 selezionato, $, cucina di masa della chef Aleli Vicencio, Calle 41, zona Paseo de Montejo
 *     (guide.michelin.com; opentable.co.uk/r/ramiro-cocina-merida).
 *   - La Chaya Maya: cucina yucateca classica, Calle 57 x 62 accanto al Parque Santa Lucía, seconda sede in Calle 55
 *     (yucatanliving.com/merida-restaurants/la-chaya-maya; yucatantoday.com).
 *   - Wayan'e: tacos della colazione, huevo con chaya, sede su Calle 59 (yucatanliving.com/food/yucatan-taco-stand; fodors.com).
 *   - Huniik: una stella Michelin 2026, chef Roberto Solís, 16 coperti (guide.michelin.com/mx/es/yucatan/restaurantes; grupoanimal.mx).
 */
export const consiglioDoveMangiareMerida: Consiglio = {
  slug: 'dove-mangiare-a-merida',
  aggiornato: '2026-12-22',
  immagine: '/images/viaggi/messico-beach-life/giorno-3-merida-paseo-montejo.jpg',
  imageAlt: {
    it: 'Una delle eleganti dimore coloniali sul Paseo de Montejo, il viale monumentale di Mérida',
    en: 'One of the elegant colonial mansions on Paseo de Montejo, Mérida’s grand avenue',
    es: 'Una de las elegantes casonas coloniales del Paseo de Montejo, la gran avenida de Mérida',
  },
  viaggi: ['messico-yucatan-completo', 'messico-beach-life'],
  destinazione: 'messico/merida',
  testi: {
    it: {
      titolo: 'Dove mangiare a Mérida: casonas coloniali, mercati e cochinita',
      titoloSeo: 'Dove mangiare a Mérida: i posti di Rick e altri 8',
      descrizione:
        'Dove mangiare a Mérida: Yerba Santa, Casa T’HŌ, Micaela e MUGY nelle casonas coloniali, la cochinita ai mercati, Kisín e Pancho Maíz della Michelin, La Negrita e la Mezcalería.',
      lead:
        'Mérida è la capitale della cucina yucateca. A pranzo si mangia al mercato, la sera in una casona con il cortile coloniale: per me è d’obbligo almeno una volta. Ecco i miei indirizzi e altri otto verificati.',
      corpo: `La cucina dello Yucatán è diversa da quella del resto del Messico. Usa poco peperoncino nei piatti e molto nelle salse, a parte l’habanero. Le basi sono l’**achiote**, l’arancia amara, il **recado** (un impasto di spezie) e la cottura nel **pib**, il forno scavato nella terra. Nel 2026 lo Yucatán è entrato per la prima volta nella Guida Michelin, con tre stelle e tre Bib Gourmand. Per orientarsi: 1 € vale circa 20 pesos messicani (MXN).

## Cosa mangiare

- **Cochinita pibil.** Maiale marinato nell’achiote e nell’arancia amara, cotto a lungo nella foglia di banano. Si mangia la mattina, in tacos o in torta, e finisce presto.
- **Poc chuc.** Fettine di maiale marinate negli agrumi e cotte alla brace, con cipolla arrostita.
- **Sopa de lima.** Brodo di pollo con la lima locale e strisce di tortilla fritta.
- **Relleno negro.** Tacchino in una salsa nera di peperoncini bruciati, con un ripieno di uovo e carne.
- **Papadzules.** Tortillas ripiene di uovo sodo, coperte da una salsa di semi di zucca e da una di pomodoro.
- **Panuchos e salbutes.** Piccole tortillas fritte con pollo o tacchino, cipolla rossa e avocado.
- **Marquesitas.** La cialda croccante arrotolata con il formaggio olandese: si comprano la sera, per strada.

## I miei indirizzi

Una cena in una **casona con il cortile coloniale** è d’obbligo. In ordine di preferenza:

1. **Yerba Santa** (Paseo de Montejo). In una delle case più belle del viale. **€€€**.
2. **Casa T’HŌ** (Paseo de Montejo).
3. **Micaela Mar & Leña** (centro). Pesce e cucina alla brace; nel 2026 è anche nella selezione della Guida Michelin. **€€**.
4. **MUGY, Museo de la Gastronomía Yucateca** (Calle 62, vicino al Parque Santa Lucía). Ristorante e piccolo museo della cucina yucateca. **€€**.

**La Negrita** (centro). Ci sono stato la sera per un aperitivo e un drink. Chiude verso le 22: conviene andarci presto e, nel fine settimana, prenotare.

**La Fundación Mezcalería** (centro). Per il dopocena: un locale grande, con musica dal vivo, dove non serve prenotare.

**Il mercado municipal** (centro). Il mercato con frutta, spezie e artigianato, dove si mangiano anche i piatti più classici, come la cochinita pibil e i panuchos.

## Mercati

**Mercado Lucas de Gálvez** (centro). È il mercato municipale, il più grande della città, aperto nel 1887. Ai banchi e nelle loncherías si mangiano cochinita, lechón, panuchos e salbutes, la mattina e a pranzo. **€**.

**Mercado de Santiago** (Calle 72 con 57, quartiere di Santiago). Più piccolo e tranquillo. Dentro c’è la **taquería La Lupita**, nota per i tacos di cochinita e il relleno negro. La cochinita finisce presto: si va a colazione. **€**.

## Tacos e cucina yucateca

**Taquerías Kisín** (Calle 30, San Ramón Norte). La taquería del cuoco Roberto Solís, Bib Gourmand della Michelin nel 2026. Tacos con il «pastor negro» e una serie di salse fatte in casa. **€€**.

**La Chaya Maya** (Calle 57 con 62, accanto al Parque Santa Lucía). Un classico della cucina yucateca di casa: sopa de lima, papadzules, relleno negro. C’è una seconda sede a un isolato, in Calle 55. Spesso è pieno. **€€**.

**Ramiro Cocina** (Calle 41, zona Paseo de Montejo). La cucina della chef Aleli Vicencio, tutta attorno alla masa di mais: quesadillas, tacos, empanadas, con un menù alla lavagna. Nella selezione Michelin 2026. **€**.

## Colazione

**Wayan’e** (Calle 59, centro, e altre sedi). Tacos della mattina, tra cui l’uovo con la chaya, una verdura locale. **€**.

**Pancho Maíz** (Calle 59, vicino al Parque de la Mejorada). Un piccolo locale-panetteria dedicato al mais nativo, Bib Gourmand nel 2026; la chef Xóchitl Valdés ha vinto il premio Michelin per i giovani cuochi. Dal lunedì al sabato, dalla mattina al primo pomeriggio. **€€**.

## Per una sera speciale

**Huniik** (centro). Una stella Michelin nel 2026: il menù degustazione di Roberto Solís sulla cucina maya, per sedici persone a sera. **€€€€**. Si prenota con largo anticipo.

## Consigli pratici

- **Orari.** Verso mezzogiorno in città fa molto caldo. Conviene il mercato la mattina presto e la cena dopo le 20, quando si sta bene nei cortili.
- **Prenotare.** Per Yerba Santa, Casa T’HŌ, Huniik e La Negrita nel fine settimana. Mercati e taquerías non prenotano.
- **Contanti.** Ai mercati e ai banchi servono pesos in banconote piccole.
- **Mance.** Nei ristoranti il 10-15%; controlla se il servizio è già nel conto.
- **Domenica.** La mattina il Paseo de Montejo è chiuso alle auto e in Plaza Grande ci sono mercatino e musica.
- **Giorni di chiusura.** Molti ristoranti chiudono un giorno a settimana: meglio controllare prima.

Le cose da vedere sono nella guida a [Mérida](/destinazioni/messico/merida). Mérida è la base di [Yucatán completo](/viaggi/messico-yucatan-completo) e una tappa di [Messico Beach Life](/viaggi/messico-beach-life).

## Domande frequenti

**Dove si mangia la cochinita migliore a Mérida?**
Ai mercati, la mattina: al Lucas de Gálvez e al Mercado de Santiago, da La Lupita. A mezzogiorno spesso è già finita.

**Dove cenare in una casona coloniale a Mérida?**
Il mio ordine: Yerba Santa, Casa T’HŌ, Micaela Mar & Leña e MUGY.

**Ci sono ristoranti Michelin a Mérida?**
Sì, dal 2026. Huniik e La Barra de Huniik hanno una stella; Taquerías Kisín e Pancho Maíz sono Bib Gourmand, cioè buoni a prezzi contenuti.

**Dove andare dopo cena a Mérida?**
Alla Negrita, che però chiude verso le 22, e poi alla Fundación Mezcalería, con la musica dal vivo.`,
    },
    en: {
      titolo: 'Where to eat in Mérida: colonial mansions, markets and cochinita',
      titoloSeo: 'Where to eat in Mérida: Rick’s picks and 8 more',
      descrizione:
        'Where to eat in Mérida: Yerba Santa, Casa T’HŌ, Micaela and MUGY in colonial casonas, cochinita at the markets, Michelin-listed Kisín and Pancho Maíz, La Negrita and the Mezcalería.',
      lead:
        'Mérida is the capital of Yucatecan cooking. Lunch is at the market, dinner in a casona with a colonial courtyard: for me that’s a must at least once. Here are my places and eight more, all verified.',
      corpo: `Yucatán’s food differs from the rest of Mexico. Dishes use little chilli and the salsas a lot, habanero above all. The basics are **achiote**, sour orange, **recado** (a spice paste) and cooking in the **pib**, the pit oven dug in the ground. In 2026 Yucatán entered the Michelin Guide for the first time, with three stars and three Bib Gourmands. For reference: €1 is about 20 Mexican pesos (MXN).

## What to eat

- **Cochinita pibil.** Pork marinated in achiote and sour orange, slow-cooked in banana leaf. Eaten in the morning, in tacos or tortas, and it sells out early.
- **Poc chuc.** Thin pork slices marinated in citrus and grilled, with roasted onion.
- **Sopa de lima.** Chicken broth with the local lime and strips of fried tortilla.
- **Relleno negro.** Turkey in a black sauce of burnt chillies, with an egg and meat stuffing.
- **Papadzules.** Tortillas filled with hard-boiled egg, under a pumpkin-seed sauce and a tomato one.
- **Panuchos and salbutes.** Small fried tortillas with chicken or turkey, red onion and avocado.
- **Marquesitas.** The crisp rolled wafer with Edam cheese: bought on the street in the evening.

## My places

A dinner in a **casona with a colonial courtyard** is a must. In order of preference:

1. **Yerba Santa** (Paseo de Montejo). In one of the finest houses on the avenue. **€€€**.
2. **Casa T’HŌ** (Paseo de Montejo).
3. **Micaela Mar & Leña** (centre). Seafood and wood-fire cooking; in 2026 it is also in the Michelin Guide selection. **€€**.
4. **MUGY, Museo de la Gastronomía Yucateca** (Calle 62, near Parque Santa Lucía). A restaurant and small museum of Yucatecan cooking. **€€**.

**La Negrita** (centre). I went in the evening for an aperitif and a drink. It closes around 10 pm: go early and, at weekends, book.

**La Fundación Mezcalería** (centre). For after dinner: a big place with live music, no booking needed.

**The mercado municipal** (centre). The market with fruit, spices and crafts, where you can also eat the classic dishes, like cochinita pibil and panuchos.

## Markets

**Mercado Lucas de Gálvez** (centre). The municipal market, the city’s biggest, opened in 1887. At the stalls and loncherías you eat cochinita, lechón, panuchos and salbutes, in the morning and at lunch. **€**.

**Mercado de Santiago** (Calle 72 at 57, Santiago neighbourhood). Smaller and calmer. Inside is **Taquería La Lupita**, known for cochinita tacos and relleno negro. The cochinita runs out early: go for breakfast. **€**.

## Tacos and Yucatecan cooking

**Taquerías Kisín** (Calle 30, San Ramón Norte). Chef Roberto Solís’s taquería, a Michelin Bib Gourmand in 2026. Tacos with «pastor negro» and a range of house salsas. **€€**.

**La Chaya Maya** (Calle 57 at 62, next to Parque Santa Lucía). A classic of home-style Yucatecan food: sopa de lima, papadzules, relleno negro. There’s a second branch a block away, on Calle 55. Often full. **€€**.

**Ramiro Cocina** (Calle 41, Paseo de Montejo area). Chef Aleli Vicencio’s cooking, all built on corn masa: quesadillas, tacos, empanadas, with a blackboard menu. In the 2026 Michelin selection. **€**.

## Breakfast

**Wayan’e** (Calle 59, centre, and other branches). Morning tacos, including egg with chaya, a local leafy green. **€**.

**Pancho Maíz** (Calle 59, near Parque de la Mejorada). A small bakery-café devoted to native corn, Bib Gourmand in 2026; chef Xóchitl Valdés won the Michelin Young Chef award. Monday to Saturday, morning to early afternoon. **€€**.

## For a special evening

**Huniik** (centre). One Michelin star in 2026: Roberto Solís’s tasting menu on Maya cooking, for sixteen guests a night. **€€€€**. Book well ahead.

## Practical tips

- **Timing.** Around noon the city is very hot. Do the market early in the morning and dinner after 8 pm, when the courtyards are pleasant.
- **Booking.** For Yerba Santa, Casa T’HŌ, Huniik and La Negrita at weekends. Markets and taquerías don’t take bookings.
- **Cash.** Markets and stalls need pesos in small notes.
- **Tipping.** 10-15% in restaurants; check whether service is already on the bill.
- **Sunday.** In the morning Paseo de Montejo is closed to cars and Plaza Grande has a market and music.
- **Closing days.** Many restaurants close one day a week: check first.

Sights are in the [Mérida](/destinazioni/messico/merida) guide. Mérida is the base of [Complete Yucatán](/viaggi/messico-yucatan-completo) and a stop on [Mexico Beach Life](/viaggi/messico-beach-life).

## FAQ

**Where is the best cochinita in Mérida?**
At the markets, in the morning: Lucas de Gálvez and Mercado de Santiago, at La Lupita. By noon it’s often gone.

**Where to dine in a colonial casona in Mérida?**
My order: Yerba Santa, Casa T’HŌ, Micaela Mar & Leña and MUGY.

**Are there Michelin restaurants in Mérida?**
Yes, since 2026. Huniik and La Barra de Huniik have one star; Taquerías Kisín and Pancho Maíz are Bib Gourmand, meaning good food at moderate prices.

**Where to go after dinner in Mérida?**
La Negrita, which closes around 10 pm, then La Fundación Mezcalería, with live music.`,
    },
    es: {
      titolo: 'Dónde comer en Mérida: casonas coloniales, mercados y cochinita',
      titoloSeo: 'Dónde comer en Mérida: los sitios de Rick y 8 más',
      descrizione:
        'Dónde comer en Mérida: Yerba Santa, Casa T’HŌ, Micaela y MUGY en casonas coloniales, la cochinita de los mercados, Kisín y Pancho Maíz de la Michelin, La Negrita y la Mezcalería.',
      lead:
        'Mérida es la capital de la cocina yucateca. A mediodía se come en el mercado y de noche en una casona con patio colonial: para mí es obligatorio al menos una vez. Aquí van mis sitios y otros ocho verificados.',
      corpo: `La cocina de Yucatán es distinta de la del resto de México. Lleva poco chile en los platos y mucho en las salsas, sobre todo habanero. Las bases son el **achiote**, la naranja agria, el **recado** (una pasta de especias) y la cocción en el **pib**, el horno bajo tierra. En 2026 Yucatán entró por primera vez en la Guía Michelin, con tres estrellas y tres Bib Gourmand. Para orientarse: 1 € son unos 20 pesos mexicanos (MXN).

## Qué comer

- **Cochinita pibil.** Cerdo adobado con achiote y naranja agria, cocido despacio en hoja de plátano. Se come por la mañana, en tacos o en torta, y se acaba pronto.
- **Poc chuc.** Filetes de cerdo marinados en cítricos y asados, con cebolla asada.
- **Sopa de lima.** Caldo de pollo con lima yucateca y tiras de tortilla frita.
- **Relleno negro.** Pavo en una salsa negra de chiles quemados, con un relleno de huevo y carne.
- **Papadzules.** Tortillas rellenas de huevo duro, con salsa de pepita y salsa de tomate.
- **Panuchos y salbutes.** Tortillas pequeñas fritas con pollo o pavo, cebolla morada y aguacate.
- **Marquesitas.** El barquillo crujiente enrollado con queso de bola: se compran en la calle, de noche.

## Mis sitios

Una cena en una **casona con patio colonial** es obligatoria. En orden de preferencia:

1. **Yerba Santa** (Paseo de Montejo). En una de las casas más bonitas de la avenida. **€€€**.
2. **Casa T’HŌ** (Paseo de Montejo).
3. **Micaela Mar & Leña** (centro). Pescados y cocina a la leña; en 2026 también está en la selección de la Guía Michelin. **€€**.
4. **MUGY, Museo de la Gastronomía Yucateca** (calle 62, cerca del Parque de Santa Lucía). Restaurante y pequeño museo de la cocina yucateca. **€€**.

**La Negrita** (centro). Fui de noche a tomar un aperitivo y una copa. Cierra hacia las 22: conviene ir pronto y, el fin de semana, reservar.

**La Fundación Mezcalería** (centro). Para la sobremesa: un local grande, con música en vivo, donde no hace falta reservar.

**El mercado municipal** (centro). El mercado de fruta, especias y artesanías, donde también se comen los platos más clásicos, como la cochinita pibil y los panuchos.

## Mercados

**Mercado Lucas de Gálvez** (centro). Es el mercado municipal, el más grande de la ciudad, abierto en 1887. En los puestos y loncherías se come cochinita, lechón, panuchos y salbutes, por la mañana y a mediodía. **€**.

**Mercado de Santiago** (calle 72 con 57, barrio de Santiago). Más pequeño y tranquilo. Dentro está la **taquería La Lupita**, conocida por los tacos de cochinita y el relleno negro. La cochinita se acaba pronto: se va a desayunar. **€**.

## Tacos y cocina yucateca

**Taquerías Kisín** (calle 30, San Ramón Norte). La taquería del chef Roberto Solís, Bib Gourmand de la Michelin en 2026. Tacos de «pastor negro» y varias salsas de la casa. **€€**.

**La Chaya Maya** (calle 57 con 62, junto al Parque de Santa Lucía). Un clásico de la cocina yucateca casera: sopa de lima, papadzules, relleno negro. Tiene una segunda sucursal a una cuadra, en la calle 55. Suele estar lleno. **€€**.

**Ramiro Cocina** (calle 41, zona del Paseo de Montejo). La cocina de la chef Aleli Vicencio, toda en torno a la masa de maíz: quesadillas, tacos, empanadas, con menú en pizarra. En la selección Michelin 2026. **€**.

## Desayuno

**Wayan’e** (calle 59, centro, y otras sucursales). Tacos de la mañana, entre ellos el de huevo con chaya. **€**.

**Pancho Maíz** (calle 59, cerca del Parque de la Mejorada). Una pequeña panadería-café dedicada al maíz nativo, Bib Gourmand en 2026; la chef Xóchitl Valdés ganó el premio Michelin al chef joven. De lunes a sábado, de la mañana a primera hora de la tarde. **€€**.

## Para una noche especial

**Huniik** (centro). Una estrella Michelin en 2026: el menú degustación de Roberto Solís sobre la cocina maya, para dieciséis comensales por noche. **€€€€**. Se reserva con mucha antelación.

## Consejos prácticos

- **Horarios.** Hacia el mediodía en la ciudad hace mucho calor. Conviene el mercado temprano y la cena después de las 20, cuando se está bien en los patios.
- **Reservar.** Para Yerba Santa, Casa T’HŌ, Huniik y La Negrita el fin de semana. Mercados y taquerías no reservan.
- **Efectivo.** En los mercados y los puestos hacen falta pesos en billetes pequeños.
- **Propinas.** En los restaurantes el 10-15%; revisa si el servicio ya está en la cuenta.
- **Domingo.** Por la mañana el Paseo de Montejo se cierra a los coches y en la Plaza Grande hay mercadito y música.
- **Días de cierre.** Muchos restaurantes cierran un día a la semana: mejor comprobarlo antes.

Qué ver está en la guía de [Mérida](/destinazioni/messico/merida). Mérida es la base de [Yucatán completo](/viaggi/messico-yucatan-completo) y una etapa de [México Beach Life](/viaggi/messico-beach-life).

## Preguntas frecuentes

**¿Dónde se come la mejor cochinita de Mérida?**
En los mercados, por la mañana: en el Lucas de Gálvez y en el Mercado de Santiago, en La Lupita. A mediodía muchas veces ya se acabó.

**¿Dónde cenar en una casona colonial en Mérida?**
Mi orden: Yerba Santa, Casa T’HŌ, Micaela Mar & Leña y MUGY.

**¿Hay restaurantes Michelin en Mérida?**
Sí, desde 2026. Huniik y La Barra de Huniik tienen una estrella; Taquerías Kisín y Pancho Maíz son Bib Gourmand, es decir, buena cocina a precios moderados.

**¿Adónde ir después de cenar en Mérida?**
A La Negrita, que cierra hacia las 22, y luego a La Fundación Mezcalería, con música en vivo.`,
    },
  },
}
