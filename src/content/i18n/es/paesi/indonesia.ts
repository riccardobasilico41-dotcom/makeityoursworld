import type { Paese } from '@/lib/types'

export const indonesia: Paese = {
  slug: 'indonesia',
  nome: 'Indonesia',
  continente: 'Asia',
  titolo: 'Indonesia isla por isla: de Sumatra a Raja Ampat',
  descrizione:
    "Ocho islas muy distintas entre sí (Sumatra, Java, Bali, Célebes, Lombok y las Gili, Komodo, Flores, Raja Ampat), que por ahora cuento como guía práctica isla por isla. Los itinerarios que combinan varias islas en un único viaje llegarán en cuanto estén listas las anécdotas y las fotos.",
  periodoMigliore:
    "en general abril-octubre (estación seca) para la mayor parte del archipiélago; Raja Ampat es la excepción, con la mejor ventana entre octubre y abril",
  durataConsigliata:
    "variable: 5-7 días por isla para una visita a fondo, o 3-4 semanas para combinar más de una en un único recorrido",
  budgetIndicativo:
    "cambia mucho de una isla a otra: va desde el presupuesto contenido de Sumatra y Flores hasta los costes más altos de Raja Ampat, por la logística y el permiso obligatorio",
  scheda: {
    documenti:
      "Pasaporte con al menos 6 meses de validez restante y en buen estado. Para turismo hace falta el visado a la llegada: se puede obtener en el aeropuerto al llegar o, mejor, solicitar online el e-VOA en evisa.imigrasi.go.id al menos una semana antes. Cuesta unos 500.000 IDR (unos 25 €) y da derecho al autogate. Desde octubre de 2025 es obligatoria también la All Indonesia Arrival Card, un formulario electrónico que se rellena antes de la llegada.",
    valuta: "Rupia indonesia (IDR), unos 20.000 IDR por 1 € al cambio de diciembre de 2026. Se manejan cifras con muchos ceros: cuidado con no confundir los billetes de 10.000 y de 100.000.",
    pagamenti:
      "Se aceptan tarjetas en Bali, en las grandes ciudades de Java y en los resorts; fuera de ahí hace falta efectivo. Los cajeros están extendidos en Bali y Java, y son raros o inexistentes en Raja Ampat, en el interior de Flores y en las islas menores: conviene llegar ya aprovisionado.",
    connettivita:
      "Telkomsel tiene la mejor cobertura, sobre todo en las islas remotas; XL Axiata e Indosat son alternativas válidas en las zonas más pobladas. La SIM hay que registrarla con el pasaporte. En Raja Ampat y en algunas zonas de Flores no hay señal ni siquiera con el mejor operador.",
    salute:
      "Ninguna vacuna obligatoria salvo la fiebre amarilla para quien procede de países de riesgo. Se recomiendan hepatitis A y B, tifus, y valorar la profilaxis antipalúdica para Papúa Occidental (Raja Ampat) y algunas zonas orientales. Agua siempre embotellada; hay que contar con la «Bali belly» los primeros días.",
    sicurezza:
      "El país es en conjunto tranquilo para los viajeros. Los riesgos son otros: los accidentes de moto son la primera causa de problemas para los turistas en Bali y Lombok, las corrientes marinas de algunas playas son traicioneras y los volcanes activos pueden cerrar aeropuertos con poco aviso. Cuidado también con los contratos de alquiler de motos con daños discutidos a la devolución.",
    trasportiInterni:
      "Con un archipiélago de este tamaño, los vuelos internos son la columna vertebral de los desplazamientos (Garuda, Lion Air, Citilink, Wings Air), acompañados de ferris y barcas locales. En Bali y Java, Grab y Gojek son cómodos y baratos. En las Gili no circulan vehículos a motor: solo cidomo y bicicletas.",
    costoVita:
      "Entre los destinos más baratos del sudeste asiático en alojamiento y comida, con la excepción de Raja Ampat, donde la logística y el permiso del parque marino suben bastante la cuenta.",
    lingua: "Bahasa indonesio, acompañado de cientos de lenguas locales. El inglés está extendido en Bali y en los contextos turísticos, mucho menos en otros sitios.",
    elettricita: "230 V, 50 Hz, enchufes de tipo C y F: son los mismos que en España, así que no hace falta adaptador. Es uno de los pocos destinos donde ocurre.",
    fusoOrario:
      "Tres husos horarios distintos: WIB (UTC+7) para Sumatra y Java, WITA (UTC+8) para Bali, Lombok, Célebes, Komodo y Flores, WIT (UTC+9) para Papúa y Raja Ampat. Conviene tenerlo en cuenta al encajar los vuelos internos.",
    clima:
      "Estación seca aproximadamente de abril a octubre para gran parte del archipiélago. Raja Ampat es la excepción, con la mejor ventana entre octubre y abril: es el error de planificación más común de quien intenta unir Raja Ampat con el resto del país en un único viaje.",
    festivita:
      "El Nyepi, el año nuevo balinés (marzo, fecha variable), es el «día del silencio»: en Bali se detienen todas las actividades durante 24 horas, el aeropuerto cierra y no se puede salir del alojamiento. Hay que saberlo con antelación, porque puede bloquear un itinerario.",
    emergenze: "Número único 112. Las embajadas están en Yakarta, y varios países tienen consulado en Denpasar (Bali): localiza antes de salir la de tu país.",
    primaDiPartire: {
      documento: 'Pasaporte con al menos 6 meses de validez a la entrada, dos páginas libres y en perfecto estado: con roturas o páginas despegadas niegan la entrada.',
      visto: 'Visado a la llegada (e-VOA) de 30 días, 500.000 IDR, renovable una vez; en línea una semana antes. Declaración All Indonesia en las 72 horas previas. Reino Unido: igual.',
      vaccini: 'Fiebre amarilla obligatoria desde los 9 meses si se llega de países de riesgo. Recomendadas: hepatitis A y B, tifoidea. Malaria en el este (también Komodo) y zonas rurales.',
      prese: '230V, 50Hz, enchufes tipo C y F: los enchufes españoles entran sin adaptador.',
      sim: 'SIM a la venta en los puestos de los operadores del aeropuerto, con registro mediante pasaporte.',
      pagamenti: 'Se aceptan tarjetas en zonas turísticas y se usan mucho los pagos por app y NFC. No pierda de vista la tarjeta al pagar. Bali: tasa turística de 150.000 IDR.',
      lingua: 'Indonesio (bahasa Indonesia).',
      frasi: [
        { frase: 'Selamat pagi', pronuncia: 'se-lá-mat pá-gui', significato: 'Buenos días' },
        { frase: 'Terima kasih', pronuncia: 'te-rí-ma ká-si', significato: 'Gracias' },
        { frase: 'Tolong', pronuncia: 'tó-long', significato: 'Por favor (al pedir algo)' },
        { frase: 'Permisi', pronuncia: 'per-mí-si', significato: 'Con permiso, disculpe' },
        { frase: 'Berapa harganya?', pronuncia: 'be-rá-pa har-gá-ña', significato: '¿Cuánto cuesta?' },
      ],
      avvisi: 'https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Indonesia',
    },
    aggiornatoAl: 'septiembre de 2026',
  },
  stileViaggio: ['natura', 'avventura', 'isole', 'diving'],
  heroImageAlt: "El cráter del Bromo humeando en la caldera llena de niebla a la luz del amanecer, Java, Indonesia",
  heroImage: '/images/indonesia/bromo-alba-drone-riccardo.jpg',
  tripPrincipaleSlug: 'indonesia-itinerario',
}
