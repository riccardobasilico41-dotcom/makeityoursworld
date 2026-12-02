import type { Paese } from '@/lib/types'

export const newYork: Paese = {
  slug: 'new-york',
  nome: 'Nueva York',
  continente: 'Nord America',
  tipo: 'regione',
  stato: 'Estados Unidos',
  titolo: 'Nueva York: rascacielos, barrios y un partido cada uno entre béisbol y baloncesto',
  descrizione:
    'Seis días en la ciudad de Nueva York (no el estado del mismo nombre, mucho más grande), 15-20 km a pie al día: Times Square de noche, el atardecer desde el Top of the Rock, la Estatua de la Libertad, un musical en Broadway, DUMBO con el puente de Manhattan al fondo y un partido en directo, béisbol en plena carrera por los playoffs o baloncesto de la WNBA con las New York Liberty. El programa es más rico de lo que se consigue hacer en una semana, a propósito: hay que elegir las prioridades.',
  periodoMigliore: 'septiembre, para juntar la carrera por los playoffs de la MLB (béisbol) con los playoffs de la WNBA de las New York Liberty (la temporada de la NBA empieza solo en octubre)',
  durataConsigliata: '6-7 días para cubrir Manhattan y Brooklyn sin correr demasiado',
  budgetIndicativo: 'unos 200-280 € para hacer casi todo (excluidos vuelo y hotel)',
  scheda: {
    documenti:
      'Pasaporte electrónico (en España e Italia lo son todos los emitidos en los últimos años) más autorización ESTA para estancias turísticas de hasta 90 días, con billete de ida y vuelta. El coste ha cambiado: desde el 30 de septiembre de 2025 el ESTA cuesta 40,27$, casi el doble de los 21$ anteriores. Vale 2 años, pero caduca si caduca el pasaporte. Quien ha viajado a Cuba, Corea del Norte, Siria o Irán no puede usar el ESTA y debe pedir un visado propiamente dicho.',
    valuta: 'Dólar estadounidense (USD).',
    pagamenti:
      'Las tarjetas se aceptan casi en todas partes, y muchos locales ya no cogen efectivo. Los precios expuestos son sin impuestos, y en el restaurante y en los bares se espera propina (15-20%): la cuenta final es siempre más alta que la etiqueta.',
    connettivita: 'eSIM o SIM turística estadounidense; el wifi público está extendido, también en muchas estaciones del metro. Bajo tierra, los mapas sin conexión de Google Maps, descargados antes, ayudan bastante.',
    salute:
      'Ninguna vacuna requerida, pero el seguro médico es indispensable: en Estados Unidos una visita de urgencia sin cobertura puede costar miles de dólares.',
    sicurezza:
      'Nueva York es hoy una de las grandes ciudades más seguras de Estados Unidos para los visitantes, con las precauciones normales contra los carteristas en el metro y en las zonas concurridas como Times Square.',
    trasportiInterni:
      'El metro, activo las 24 horas, es la solución más eficiente; se paga con OMNY, acercando la tarjeta contactless. Uber y Lyft son cómodos sobre todo por la noche. Se camina muchísimo: 15-20 km al día son la norma con un programa completo.',
    costoVita: 'Ciudad cara: aproximadamente 200-280 € por persona para hacer casi todo en seis días, excluidos vuelo y hotel.',
    lingua: 'Inglés.',
    elettricita: '120V, 60Hz, enchufes de tipo A y B: hace falta un adaptador para las clavijas europeas.',
    fusoOrario: 'UTC-4 en horario de verano y UTC-5 en invierno: 6 horas menos que en la España peninsular todo el año.',
    clima:
      'Primavera y otoño son las estaciones más agradables. Septiembre en particular une clima suave, el esprint final de los playoffs de béisbol (MLB) y los playoffs de la WNBA de las New York Liberty (la temporada de la NBA, en cambio, empieza solo en octubre). Los inviernos son fríos y ventosos, los veranos calurosos y húmedos.',
    festivita:
      'En septiembre se celebra la ceremonia de conmemoración del 11 de septiembre en Ground Zero. Noviembre y diciembre traen el desfile de Acción de Gracias y las luces de Navidad, con la ciudad en su máximo de afluencia.',
    emergenze: 'Número único 911. Casi todos los países tienen consulado en Nueva York: comprueba antes de salir la dirección del tuyo.',
    primaDiPartire: {
      documento: 'Pasaporte electrónico válido durante toda la estancia.',
      visto: 'Sin visado hasta 90 días, pero hace falta la ESTA online al menos 72 horas antes (vale 2 años). Si has estado en Cuba desde el 12/1/2021, necesitas visado.',
      vaccini: 'Ninguna vacuna obligatoria. Basta con tener al día las de rutina.',
      prese: '110-120 V, enchufes americanos de clavijas planas: desde España hace falta un adaptador.',
      sim: 'La SIM española funciona en itinerancia; los principales operadores locales son Verizon, AT&T, T-Mobile y Mint Mobile.',
      pagamenti: 'Tarjetas aceptadas casi en todas partes: comprueba antes con tu banco que funciona y el límite. Cajeros abiertos 24 horas. Los impuestos se suman al precio marcado.',
      mance: 'Se espera propina: 15-20 % en restaurantes (10 % en bufé), 1 $ por bebida en el bar y 2-5 $ por noche para la limpieza del hotel.',
      lingua: 'Inglés; el español está cada vez más extendido.',
      frasi: [
        { frase: 'Hello', pronuncia: 'jeló', significato: 'Hola' },
        { frase: 'Thank you', pronuncia: 'zénk iu', significato: 'Gracias' },
        { frase: 'Please', pronuncia: 'plíis', significato: 'Por favor' },
        { frase: 'Excuse me', pronuncia: 'ekskiús mi', significato: 'Disculpe, perdone' },
        { frase: 'How much is it?', pronuncia: 'jáu mach is it', significato: '¿Cuánto cuesta?' },
      ],
      avvisi: 'https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Recomendaciones-de-viaje.aspx',
    },
    aggiornatoAl: 'septiembre de 2026',
  },
  stileViaggio: ['città', 'sport', 'cultura'],
  heroImageAlt: 'El skyline del Lower Manhattan con el One World Trade Center visto desde el agua, Nueva York',
  heroImage: '/images/new-york/lower-manhattan-skyline-riccardo.jpg',
  tripPrincipaleSlug: 'new-york-itinerario',
}
