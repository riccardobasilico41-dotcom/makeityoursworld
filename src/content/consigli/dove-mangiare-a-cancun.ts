import type { Consiglio } from './tipi'

/*
 * Fonti (verificate il 22/12/2026; non visibili in pagina).
 * Indirizzi di Rick (Navíos, La Parrilla, El Socio Naiz, Taquería Coapenitos, Parque de las Palapas, Coco Bongo):
 *   appunti di Rick in src/content/viaggi/13-messico-beach-life.md, 95-messico-yucatan-completo.md, 101-messico-island-hopping.md.
 *   Controlli di esistenza: Navíos, Blvd. Kukulcán km 19.5 sulla laguna Nichupté (opentable.com/r/navios-cancun);
 *   El Socio Naiz Taquería, Av. Nader 74, Centro (opentable.com.mx/r/el-socio-naiz-taqueria-cancun);
 *   Taquería Coapenitos, centro (wanderlog.com/place/details/779213; indirizzo non univoco tra le fonti, lasciato «in centro»).
 * Aggiunte:
 *   - La Casa de las Mayoras: Guida Michelin México 2026, selezionato, $$, Calle Guadalupe Victoria y Miguel Hidalgo,
 *     Donceles 28; lun-sab 8-17 (guide.michelin.com/us/en/quintana-roo/cancun_2067235/restaurant/la-casa-de-las-mayoras).
 *   - Kiosco Verde: Guida Michelin México 2026, selezionato, pesce, $$, Av. López Portillo, Puerto Juárez; famiglia dal 1974,
 *     pulpo zarandeado (guide.michelin.com/mx/es/quintana-roo/cancun_2067235/restaurante/kiosco-verde; elfinanciero.com.mx 24/09/2025).
 *   - Mercado 23 e Mercado 28: ruptura360.mx/lado-b/que-comer-en-el-mercado-23-de-cancun; thebettervacation.com (cocinas económicas).
 *   - Los de Pescado, Av. Tulum, tacos di pesce, di giorno (wanderlog.com/place/details/779210; oasishoteles.com/blog).
 *   - El Fish Fritanga, Blvd. Kukulcán km 12.5 sulla laguna, 11/12-22 (opentable.com/r/elfish-fritanga-cancun).
 *   - La Habichuela, Margaritas 25, centro, dal 1977 (opentable.com/r/la-habichuela-centro; afar.com).
 */
export const consiglioDoveMangiareCancun: Consiglio = {
  slug: 'dove-mangiare-a-cancun',
  aggiornato: '2026-12-22',
  immagine: '/images/viaggi/messico-beach-life/giorno-0-cancun-zona-hotelera.jpg',
  imageAlt: {
    it: 'La Zona Hotelera di Cancún vista tra le palme, con la spiaggia e il mare turchese',
    en: 'Cancún’s Hotel Zone seen through the palm trees, with the beach and the turquoise sea',
    es: 'La Zona Hotelera de Cancún entre las palmeras, con la playa y el mar turquesa',
  },
  viaggi: ['messico-island-hopping', 'messico-beach-life', 'messico-yucatan-completo'],
  destinazione: 'messico/cancun',
  testi: {
    it: {
      titolo: 'Dove mangiare a Cancún: tacos in centro, pesce sulla laguna',
      titoloSeo: 'Dove mangiare a Cancún: i posti di Rick e altri 7',
      descrizione:
        'Dove mangiare a Cancún: Navíos sulla laguna, i tacos di El Socio Naiz e Coapenitos, Parque de las Palapas, i mercati 23 e 28 e il pesce di Kiosco Verde. Con consigli pratici.',
      lead:
        'A Cancún si mangia bene, ma non ovunque allo stesso prezzo. La Zona Hotelera è cara; il centro, intorno al terminal ADO, costa molto meno ed è dove si trovano i tacos migliori. Qui i miei indirizzi e altri sette verificati.',
      corpo: `Cancún è una città nuova, nata negli anni Settanta per il turismo. La cucina è quella del Quintana Roo e dello Yucatán, con molto pesce. Le zone sono due: la **Zona Hotelera**, la lingua di terra tra il mare e la laguna Nichupté, e il **centro** (El Centro), dove vive la gente del posto. Per orientarsi: 1 € vale circa 20 pesos messicani (MXN).

## Cosa mangiare

- **Tacos al pastor.** Maiale marinato cotto sullo spiedo verticale, con un pezzo di ananas. La sera in centro.
- **Cochinita pibil.** Maiale marinato con l’achiote e l’arancia amara, cotto a lungo nella foglia di banano. Il piatto simbolo dello Yucatán, di solito a colazione o a pranzo.
- **Panuchos e salbutes.** Piccole tortillas fritte, i panuchos ripieni di fagioli, con sopra pollo o tacchino, cipolla rossa e avocado.
- **Ceviche e aguachile.** Pesce o gamberi crudi nel lime, con cipolla, coriandolo e peperoncino.
- **Pescado tikin xic.** Pesce intero marinato con l’achiote e cotto alla brace nella foglia di banano.
- **Marquesitas ed esquites.** Cialde croccanti arrotolate con il formaggio olandese e il mais in tazza con maionese, lime e peperoncino: lo street food della sera.

## I miei indirizzi

**Navíos** (Zona Hotelera, Blvd. Kukulcán km 19.5). È il mio preferito. Si cena su un molo sulla laguna, e spesso c’è un coccodrillo che ti fissa dall’acqua. Pesce e cucina messicana. **€€€**. Meglio prenotare per il tramonto.

**El Socio Naiz** (centro, Avenida Nader). Tra i tacos più buoni che ho mangiato in Messico. Il posto è bello, i prezzi sono alti per una taquería. **€€**.

**Taquería Coapenitos** (centro). I tacos sono ancora più buoni, il posto è più spartano. Magari per pranzo. **€**.

**La Parrilla** (Zona Hotelera, accanto al Coco Bongo). Il cibo è normale, ma il posto è molto messicano, con i mariachi. I mariachi non sono dello Yucatán ma del nord del Messico; ma sei in Messico. **€€**.

**Parque de las Palapas** (centro). La piazza dove ho mangiato le prime sere: marquesitas, esquites e tacos ai banchi intorno al parco, con le famiglie del quartiere. **€**.

Dopo cena, una sera al **Coco Bongo**, lo spettacolo-discoteca della Zona Hotelera: va fatto almeno una volta.

## Mercati e cocinas económicas

**Mercado 23** (centro). Il mercato del quartiere, aperto dal 1979, con i banchi di frutta e le **cocinas económicas**: il pranzo del giorno con zuppa, piatto principale e acqua di frutta. È il posto meno turistico della lista. **€**. Si va a pranzo: verso sera molti banchi sono chiusi.

**Mercado 28** (centro). Più grande e più turistico, con artigianato e banchi di cucina. **€-€€**.

## Tacos e pesce

**Los de Pescado** (Avenida Tulum, centro). Tacos di pesce e di gamberi fritti al momento, tostadas e ceviche. Aperto di giorno. **€**.

**Kiosco Verde** (Puerto Juárez, a nord del centro). Un chiosco nato nel 1974 e oggi segnalato dalla Guida Michelin: pesce del mercato, il polpo alla brace (pulpo zarandeado), la lavagna con il pescato del giorno. Comodo prima o dopo il traghetto per Isla Mujeres. **€€**.

**El Fish Fritanga** (Zona Hotelera, Blvd. Kukulcán km 12.5). Pesce e frutti di mare sotto una palapa sulla laguna, con il tramonto. Un’alternativa a Navíos. **€€**.

## Per una sera speciale

**La Habichuela** (Margaritas 25, centro). Uno dei ristoranti più vecchi della città, aperto nel 1977, con cucina caraibica e richiami alla tradizione maya. **€€€**.

## Colazione e pranzo leggero

**La Casa de las Mayoras** (centro). Cucina messicana di casa, con piatti vegetariani, segnalata dalla Guida Michelin 2026. Aperta dal mattino al tardo pomeriggio, dal lunedì al sabato. **€€**.

## Consigli pratici

- **Centro o Zona Hotelera.** La stessa cena in Zona Hotelera costa spesso il doppio. Dalla Zona Hotelera al centro c’è il bus R1, che corre tutto il giorno lungo il Blvd. Kukulcán.
- **Contanti.** Mercati, taquerías e banchi vogliono pesos in banconote piccole. Le carte vanno bene nei ristoranti.
- **Mance.** Nei ristoranti si lascia il 10-15%. Controlla il conto: nei locali turistici a volte il servizio è già incluso.
- **Prenotare.** Per Navíos e La Habichuela, soprattutto per il tramonto e in alta stagione. Taquerías e mercati non prenotano.
- **Acqua.** Solo in bottiglia; nei ristoranti il ghiaccio è di acqua purificata.

Le cose da fare in città sono nella guida a [Cancún](/destinazioni/messico/cancun). Cancún è il punto di partenza dei viaggi [Messico island hopping](/viaggi/messico-island-hopping), [Messico Beach Life](/viaggi/messico-beach-life) e [Yucatán completo](/viaggi/messico-yucatan-completo).

## Domande frequenti

**Dove si mangiano i tacos migliori di Cancún?**
In centro. Per me da El Socio Naiz e alla Taquería Coapenitos, che è più spartana. La sera, i banchi di Parque de las Palapas.

**È cara Cancún per mangiare?**
In Zona Hotelera sì. In centro un pranzo in una cocina económica o qualche taco costa poco, e i prezzi sono quelli della gente del posto.

**Dove si mangia pesce a Cancún?**
Sulla laguna, da Navíos o da El Fish Fritanga, con il tramonto. Per un pesce semplice e buono, Kiosco Verde a Puerto Juárez.

**Dove mangiare a Cancún con i mariachi?**
Alla Parrilla, accanto al Coco Bongo. Il cibo è normale, ma l’atmosfera è quella.`,
    },
    en: {
      titolo: 'Where to eat in Cancún: downtown tacos, seafood on the lagoon',
      titoloSeo: 'Where to eat in Cancún: Rick’s picks and 7 more',
      descrizione:
        'Where to eat in Cancún: Navíos on the lagoon, tacos at El Socio Naiz and Coapenitos, Parque de las Palapas, Mercado 23 and 28, and seafood at Kiosco Verde. With practical tips.',
      lead:
        'You can eat well in Cancún, but prices vary a lot. The Hotel Zone is expensive; downtown, around the ADO bus terminal, costs much less and has the best tacos. Here are my places and seven more, all verified.',
      corpo: `Cancún is a young city, built in the 1970s for tourism. The food is that of Quintana Roo and Yucatán, with plenty of seafood. There are two areas: the **Hotel Zone** (Zona Hotelera), the strip of land between the sea and the Nichupté lagoon, and **downtown** (El Centro), where locals live. For reference: €1 is about 20 Mexican pesos (MXN).

## What to eat

- **Tacos al pastor.** Marinated pork cooked on a vertical spit, with a piece of pineapple. An evening dish downtown.
- **Cochinita pibil.** Pork marinated in achiote and sour orange, slow-cooked in banana leaf. Yucatán’s signature dish, usually eaten at breakfast or lunch.
- **Panuchos and salbutes.** Small fried tortillas, the panuchos stuffed with beans, topped with chicken or turkey, red onion and avocado.
- **Ceviche and aguachile.** Raw fish or shrimp cured in lime, with onion, coriander and chilli.
- **Pescado tikin xic.** Whole fish marinated in achiote and grilled in banana leaf.
- **Marquesitas and esquites.** Crisp rolled wafers filled with Edam cheese, and corn in a cup with mayonnaise, lime and chilli: the evening street food.

## My places

**Navíos** (Hotel Zone, Blvd. Kukulcán km 19.5). My favourite. You dine on a pier over the lagoon, and there’s often a crocodile staring at you from the water. Seafood and Mexican food. **€€€**. Book for sunset.

**El Socio Naiz** (downtown, Avenida Nader). Some of the best tacos I ate in Mexico. A nice place, with high prices for a taquería. **€€**.

**Taquería Coapenitos** (downtown). The tacos are even better, the place more basic. Good for lunch. **€**.

**La Parrilla** (Hotel Zone, next to Coco Bongo). The food is ordinary, but the place is very Mexican, with mariachis. Mariachis aren’t from Yucatán but from northern Mexico; still, you’re in Mexico. **€€**.

**Parque de las Palapas** (downtown). The square where I ate my first evenings: marquesitas, esquites and tacos from the stalls around the park, among local families. **€**.

After dinner, one night at **Coco Bongo**, the show-and-club in the Hotel Zone: worth doing at least once.

## Markets and cocinas económicas

**Mercado 23** (downtown). The neighbourhood market, open since 1979, with fruit stalls and **cocinas económicas**: the set lunch of soup, main course and fruit water. The least touristy place on this list. **€**. Go at lunchtime: by evening many stalls are closed.

**Mercado 28** (downtown). Bigger and more touristy, with crafts and food stalls. **€-€€**.

## Tacos and seafood

**Los de Pescado** (Avenida Tulum, downtown). Fish and shrimp tacos fried to order, tostadas and ceviche. Open during the day. **€**.

**Kiosco Verde** (Puerto Juárez, north of downtown). A stand opened in 1974 and now listed in the Michelin Guide: fish from the market, grilled octopus (pulpo zarandeado), a blackboard with the catch of the day. Handy before or after the ferry to Isla Mujeres. **€€**.

**El Fish Fritanga** (Hotel Zone, Blvd. Kukulcán km 12.5). Fish and seafood under a palapa on the lagoon, at sunset. An alternative to Navíos. **€€**.

## For a special evening

**La Habichuela** (Margaritas 25, downtown). One of the city’s oldest restaurants, opened in 1977, with Caribbean food and nods to Maya tradition. **€€€**.

## Breakfast and a light lunch

**La Casa de las Mayoras** (downtown). Home-style Mexican cooking, with vegetarian dishes, listed in the 2026 Michelin Guide. Open from morning to late afternoon, Monday to Saturday. **€€**.

## Practical tips

- **Downtown or Hotel Zone.** The same dinner in the Hotel Zone often costs twice as much. The R1 bus runs all day along Blvd. Kukulcán between the Hotel Zone and downtown.
- **Cash.** Markets, taquerías and stalls want pesos in small notes. Cards are fine in restaurants.
- **Tipping.** Leave 10-15% in restaurants. Check the bill: in touristy places service is sometimes already included.
- **Booking.** For Navíos and La Habichuela, especially at sunset and in high season. Taquerías and markets don’t take bookings.
- **Water.** Bottled only; in restaurants the ice is made with purified water.

Things to do in town are in the [Cancún](/destinazioni/messico/cancun) guide. Cancún is the starting point of the [Mexico island hopping](/viaggi/messico-island-hopping), [Mexico Beach Life](/viaggi/messico-beach-life) and [Complete Yucatán](/viaggi/messico-yucatan-completo) trips.

## FAQ

**Where are the best tacos in Cancún?**
Downtown. For me, El Socio Naiz and Taquería Coapenitos, which is more basic. In the evening, the stalls at Parque de las Palapas.

**Is Cancún expensive for food?**
In the Hotel Zone, yes. Downtown, a lunch at a cocina económica or a few tacos costs little, at local prices.

**Where to eat seafood in Cancún?**
On the lagoon, at Navíos or El Fish Fritanga, at sunset. For simple, good fish, Kiosco Verde in Puerto Juárez.

**Where to eat in Cancún with mariachis?**
At La Parrilla, next to Coco Bongo. The food is ordinary, but that’s the atmosphere.`,
    },
    es: {
      titolo: 'Dónde comer en Cancún: tacos en el centro, mariscos en la laguna',
      titoloSeo: 'Dónde comer en Cancún: los sitios de Rick y 7 más',
      descrizione:
        'Dónde comer en Cancún: Navíos en la laguna, los tacos de El Socio Naiz y Coapenitos, el Parque de las Palapas, los mercados 23 y 28 y los mariscos de Kiosco Verde. Con consejos prácticos.',
      lead:
        'En Cancún se come bien, pero no en todas partes al mismo precio. La Zona Hotelera es cara; el centro, alrededor de la terminal ADO, cuesta mucho menos y tiene los mejores tacos. Aquí van mis sitios y otros siete verificados.',
      corpo: `Cancún es una ciudad joven, nacida en los años setenta para el turismo. La cocina es la de Quintana Roo y Yucatán, con mucho pescado. Hay dos zonas: la **Zona Hotelera**, la franja de tierra entre el mar y la laguna Nichupté, y el **centro**, donde vive la gente del lugar. Para orientarse: 1 € son unos 20 pesos mexicanos (MXN).

## Qué comer

- **Tacos al pastor.** Cerdo adobado cocinado en el trompo, con un trozo de piña. De noche, en el centro.
- **Cochinita pibil.** Cerdo adobado con achiote y naranja agria, cocido despacio en hoja de plátano. El plato emblema de Yucatán, normalmente en el desayuno o la comida.
- **Panuchos y salbutes.** Tortillas pequeñas fritas, los panuchos rellenos de frijol, con pollo o pavo, cebolla morada y aguacate.
- **Ceviche y aguachile.** Pescado o camarón crudo en limón, con cebolla, cilantro y chile.
- **Pescado tikin xic.** Pescado entero adobado con achiote y asado en hoja de plátano.
- **Marquesitas y esquites.** Barquillos crujientes enrollados con queso de bola y elote en vaso con mayonesa, limón y chile: la comida callejera de la noche.

## Mis sitios

**Navíos** (Zona Hotelera, Blvd. Kukulcán km 19.5). Mi favorito. Se cena en un muelle sobre la laguna, y a menudo hay un cocodrilo que te mira desde el agua. Pescados y cocina mexicana. **€€€**. Mejor reservar para el atardecer.

**El Socio Naiz** (centro, avenida Nader). De los tacos más ricos que comí en México. El sitio es bonito y los precios altos para una taquería. **€€**.

**Taquería Coapenitos** (centro). Los tacos son todavía más ricos y el sitio más sencillo. Quizá para comer. **€**.

**La Parrilla** (Zona Hotelera, junto al Coco Bongo). La comida es normal, pero el sitio es muy mexicano, con mariachis. Los mariachis no son de Yucatán sino del norte de México; pero estás en México. **€€**.

**Parque de las Palapas** (centro). La plaza donde cené las primeras noches: marquesitas, esquites y tacos en los puestos alrededor del parque, entre las familias del barrio. **€**.

Después de cenar, una noche en el **Coco Bongo**, el espectáculo-discoteca de la Zona Hotelera: hay que ir al menos una vez.

## Mercados y cocinas económicas

**Mercado 23** (centro). El mercado del barrio, abierto desde 1979, con puestos de fruta y **cocinas económicas**: la comida corrida con sopa, plato fuerte y agua fresca. El sitio menos turístico de la lista. **€**. Se va a mediodía: por la tarde muchos puestos ya han cerrado.

**Mercado 28** (centro). Más grande y más turístico, con artesanías y fonditas. **€-€€**.

## Tacos y mariscos

**Los de Pescado** (avenida Tulum, centro). Tacos de pescado y de camarón fritos al momento, tostadas y ceviche. Abre de día. **€**.

**Kiosco Verde** (Puerto Juárez, al norte del centro). Un puesto nacido en 1974 y hoy recomendado por la Guía Michelin: pescado del mercado, pulpo zarandeado y la pizarra con la pesca del día. Cómodo antes o después del ferry a Isla Mujeres. **€€**.

**El Fish Fritanga** (Zona Hotelera, Blvd. Kukulcán km 12.5). Pescados y mariscos bajo una palapa en la laguna, con el atardecer. Una alternativa a Navíos. **€€**.

## Para una noche especial

**La Habichuela** (Margaritas 25, centro). Uno de los restaurantes más antiguos de la ciudad, abierto en 1977, con cocina caribeña y guiños a la tradición maya. **€€€**.

## Desayuno y comida ligera

**La Casa de las Mayoras** (centro). Cocina mexicana casera, con platos vegetarianos, seleccionada por la Guía Michelin 2026. Abre de la mañana a media tarde, de lunes a sábado. **€€**.

## Consejos prácticos

- **Centro o Zona Hotelera.** La misma cena en la Zona Hotelera cuesta a menudo el doble. El autobús R1 recorre todo el día el Blvd. Kukulcán entre la Zona Hotelera y el centro.
- **Efectivo.** Mercados, taquerías y puestos quieren pesos en billetes pequeños. En los restaurantes se puede pagar con tarjeta.
- **Propinas.** En los restaurantes se deja el 10-15%. Revisa la cuenta: en los sitios turísticos a veces el servicio ya está incluido.
- **Reservar.** Para Navíos y La Habichuela, sobre todo al atardecer y en temporada alta. Taquerías y mercados no reservan.
- **Agua.** Solo embotellada; en los restaurantes el hielo es de agua purificada.

Qué hacer en la ciudad está en la guía de [Cancún](/destinazioni/messico/cancun). Cancún es el punto de partida de los viajes [México island hopping](/viaggi/messico-island-hopping), [México Beach Life](/viaggi/messico-beach-life) y [Yucatán completo](/viaggi/messico-yucatan-completo).

## Preguntas frecuentes

**¿Dónde están los mejores tacos de Cancún?**
En el centro. Para mí, El Socio Naiz y la Taquería Coapenitos, que es más sencilla. De noche, los puestos del Parque de las Palapas.

**¿Es caro comer en Cancún?**
En la Zona Hotelera, sí. En el centro, una comida corrida o unos tacos cuestan poco, a precios locales.

**¿Dónde comer mariscos en Cancún?**
En la laguna, en Navíos o El Fish Fritanga, con el atardecer. Para un pescado sencillo y rico, Kiosco Verde en Puerto Juárez.

**¿Dónde comer en Cancún con mariachis?**
En La Parrilla, junto al Coco Bongo. La comida es normal, pero el ambiente es ese.`,
    },
  },
}
