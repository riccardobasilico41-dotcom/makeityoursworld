import type { Paese } from '@/lib/types'

export const marocco: Paese = {
  slug: 'marocco',
  nome: 'Marruecos',
  continente: 'Africa',
  titolo: 'Marruecos: de Marrakech al Sáhara',
  descrizione:
    "Nueve días en furgoneta privada de Marrakech al Sáhara: la Kasbah de Telouet, el ksar de la UNESCO de Aït Benhaddou, las Gargantas del Todra, una noche bajo las estrellas en Erg Chebbi, el valle del Draa, Agadir, Taghazout y la ciudad blanca y azul de Essaouira. Nos acompañó un guía local que hizo que cada jornada saliera sobre ruedas.",
  periodoMigliore: 'principios de mayo, con un clima todavía llevadero antes del gran calor del verano',
  durataConsigliata: '9 días, 8 noches',
  budgetIndicativo: 'actividades y extras gestionados a través del guía local, efectivo indispensable fuera de las grandes ciudades',
  scheda: {
    documenti:
      "Pasaporte en vigor al menos durante toda la estancia; no hace falta visado para estancias turísticas de hasta 3 meses. A la llegada al aeropuerto pueden pedir que se enseñe el billete de avión de vuelta.",
    valuta:
      "Dírham marroquí (MAD). Es una moneda cerrada: por ley no se puede salir del país con dírhams en el bolsillo, así que los que sobren hay que cambiarlos antes de la salida. Mucha gente se da cuenta solo el último día.",
    pagamenti:
      "Fuera de las grandes ciudades hace falta efectivo: muchas kasbahs, hammams, pequeños restaurantes y guías locales no aceptan tarjetas. En las ciudades y en los hoteles las tarjetas funcionan sin problemas. La propina es una costumbre extendida, también para guías y conductores.",
    connettivita: "Maroc Telecom, Orange e Inwi, con tarjetas SIM que se compran en el aeropuerto y en las ciudades. Buena cobertura en los ejes principales, más irregular en los valles del Atlas y en el desierto.",
    salute:
      "Ninguna vacuna obligatoria. Se aconsejan hepatitis A y tifus. Agua embotellada. En el desierto, fuerte oscilación térmica entre el día y la noche incluso en primavera.",
    sicurezza:
      "Para quien viaja, es en general un país seguro. Hay que saber, sin embargo, que la ley marroquí castiga con cárcel el consumo y la tenencia de estupefacientes, la posesión de material pornográfico, las relaciones homosexuales y la prostitución. En las medinas, cuidado con los «guías» no oficiales que se ofrecen por su cuenta y acaban llevándote a las tiendas con las que tienen acuerdo.",
    trasportiInterni:
      "La red ferroviaria ONCF funciona bien en el eje atlántico, con el alta velocidad Al Boraq entre Tánger y Casablanca; los autobuses CTM y Supratours cubren el resto y son fiables. Para los circuitos del sur (Atlas, valle del Draa, desierto) se suele usar una furgoneta privada con conductor, con trayectos de hasta 4 horas.",
    costoVita: "Barato en alojamiento, comida y transporte; el grueso del gasto son las excursiones y los traslados privados.",
    lingua:
      "Las lenguas oficiales son el árabe y el amazigh (bereber), pero el francés está muy extendido y es la lengua común del turismo y del comercio. El inglés es menos habitual fuera de los establecimientos internacionales.",
    elettricita: "220V, 50Hz, enchufes de tipo C y E: las clavijas europeas de dos polos funcionan sin adaptador.",
    fusoOrario:
      "UTC+1 todo el año: en invierno la misma hora que en la España peninsular, una hora menos durante el horario de verano europeo. Conviene saber que durante el Ramadán Marruecos retrasa los relojes una hora durante todo el mes.",
    clima:
      "Primavera y otoño son las mejores épocas; a principios de mayo el clima todavía es soportable, antes del gran calor. En verano el interior y el desierto son tórridos. Las noches en el Sáhara siguen siendo frescas incluso en primavera: turbante y capas de abrigo hacen falta de verdad.",
    festivita:
      "Durante el Ramadán, en las zonas no turísticas, muchos restaurantes permanecen cerrados de día y los ritmos cambian; en cambio, después del atardecer las noches se animan mucho.",
    emergenze: "Policía 19 en ciudad, gendarmería 177 fuera de ciudad, ambulancia 15. Las embajadas están en Rabat, y muchos países tienen consulado en Casablanca: localiza antes de salir la de tu país.",
    primaDiPartire: {
      documento: 'Pasaporte válido al menos durante toda la estancia.',
      visto: 'Sin visado para turismo hasta 3 meses.',
      vaccini: 'Ninguna obligatoria. Recomendadas: hepatitis A y B, fiebre tifoidea; para algunos, rabia.',
      sim: 'SIM locales a la venta en todas partes, con recargas en quioscos: el móvil debe estar liberado. Maroc Telecom, Orange e Inwi cubren casi todo el país.',
      pagamenti: 'Cajeros por todas partes. Visa y Mastercard en casi todos los hoteles y en algunos restaurantes y tiendas. Los dírhams no se pueden sacar del país.',
      lingua: 'Árabe y amazigh (bereber). Casi todo el mundo entiende el francés y el español está extendido en el norte y el sur; el inglés se habla poco.',
      frasi: [
        { frase: 'Salam', pronuncia: 'sa-LÁM', significato: 'Hola' },
        { frase: 'Shukran', pronuncia: 'SHÚK-ran', significato: 'Gracias' },
        { frase: 'Afak', pronuncia: 'Á-fak', significato: 'Por favor' },
        { frase: 'Smeh li', pronuncia: 'SMÉJ-li', significato: 'Perdón, lo siento' },
        { frase: 'Bshhal?', pronuncia: 'b-SHÁL', significato: '¿Cuánto cuesta?' },
      ],
      avvisi: 'https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Marruecos',
    },
    aggiornatoAl: 'septiembre de 2026',
  },
  stileViaggio: ['deserto', 'kasbah', 'on the road'],
  heroImageAlt: 'Una caravana de dromedarios descansando al pie de una gran duna en el desierto de Merzouga, Marruecos',
  heroImage: '/images/marocco/merzouga-carovana-dune-riccardo.jpg',
  tripPrincipaleSlug: 'marocco-itinerario',
}
