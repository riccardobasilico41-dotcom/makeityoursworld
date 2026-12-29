import type { Consiglio } from './tipi'

/*
 * NOTA DI REDAZIONE (22/12/2026): Rick ha detto che manderà a parte i suoi appunti sui ristoranti di Tulum.
 * Finché non arrivano, l'articolo è impersonale: in prima persona solo quello che Rick ha già detto
 * (beach club spesso cari e così così; El Paraíso Hotel Tulum a Playa Paraíso; Straw Hat la sera; Caleta Tankah),
 * dagli appunti in src/content/viaggi/13-messico-beach-life.md e 101-messico-island-hopping.md.
 * Quando arriva la lista di Rick: aggiungere la sezione «I miei indirizzi», aggiornare lead, titoloSeo e date-contenuti.json.
 *
 * Fonti delle aggiunte (verificate il 22/12/2026; non visibili in pagina):
 *   - Taquería Honorio, Av. Satélite Sur, Tulum Centro; dalle 6.30 fino a esaurimento, cochinita e lechón
 *     (wanderlog.com/place/details/2134485/taqueria-honorio; airial.travel).
 *   - Antojitos La Chiapaneca, centro, tacos al pastor, la sera, contanti (lonelyplanet.com poi 1526794; theculturetrip.com).
 *   - El Camello Jr., Av. Tulum angolo Luna Sur, pesce, ceviche (fodors.com review 177655; wanderlog.com/place/details/392557).
 *   - Cetli: Guida Michelin México, Bib Gourmand, cucina messicana, $$, Carr. Tulum-Cobá km 2.5
 *     (guide.michelin.com/mx/es/quintana-roo/tulum_2069429/restaurantes; .../restaurant/cetli).
 *   - Hartwood: Guida Michelin México, selezionato, $$$$, cucina tutta a legna, aperto nel 2010 da Eric Werner e Mya Henry,
 *     carretera Tulum-Boca Paila km 7.6, prenotazione diretta (guide.michelin.com/en/quintana-roo/tulum_2069429/restaurant/hartwood).
 *   - Straw Hat Hostel & Rooftop Bar, Av. Tulum, centro (therooftopguide.com).
 */
export const consiglioDoveMangiareTulum: Consiglio = {
  slug: 'dove-mangiare-a-tulum',
  aggiornato: '2026-12-22',
  immagine: '/images/viaggi/messico-beach-life/giorno-8-tulum-rovine.jpg',
  imageAlt: {
    it: 'Le rovine Maya di Tulum su una scogliera a picco sulla spiaggia bianca e il mare turchese',
    en: 'The Maya ruins of Tulum on a cliff above the white beach and the turquoise sea',
    es: 'Las ruinas mayas de Tulum sobre un acantilado frente a la playa blanca y el mar turquesa',
  },
  viaggi: ['messico-island-hopping', 'messico-beach-life'],
  destinazione: 'messico/tulum',
  testi: {
    it: {
      titolo: 'Dove mangiare a Tulum: tacos in paese, beach club da scegliere bene',
      titoloSeo: 'Dove mangiare a Tulum: tacos, pesce e beach club',
      descrizione:
        'Dove mangiare a Tulum: i tacos di Honorio e La Chiapaneca in paese, il pesce di El Camello Jr., Cetli e Hartwood della Guida Michelin, e come scegliere i beach club.',
      lead:
        'A Tulum si spende tanto con poco sforzo, soprattutto sulla spiaggia. In paese invece si mangia bene e a prezzi normali. Qui sei indirizzi verificati, dalla taquería della colazione alla cena da prenotare.',
      corpo: `Tulum ha due anime. Il **paese** (Tulum Centro), lungo l’Avenida Tulum, con le taquerías e i locali della gente del posto. E la **zona hotelera**, la strada lungo la spiaggia verso Boca Paila, con i beach club e i ristoranti cari. Per orientarsi: 1 € vale circa 20 pesos messicani (MXN).

## Cosa mangiare

- **Tacos di cochinita e lechón.** La mattina, nelle taquerías del paese.
- **Tacos al pastor.** La sera, ai banchi e nelle taquerías dell’Avenida Tulum.
- **Ceviche e tostadas.** Pesce e gamberi crudi nel lime, sulla tortilla croccante.
- **Pescado tikin xic.** Pesce marinato con l’achiote e cotto alla brace nella foglia di banano.

## I beach club

Molti beach club sono cari e così così: conviene scegliere bene dove sedersi e dove mangiare. I lettini sono a pagamento o con una consumazione minima, da chiedere prima di sedersi. A **Playa Paraíso** mi sono fermato da **El Paraíso Hotel Tulum**, il secondo beach club sulla destra entrando in spiaggia, con i lettini a pagamento.

A nord del paese c’è **Caleta Tankah**, una giornata al mare con un cenote dentro la caleta: l’ingresso era di 300 pesos, solo contanti e senza rimborso in nessun caso.

## Tacos in paese

**Taquería Honorio** (Avenida Satélite Sur, centro). La taquería della mattina: tacos di cochinita e di lechón al forno. Apre presto, verso le 6.30, e chiude quando finisce la carne. C’è la fila, ma va veloce. **€**.

**Antojitos La Chiapaneca** (centro). Tacos al pastor tagliati dallo spiedo, e anche panuchos e salbutes. Apre la sera, contanti. **€**.

## Pesce

**El Camello Jr.** (Avenida Tulum angolo Luna Sur). Pesce e frutti di mare a prezzi da paese: ceviche, cocktail di gamberi, tostadas, zuppe. Le porzioni sono grandi. Meglio a pranzo. **€-€€**.

## Per una sera speciale

**Cetli** (strada Tulum-Cobá, km 2.5, fuori dal paese). Cucina messicana tradizionale, Bib Gourmand della Guida Michelin. **€€**.

**Hartwood** (zona hotelera, strada Tulum-Boca Paila, km 7.6). Aperto nel 2010, cucina tutta sul fuoco a legna, nella selezione Michelin. **€€€€**. Si prenota direttamente con il ristorante, in alta stagione con molto anticipo.

## La sera

Allo **Straw Hat**, il rooftop di un ostello sull’Avenida Tulum, ho passato una serata top, con giochi «hot» che hanno movimentato la serata.

## Consigli pratici

- **Paese o spiaggia.** Per mangiare bene spendendo il giusto, il paese. In spiaggia si paga soprattutto il posto.
- **Contanti.** Taquerías, banchi e molti ingressi (Caleta Tankah, i cenote) vogliono pesos in contanti.
- **Mance.** Nei ristoranti il 10-15%; controlla se il servizio è già nel conto.
- **Muoversi.** Tra paese e spiaggia si va in bici o in taxi, con il prezzo fissato prima di salire.

Le cose da vedere sono nella guida a [Tulum](/destinazioni/messico/tulum). Tulum è una tappa dei viaggi [Messico island hopping](/viaggi/messico-island-hopping) e [Messico Beach Life](/viaggi/messico-beach-life).

## Domande frequenti

**Dove si mangia bene e a poco a Tulum?**
In paese: Taquería Honorio la mattina, Antojitos La Chiapaneca la sera, El Camello Jr. per il pesce.

**I beach club di Tulum valgono quello che costano?**
Molti no. Conviene sceglierli bene e chiedere prima il costo dei lettini o la consumazione minima.

**Bisogna prenotare a Tulum?**
Per Hartwood sì, con anticipo. Per le taquerías no.`,
    },
    en: {
      titolo: 'Where to eat in Tulum: tacos in town, beach clubs to choose with care',
      titoloSeo: 'Where to eat in Tulum: tacos, seafood and beach clubs',
      descrizione:
        'Where to eat in Tulum: tacos at Honorio and La Chiapaneca in town, seafood at El Camello Jr., Michelin-listed Cetli and Hartwood, and how to choose a beach club.',
      lead:
        'In Tulum it’s easy to spend a lot, especially on the beach. In town, though, you eat well at normal prices. Here are six verified places, from the breakfast taquería to the dinner you need to book.',
      corpo: `Tulum has two sides. The **town** (Tulum Centro), along Avenida Tulum, with taquerías and places where locals eat. And the **hotel zone**, the beach road towards Boca Paila, with beach clubs and pricey restaurants. For reference: €1 is about 20 Mexican pesos (MXN).

## What to eat

- **Cochinita and lechón tacos.** In the morning, at the town’s taquerías.
- **Tacos al pastor.** In the evening, at stalls and taquerías along Avenida Tulum.
- **Ceviche and tostadas.** Raw fish and shrimp cured in lime, on a crisp tortilla.
- **Pescado tikin xic.** Fish marinated in achiote and grilled in banana leaf.

## Beach clubs

Many beach clubs are expensive and so-so: choose carefully where to sit and where to eat. Loungers are paid for or come with a minimum spend, so ask before you sit down. At **Playa Paraíso** I stopped at **El Paraíso Hotel Tulum**, the second beach club on the right as you walk onto the beach, with paid loungers.

North of town is **Caleta Tankah**, a beach day with a cenote inside the cove: entry was 300 pesos, cash only and no refund under any circumstances.

## Tacos in town

**Taquería Honorio** (Avenida Satélite Sur, centre). The morning taquería: cochinita tacos and oven-roasted lechón. It opens early, around 6.30 am, and closes when the meat runs out. There’s a queue, but it moves fast. **€**.

**Antojitos La Chiapaneca** (centre). Tacos al pastor sliced from the spit, plus panuchos and salbutes. Opens in the evening, cash only. **€**.

## Seafood

**El Camello Jr.** (Avenida Tulum at Luna Sur). Fish and seafood at town prices: ceviche, shrimp cocktails, tostadas, soups. Portions are big. Best at lunch. **€-€€**.

## For a special evening

**Cetli** (Tulum-Cobá road, km 2.5, outside town). Traditional Mexican cooking, a Michelin Guide Bib Gourmand. **€€**.

**Hartwood** (hotel zone, Tulum-Boca Paila road, km 7.6). Opened in 2010, cooking entirely over a wood fire, in the Michelin selection. **€€€€**. Book directly with the restaurant, well ahead in high season.

## Evenings

At **Straw Hat**, a hostel rooftop on Avenida Tulum, I had a top night, with «hot» games that livened things up.

## Practical tips

- **Town or beach.** To eat well for a fair price, stay in town. On the beach you mostly pay for the setting.
- **Cash.** Taquerías, stalls and many entrances (Caleta Tankah, the cenotes) want pesos in cash.
- **Tipping.** 10-15% in restaurants; check whether service is already on the bill.
- **Getting around.** Between town and beach, go by bike or taxi, agreeing the fare before you get in.

Sights are in the [Tulum](/destinazioni/messico/tulum) guide. Tulum is a stop on the [Mexico island hopping](/viaggi/messico-island-hopping) and [Mexico Beach Life](/viaggi/messico-beach-life) trips.

## FAQ

**Where to eat well and cheaply in Tulum?**
In town: Taquería Honorio in the morning, Antojitos La Chiapaneca in the evening, El Camello Jr. for seafood.

**Are Tulum’s beach clubs worth the money?**
Many aren’t. Choose carefully and ask about lounger fees or the minimum spend first.

**Do you need to book in Tulum?**
For Hartwood, yes, well ahead. For the taquerías, no.`,
    },
    es: {
      titolo: 'Dónde comer en Tulum: tacos en el pueblo, beach clubs a elegir bien',
      titoloSeo: 'Dónde comer en Tulum: tacos, mariscos y beach clubs',
      descrizione:
        'Dónde comer en Tulum: los tacos de Honorio y La Chiapaneca en el pueblo, los mariscos de El Camello Jr., Cetli y Hartwood de la Guía Michelin, y cómo elegir un beach club.',
      lead:
        'En Tulum es fácil gastar mucho, sobre todo en la playa. En el pueblo, en cambio, se come bien a precios normales. Aquí van seis sitios verificados, de la taquería del desayuno a la cena que hay que reservar.',
      corpo: `Tulum tiene dos caras. El **pueblo** (Tulum Centro), a lo largo de la avenida Tulum, con taquerías y sitios donde come la gente del lugar. Y la **zona hotelera**, la carretera de la playa hacia Boca Paila, con beach clubs y restaurantes caros. Para orientarse: 1 € son unos 20 pesos mexicanos (MXN).

## Qué comer

- **Tacos de cochinita y lechón.** Por la mañana, en las taquerías del pueblo.
- **Tacos al pastor.** De noche, en los puestos y taquerías de la avenida Tulum.
- **Ceviche y tostadas.** Pescado y camarón crudos en limón, sobre la tortilla crujiente.
- **Pescado tikin xic.** Pescado adobado con achiote y asado en hoja de plátano.

## Los beach clubs

Muchos beach clubs son caros y regulares: conviene elegir bien dónde sentarse y dónde comer. Los camastros se pagan o van con consumo mínimo, que hay que preguntar antes de sentarse. En **Playa Paraíso** me quedé en **El Paraíso Hotel Tulum**, el segundo beach club a la derecha al entrar a la playa, con camastros de pago.

Al norte del pueblo está **Caleta Tankah**, un día de playa con un cenote dentro de la caleta: la entrada era de 300 pesos, solo en efectivo y sin reembolso en ningún caso.

## Tacos en el pueblo

**Taquería Honorio** (avenida Satélite Sur, centro). La taquería de la mañana: tacos de cochinita y de lechón al horno. Abre temprano, hacia las 6.30, y cierra cuando se acaba la carne. Hay fila, pero avanza rápido. **€**.

**Antojitos La Chiapaneca** (centro). Tacos al pastor cortados del trompo, y también panuchos y salbutes. Abre por la noche, solo efectivo. **€**.

## Mariscos

**El Camello Jr.** (avenida Tulum esquina Luna Sur). Pescados y mariscos a precios de pueblo: ceviche, cócteles de camarón, tostadas, caldos. Las porciones son grandes. Mejor a mediodía. **€-€€**.

## Para una noche especial

**Cetli** (carretera Tulum-Cobá, km 2.5, fuera del pueblo). Cocina mexicana tradicional, Bib Gourmand de la Guía Michelin. **€€**.

**Hartwood** (zona hotelera, carretera Tulum-Boca Paila, km 7.6). Abierto en 2010, cocina toda a la leña, en la selección Michelin. **€€€€**. Se reserva directamente con el restaurante, en temporada alta con mucha antelación.

## La noche

En el **Straw Hat**, la azotea de un hostal en la avenida Tulum, pasé una noche top, con juegos «hot» que animaron la noche.

## Consejos prácticos

- **Pueblo o playa.** Para comer bien pagando lo justo, el pueblo. En la playa se paga sobre todo el sitio.
- **Efectivo.** Taquerías, puestos y muchas entradas (Caleta Tankah, los cenotes) piden pesos en efectivo.
- **Propinas.** En los restaurantes el 10-15%; revisa si el servicio ya va en la cuenta.
- **Moverse.** Entre el pueblo y la playa se va en bici o en taxi, con el precio acordado antes de subir.

Qué ver está en la guía de [Tulum](/destinazioni/messico/tulum). Tulum es una etapa de los viajes [México island hopping](/viaggi/messico-island-hopping) y [México Beach Life](/viaggi/messico-beach-life).

## Preguntas frecuentes

**¿Dónde comer bien y barato en Tulum?**
En el pueblo: Taquería Honorio por la mañana, Antojitos La Chiapaneca por la noche, El Camello Jr. para los mariscos.

**¿Valen la pena los beach clubs de Tulum?**
Muchos no. Conviene elegir bien y preguntar antes el precio de los camastros o el consumo mínimo.

**¿Hay que reservar en Tulum?**
Para Hartwood sí, con antelación. Para las taquerías, no.`,
    },
  },
}
