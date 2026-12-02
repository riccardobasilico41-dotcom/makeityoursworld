import type { Paese } from '@/lib/types'

export const svezia: Paese = {
  slug: 'svezia',
  nome: 'Suecia',
  continente: 'Europa',
  titolo: "Laponia sueca: Nochevieja bajo la aurora entre Kiruna y Abisko",
  descrizione:
    "Siete días en el extremo norte de Suecia, entre Kiruna, que por culpa de la mina se desplaza trozo a trozo, y la estación de montaña de Abisko, que con su microclima seco es uno de los mejores puntos del mundo para ver la aurora boreal. Moto de nieve sobre el lago helado, trineo de huskies bajo el cielo que se enciende y una Nochevieja distinta a todas las demás, aunque pagada al precio de la época más cara del año en esta zona.",
  periodoMigliore: "de finales de diciembre a marzo para la aurora boreal; febrero-marzo para el mismo itinerario a un precio mucho más bajo que en Nochevieja",
  durataConsigliata: "7 días para cubrir Estocolmo (solo tránsito), Kiruna y Abisko sin prisas",
  budgetIndicativo: "1.500 € por persona para un presupuesto básico, 1.800 € para un nivel más cómodo (vuelos, alojamientos, transportes internos, excursiones y comidas incluidos)",
  scheda: {
    documenti: "Suecia está en la Unión Europea y en el espacio Schengen: para los ciudadanos de la UE basta el documento nacional de identidad.",
    valuta: "Corona sueca (SEK): Suecia no ha adoptado el euro. Cambio indicativo 1 € = 11 SEK.",
    pagamenti:
      "Es uno de los países más cashless del mundo: se paga con tarjeta en todas partes y muchas tiendas ni siquiera aceptan efectivo. No hace falta cambiar antes de salir. Las bebidas alcohólicas de más de 3,5 grados solo se compran en las tiendas estatales Systembolaget, con horarios limitados y cerradas los domingos.",
    connettivita: "Roaming de la UE incluido en las tarifas de los operadores de la UE. Buena cobertura en Kiruna y en Abisko a lo largo del ferrocarril, más incierta en el parque nacional.",
    salute: "Vale la tarjeta sanitaria europea (TSE). Estándares sanitarios altísimos.",
    sicurezza:
      "País seguro; el verdadero riesgo es el frío extremo. Con temperaturas muy por debajo de cero durante toda la estancia hacen falta ropa técnica por capas, protección para manos y pies y atención al tiempo de exposición durante las esperas nocturnas de la aurora.",
    trasportiInterni:
      "Vuelo internacional a Estocolmo, vuelo interno hasta Kiruna y tren panorámico Kiruna-Abisko. Con el frío extremo hay que contar con algún contratiempo ferroviario: conviene no encajar conexiones demasiado justas con los vuelos de regreso.",
    costoVita:
      "Caro, y en Nochevieja carísimo: aproximadamente 1.500 € por persona para un presupuesto básico y 1.800 € para un nivel más cómodo, con vuelos, alojamientos, transportes internos, excursiones y comidas incluidos. El mismo itinerario en febrero-marzo cuesta mucho menos.",
    lingua: "Sueco; casi todo el mundo habla inglés.",
    elettricita: "230 V, 50 Hz, enchufes de tipo C y F: idénticos a los españoles.",
    fusoOrario: "La misma hora que en la España peninsular todo el año.",
    clima:
      "La temporada de la aurora boreal va de finales de septiembre a finales de marzo. Abisko tiene un microclima seco, el llamado «agujero azul» creado por las montañas de alrededor, que reduce las nubes y lo convierte en uno de los puntos con más probabilidades del mundo. Nochevieja es la época más cara; en febrero y marzo las probabilidades de aurora son las mismas, los precios mucho más bajos y las horas de luz más numerosas.",
    emergenze: "Número único europeo 112. La mayoría de las embajadas están en Estocolmo: localiza antes de salir la de tu país.",
    primaDiPartire: {
      documento: 'Ciudadanos UE: pasaporte o DNI en vigor. Reino Unido y EE. UU.: pasaporte expedido hace menos de 10 años y válido 3 meses tras salir del espacio Schengen.',
      visto: 'Sin visado para ciudadanos UE. Reino Unido y EE. UU.: sin visado hasta 90 días cada 180, con registro EES (huellas y foto) en la primera entrada. ETIAS aún no está operativo.',
      vaccini: 'Ninguna obligatoria. Recomendadas: vacunas de rutina (sarampión incluido), hepatitis A y B; encefalitis por garrapatas si vas a prados y bosques.',
      sim: 'Roaming de la UE incluido en tu tarifa: no hace falta una SIM local.',
      pagamenti: 'Corona sueca; no se aceptan euros. Se paga con tarjeta casi en todas partes y muchos sitios no aceptan efectivo. Hace falta tarjeta con chip y PIN.',
      mance: 'Se agradece pero no se espera: se redondea la cuenta o se deja un 10% por un servicio excelente. A veces el servicio ya va incluido.',
      lingua: 'Sueco. Casi todo el mundo habla inglés.',
      frasi: [
        { frase: 'Hej', pronuncia: 'jéi', significato: 'Hola' },
        { frase: 'Tack', pronuncia: 'ták', significato: 'Gracias' },
        { frase: 'Ursäkta', pronuncia: 'ur-SHÉK-ta', significato: 'Disculpe, perdón' },
        { frase: 'Vad kostar det?', pronuncia: 'va KÓS-tar de', significato: '¿Cuánto cuesta?' },
        { frase: 'Hej då', pronuncia: 'jei DÓ', significato: 'Adiós' },
      ],
      avvisi: 'https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Suecia',
    },
    aggiornatoAl: 'settembre 2026',
  },
  stileViaggio: ['natura', 'avventura', 'inverno estremo'],
  heroImageAlt: "Aurora boreal verde sobre un paisaje nevado de la Laponia sueca",
  heroImage: '/images/svezia/abisko-aurora-boreale.jpg',
  tripPrincipaleSlug: 'lapponia-svedese-abisko',
}
