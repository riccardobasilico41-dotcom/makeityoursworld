import type { Consiglio } from './tipi'

/*
 * Fonti (verificate il 22/12/2026; non visibili in pagina).
 * Indirizzi di Rick (Conato 1910, Ix Cat Ik, distilleria Mayapán): appunti in src/content/viaggi/13-messico-beach-life.md,
 *   95-messico-yucatan-completo.md, 101-messico-island-hopping.md.
 *   Controlli: Ix Cat Ik Tradicional Cocina Maya, Calle 39 tra 20 e 22, Colonia Militar, circa 15 minuti a piedi dalla piazza,
 *   cucina a legna in giardino, prenotazione consigliata (casago.com/cancun/restaurants/ix-cat-ik-tradicional-cocina-maya;
 *   lonelyplanet.com poi 1630494); Conato 1910, quartiere di San Juan (trip.com, mapstr.com).
 * Aggiunte:
 *   - Mercado Municipal (Donato Bates), Calle 32: longaniza e antojitos (posta.com.mx/yucatan/donde-probar-la-mejor-longaniza-de-yucatan;
 *     theculturetrip.com/.../the-best-restaurants-in-valladolid-mexico).
 *   - Hostería del Marqués, ristorante dell'hotel El Mesón del Marqués, Calle 39 sulla piazza principale, casona del XVII secolo,
 *     cortile; Distintivo Tesoros de México 2025 (escapadas.mexicodesconocido.com.mx/restaurantes/hosteria-del-marques-la-sazon-de-valladolid;
 *     foodandpleasure.com/meson-marques-valladolid; newsinamerica.com 2025).
 *   - Yerbabuena del Sisal, Calle 54A, barrio di Sisal, cucina sana con molte opzioni vegetariane, colazione e pranzo; orari non
 *     concordi tra le fonti (zonaturistica.com; escapadas.mexicodesconocido.com.mx/restaurantes/yerbabuena-del-sisal).
 *   - Valladolid premiata al Tianguis Turístico 2026 come miglior Pueblo Mágico per l'esperienza gastronomica; lomitos, longaniza
 *     ed escabeche oriental (rivieramayanews.mx/valladolid-wins-national-award-culinary-experience-2026-tianguis-turistico;
 *     posta.com.mx).
 */
export const consiglioDoveMangiareValladolid: Consiglio = {
  slug: 'dove-mangiare-a-valladolid',
  aggiornato: '2026-12-22',
  immagine: '/images/viaggi/messico-beach-life/giorno-2-valladolid-cattedrale.jpg',
  imageAlt: {
    it: 'La Chiesa di San Gervasio sulla piazza principale di Valladolid, nello Yucatán',
    en: 'The Church of San Gervasio on the main square of Valladolid, in Yucatán',
    es: 'La iglesia de San Gervasio en la plaza principal de Valladolid, en Yucatán',
  },
  viaggi: ['messico-yucatan-completo', 'messico-island-hopping', 'messico-beach-life'],
  destinazione: 'messico/valladolid',
  testi: {
    it: {
      titolo: 'Dove mangiare a Valladolid: longaniza, lomitos e cucina maya',
      titoloSeo: 'Dove mangiare a Valladolid (Yucatán): 5 indirizzi',
      descrizione:
        'Dove mangiare a Valladolid, nello Yucatán: Conato 1910, Ix Cat Ik e la cucina maya, il mercato municipale per la longaniza, la Hostería del Marqués sulla piazza e la distilleria Mayapán.',
      lead:
        'A Valladolid si mangia yucateco, come a Mérida, ma con tre piatti tutti suoi: la longaniza affumicata, i lomitos e l’escabeche oriental. È una cittadina piccola e la sera si gira a piedi. Ecco i miei due indirizzi e altri tre verificati.',
      corpo: `Valladolid sta a metà strada tra Cancún e Mérida, vicino a Chichén Itzá e a molti cenote. Si cena di solito nel centro storico, intorno alla piazza principale e lungo la Calzada de los Frailes, la strada che porta al convento di San Bernardino, nel quartiere di Sisal. Nel 2026 Valladolid ha vinto il premio del Tianguis Turístico come miglior Pueblo Mágico per l’esperienza gastronomica. Per orientarsi: 1 € vale circa 20 pesos messicani (MXN).

## Cosa mangiare

- **Longaniza de Valladolid.** Salsiccia di maiale affumicata, con l’achiote. Si mangia alla brace, in tacos o tagliata e saltata con le uova.
- **Lomitos de Valladolid.** Maiale in salsa di pomodoro, con uovo sodo, fagioli, riso e tortillas.
- **Escabeche oriental.** Pollo o tacchino in un brodo con aceto, cipolla e spezie, nato in questa parte dello Yucatán.
- **I classici yucatechi.** Cochinita pibil, panuchos, salbutes e sopa de lima, come a Mérida.

## I miei indirizzi

**Conato 1910** (centro). Nonostante il nome, si mangia bene.

**Ix Cat Ik** (Colonia Militar, circa un quarto d’ora a piedi dalla piazza). Cucina maya tipica, ma turistica: a me dopo un po’ aveva stufato. Si cucina sul fuoco a legna, in giardino. Meglio prenotare.

**La distilleria Mayapán** (vicino a Valladolid). Non è un ristorante, ma è carina da visitare. Fa un distillato d’agave che non può chiamarsi mezcal né tequila, perché non si trova nella zona d’origine. Le visite guidate durano circa mezz’ora, con la degustazione. Io la valuterei al posto di Izamal.

## Mercato e cucina di tutti i giorni

**Mercado Municipal** (Calle 32, a pochi minuti dal centro). Il mercato della città, con frutta, salse piccanti e i banchi dove si mangiano la longaniza e gli antojitos fatti al momento. Si va la mattina. **€**.

## Sulla piazza

**Hostería del Marqués** (Calle 39, sulla piazza principale). Il ristorante dell’hotel El Mesón del Marqués, in una casona del Seicento: si mangia nel cortile, con la cucina yucateca e qualche piatto internazionale. Comodo e senza sorprese. **€€**.

## Colazione e pranzo leggero

**Yerbabuena del Sisal** (Calle 54A, quartiere di Sisal, vicino al convento). Cucina fresca e sana, con molti piatti vegetariani e anche i panuchos di cochinita. Aperto di giorno; gli orari cambiano, meglio controllare. **€-€€**.

## Consigli pratici

- **L’ora.** Entrando nello Yucatán da Cancún l’orologio va indietro di un’ora: tienine conto per le prenotazioni.
- **La sera.** Valladolid è tranquilla: dopo cena si fa due passi intorno alla piazza principale.
- **Contanti.** Al mercato e nei locali piccoli si paga in pesos.
- **Mance.** Nei ristoranti il 10-15%.
- **Una sera sola?** Molti passano una notte sola. In quel caso: cena in centro, e la mattina dopo il mercato per la longaniza, prima di Chichén Itzá o dei cenote.

Le cose da vedere sono nella guida a [Valladolid](/destinazioni/messico/valladolid). Si passa da Valladolid nei viaggi [Yucatán completo](/viaggi/messico-yucatan-completo), [Messico island hopping](/viaggi/messico-island-hopping) e [Messico Beach Life](/viaggi/messico-beach-life).

## Domande frequenti

**Che cosa si mangia a Valladolid?**
La longaniza affumicata, i lomitos e l’escabeche oriental, oltre ai classici yucatechi come la cochinita.

**Dove mangiare cucina maya a Valladolid?**
Da Ix Cat Ik, con la cucina a legna in giardino. Per me è buona ma turistica: va bene per una sera.

**Dove mangiare sulla piazza di Valladolid?**
Alla Hostería del Marqués, nel cortile dell’hotel El Mesón del Marqués.

**Vale la pena la distilleria Mayapán?**
Per me è carina: io la valuterei al posto di Izamal. La visita è breve, con la degustazione.`,
    },
    en: {
      titolo: 'Where to eat in Valladolid: longaniza, lomitos and Maya cooking',
      titoloSeo: 'Where to eat in Valladolid (Yucatán): 5 places',
      descrizione:
        'Where to eat in Valladolid, Yucatán: Conato 1910, Ix Cat Ik and Maya cooking, the municipal market for longaniza, Hostería del Marqués on the main square and the Mayapán distillery.',
      lead:
        'Valladolid eats Yucatecan, like Mérida, but with three dishes of its own: smoked longaniza, lomitos and escabeche oriental. It’s a small town, easy to walk at night. Here are my two places and three more, all verified.',
      corpo: `Valladolid lies halfway between Cancún and Mérida, near Chichén Itzá and many cenotes. People usually dine in the historic centre, around the main square and along the Calzada de los Frailes, the street leading to the convent of San Bernardino, in the Sisal neighbourhood. In 2026 Valladolid won the Tianguis Turístico award as the best Pueblo Mágico for its food experience. For reference: €1 is about 20 Mexican pesos (MXN).

## What to eat

- **Longaniza de Valladolid.** Smoked pork sausage with achiote. Eaten grilled, in tacos, or chopped and scrambled with eggs.
- **Lomitos de Valladolid.** Pork in tomato sauce, with hard-boiled egg, beans, rice and tortillas.
- **Escabeche oriental.** Chicken or turkey in a broth with vinegar, onion and spices, born in this part of Yucatán.
- **Yucatecan classics.** Cochinita pibil, panuchos, salbutes and sopa de lima, as in Mérida.

## My places

**Conato 1910** (centre). Despite the name, the food is good.

**Ix Cat Ik** (Colonia Militar, about a quarter of an hour’s walk from the square). Typical but touristy Maya cooking: after a while I got tired of it. Cooking is over a wood fire, in the garden. Best to book.

**The Mayapán distillery** (near Valladolid). Not a restaurant, but a nice visit. It makes an agave spirit that can’t be called mezcal or tequila, because it isn’t in the area of origin. Guided tours last about half an hour, with a tasting. I’d consider it instead of Izamal.

## Market and everyday food

**Mercado Municipal** (Calle 32, a few minutes from the centre). The town market, with fruit, hot sauces and stalls serving longaniza and antojitos made to order. Go in the morning. **€**.

## On the square

**Hostería del Marqués** (Calle 39, on the main square). The restaurant of the El Mesón del Marqués hotel, in a 17th-century casona: you eat in the courtyard, Yucatecan food and some international dishes. Convenient and no surprises. **€€**.

## Breakfast and a light lunch

**Yerbabuena del Sisal** (Calle 54A, Sisal neighbourhood, near the convent). Fresh, healthy cooking, with many vegetarian dishes and also cochinita panuchos. Open during the day; hours vary, so check. **€-€€**.

## Practical tips

- **The time.** Entering Yucatán from Cancún, clocks go back one hour: keep it in mind for bookings.
- **Evenings.** Valladolid is quiet: after dinner, take a stroll around the main square.
- **Cash.** At the market and small places you pay in pesos.
- **Tipping.** 10-15% in restaurants.
- **Just one night?** Many people stay only one night. Then: dinner in the centre, and next morning the market for longaniza, before Chichén Itzá or the cenotes.

Sights are in the [Valladolid](/destinazioni/messico/valladolid) guide. Valladolid is on the [Complete Yucatán](/viaggi/messico-yucatan-completo), [Mexico island hopping](/viaggi/messico-island-hopping) and [Mexico Beach Life](/viaggi/messico-beach-life) trips.

## FAQ

**What do you eat in Valladolid?**
Smoked longaniza, lomitos and escabeche oriental, plus Yucatecan classics like cochinita.

**Where to eat Maya food in Valladolid?**
At Ix Cat Ik, with its wood-fire kitchen in the garden. For me it’s good but touristy: fine for one evening.

**Where to eat on Valladolid’s main square?**
At Hostería del Marqués, in the courtyard of the El Mesón del Marqués hotel.

**Is the Mayapán distillery worth it?**
For me it’s nice: I’d consider it instead of Izamal. The visit is short, with a tasting.`,
    },
    es: {
      titolo: 'Dónde comer en Valladolid: longaniza, lomitos y cocina maya',
      titoloSeo: 'Dónde comer en Valladolid (Yucatán): 5 sitios',
      descrizione:
        'Dónde comer en Valladolid, Yucatán: Conato 1910, Ix Cat Ik y la cocina maya, el mercado municipal para la longaniza, la Hostería del Marqués en la plaza y la destilería Mayapán.',
      lead:
        'En Valladolid se come yucateco, como en Mérida, pero con tres platos propios: la longaniza ahumada, los lomitos y el escabeche oriental. Es una ciudad pequeña y de noche se recorre a pie. Aquí van mis dos sitios y otros tres verificados.',
      corpo: `Valladolid está a medio camino entre Cancún y Mérida, cerca de Chichén Itzá y de muchos cenotes. Se cena normalmente en el centro histórico, alrededor de la plaza principal y en la Calzada de los Frailes, la calle que lleva al convento de San Bernardino, en el barrio de Sisal. En 2026 Valladolid ganó el premio del Tianguis Turístico como mejor Pueblo Mágico por su experiencia gastronómica. Para orientarse: 1 € son unos 20 pesos mexicanos (MXN).

## Qué comer

- **Longaniza de Valladolid.** Embutido de cerdo ahumado, con achiote. Se come asada, en tacos o picada y revuelta con huevo.
- **Lomitos de Valladolid.** Cerdo en salsa de tomate, con huevo duro, frijoles, arroz y tortillas.
- **Escabeche oriental.** Pollo o pavo en un caldo con vinagre, cebolla y especias, nacido en esta parte de Yucatán.
- **Los clásicos yucatecos.** Cochinita pibil, panuchos, salbutes y sopa de lima, como en Mérida.

## Mis sitios

**Conato 1910** (centro). A pesar del nombre, se come bien.

**Ix Cat Ik** (colonia Militar, a un cuarto de hora a pie de la plaza). Cocina maya típica pero turística: a mí después de un tiempo me había cansado. Se cocina a la leña, en el jardín. Mejor reservar.

**La destilería Mayapán** (cerca de Valladolid). No es un restaurante, pero es bonita de visitar. Hace un destilado de agave que no puede llamarse mezcal ni tequila, porque no está en la zona de origen. Las visitas guiadas duran una media hora, con degustación. Yo la consideraría en lugar de Izamal.

## Mercado y comida de todos los días

**Mercado Municipal** (calle 32, a pocos minutos del centro). El mercado de la ciudad, con fruta, salsas picantes y puestos donde se comen la longaniza y antojitos hechos al momento. Se va por la mañana. **€**.

## En la plaza

**Hostería del Marqués** (calle 39, en la plaza principal). El restaurante del hotel El Mesón del Marqués, en una casona del siglo XVII: se come en el patio, cocina yucateca y algunos platos internacionales. Cómodo y sin sorpresas. **€€**.

## Desayuno y comida ligera

**Yerbabuena del Sisal** (calle 54A, barrio de Sisal, cerca del convento). Cocina fresca y sana, con muchos platos vegetarianos y también panuchos de cochinita. Abre de día; los horarios cambian, mejor comprobarlos. **€-€€**.

## Consejos prácticos

- **La hora.** Al entrar en Yucatán desde Cancún el reloj se atrasa una hora: tenlo en cuenta para las reservas.
- **La noche.** Valladolid es tranquila: después de cenar se da un paseo por la plaza principal.
- **Efectivo.** En el mercado y en los sitios pequeños se paga en pesos.
- **Propinas.** En los restaurantes el 10-15%.
- **¿Una sola noche?** Mucha gente pasa una sola noche. En ese caso: cena en el centro y, a la mañana siguiente, el mercado para la longaniza, antes de Chichén Itzá o de los cenotes.

Qué ver está en la guía de [Valladolid](/destinazioni/messico/valladolid). Se pasa por Valladolid en los viajes [Yucatán completo](/viaggi/messico-yucatan-completo), [México island hopping](/viaggi/messico-island-hopping) y [México Beach Life](/viaggi/messico-beach-life).

## Preguntas frecuentes

**¿Qué se come en Valladolid?**
La longaniza ahumada, los lomitos y el escabeche oriental, además de los clásicos yucatecos como la cochinita.

**¿Dónde comer cocina maya en Valladolid?**
En Ix Cat Ik, con la cocina a la leña en el jardín. Para mí es buena pero turística: vale para una noche.

**¿Dónde comer en la plaza de Valladolid?**
En la Hostería del Marqués, en el patio del hotel El Mesón del Marqués.

**¿Vale la pena la destilería Mayapán?**
Para mí es bonita: yo la consideraría en lugar de Izamal. La visita es corta, con degustación.`,
    },
  },
}
