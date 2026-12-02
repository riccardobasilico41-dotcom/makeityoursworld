import type { Paese } from '@/lib/types'

export const canada: Paese = {
  slug: 'canada',
  nome: 'Canadá',
  continente: 'Nord America',
  titolo: 'Canadá oriental on the road: el Niágara, Montreal, Quebec y el San Lorenzo',
  descrizione:
    'Una vuelta en coche entre Ontario y Quebec: Toronto, las cataratas del Niágara desde el barco y desde las alturas, Ottawa, Montreal, la ciudad fortificada de Quebec y las ballenas de Tadoussac. Para quien quiera más, los osos polares de Churchill, en la bahía de Hudson.',
  periodoMigliore: 'de junio a mediados de octubre; de mediados de octubre a mediados de noviembre para los osos polares de Churchill',
  durataConsigliata: '2-3 semanas',
  budgetIndicativo:
    'a calcular según la temporada: coche de alquiler y alojamiento son las partidas que más pesan, y a los precios indicados se suman impuestos del 13-15 % y propinas del 15-20 %; la extensión a Churchill cuesta ella sola varios miles de dólares',
  scheda: {
    documenti:
      'Pasaporte válido durante toda la estancia y eTA (Autorización Electrónica de Viaje) para quien llega en avión: cuesta 7 CAD, vale hasta cinco años o hasta la caducidad del pasaporte y se solicita solo en canada.ca, a ser posible antes de comprar el vuelo. No hace falta para quien entra por tierra desde Estados Unidos. Carné de conducir europeo válido para conducir como turista hasta tres meses en Ontario y hasta seis meses en Quebec; el permiso internacional es útil y se tramita en tu país antes de salir (en España, en la DGT).',
    valuta: 'Dólar canadiense (CAD).',
    pagamenti:
      'Tarjetas aceptadas casi en todas partes, incluso para importes pequeños; para el alquiler del coche hace falta una tarjeta de crédito a nombre del conductor. Los precios indicados casi siempre van sin impuestos: HST del 13 % en Ontario, en torno al 15 % en Quebec. En el restaurante propina del 15-20 %, a menudo propuesta en el terminal.',
    connettivita:
      'eSIM o SIM de prepago de los operadores canadienses; cobertura buena en las ciudades y a lo largo de las autopistas, más débil en los parques de las Laurentides y a lo largo del Saguenay.',
    salute:
      'No se exigen vacunas. Seguro médico indispensable: la atención a los no residentes es cara. En Churchill, entre octubre y noviembre, el frío y el viento exigen ropa de invierno.',
    sicurezza:
      'Las ciudades y las carreteras del itinerario se visitan con la prudencia normal. Cuidado con los animales en las carreteras de noche fuera de las ciudades. En Churchill los osos polares entran incluso en el pueblo: no se camina fuera del casco urbano ni de noche.',
    trasportiInterni:
      'El coche de alquiler es la forma más cómoda: autopistas buenas y gratuitas, salvo la 407 ETR alrededor de Toronto, de peaje electrónico que la empresa de alquiler cobra con comisiones. Devolver el coche en otra provincia supone un suplemento. En las ciudades metro y tranvía en Toronto y Montreal, UP Express desde el aeropuerto de Toronto. A Churchill solo se llega en avión o en tren desde Winnipeg.',
    costoVita:
      'Alto, similar al norte de Europa, con impuestos y propinas que añadir a casi todas las cuentas; alojamientos más caros en verano, en las semanas del foliage y en Churchill en la temporada de los osos.',
    lingua: 'Inglés en Ontario y Manitoba, francés en Quebec, donde la señalización de tráfico está solo en francés.',
    elettricita: '120 V, 60 Hz, enchufes de tipo A y B: hace falta un adaptador.',
    fusoOrario: 'Ontario y Quebec 6 horas menos que en la España peninsular, Manitoba 7.',
    clima:
      'Veranos calurosos y húmedos en Toronto y Montreal, otoños breves y coloridos, inviernos largos y nevados: en Quebec los neumáticos de invierno son obligatorios del 1 de diciembre al 15 de marzo. El barco del Niágara y los cruceros de ballenas navegan de mayo al otoño.',
    festivita:
      'Canada Day el 1 de julio, la fiesta de Quebec el 24 de junio, Thanksgiving canadiense el segundo lunes de octubre: alojamientos llenos y precios más altos.',
    emergenze: 'Número único 911. Las embajadas están en Ottawa, y muchos países tienen consulados en Toronto y Montreal: localiza antes de salir la de tu país.',
    primaDiPartire: {
      documento: 'Pasaporte válido durante toda la estancia.',
      visto: 'Sin visado hasta 6 meses; en avión, también en tránsito, hace falta la eTA: 7 CAD, vale 5 años o hasta que caduque el pasaporte. Por tierra o mar no. EE. UU.: sin eTA.',
      vaccini: 'Ninguna obligatoria. Recomendadas las de rutina (incluido sarampión), hepatitis B y hepatitis A si vas a zonas rurales.',
      pagamenti: 'Con tarjeta de crédito o débito extranjera se saca dinero en los cajeros; en los aeropuertos hay oficinas de cambio.',
      mance: 'Lo habitual es dejar el 15 % de la cuenta en restaurantes, bares, taxis y hoteles.',
      lingua: 'Inglés y francés son oficiales; en Quebec predomina el francés.',
      frasi: [
        { frase: 'Hello', pronuncia: 'jeló', significato: 'Hola' },
        { frase: 'Thank you', pronuncia: 'zénk iu', significato: 'Gracias' },
        { frase: 'Please', pronuncia: 'plíis', significato: 'Por favor' },
        { frase: 'Excuse me', pronuncia: 'ekskiús mi', significato: 'Disculpe, perdone' },
        { frase: 'How much is it?', pronuncia: 'jáu mach is it', significato: '¿Cuánto cuesta?' },
      ],
      avvisi: 'https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Recomendaciones-de-viaje.aspx',
    },
    aggiornatoAl: 'octubre de 2026',
  },
  stileViaggio: ['road trip', 'città', 'cascate', 'natura', 'balene'],
  heroImageAlt: 'Las Horseshoe Falls del Niágara vistas desde el lado canadiense, con la neblina de agua que sube desde el salto',
  heroImage: '/images/copertine/canada-itinerario.jpg',
  tripPrincipaleSlug: 'canada-itinerario',
}
