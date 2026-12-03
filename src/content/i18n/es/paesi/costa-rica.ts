import type { Paese } from '@/lib/types'

export const costaRica: Paese = {
  slug: 'costa-rica',
  nome: 'Costa Rica',
  continente: 'America Centrale',
  titolo: 'Costa Rica en 13 días: del Caribe al Pacífico, entre perezosos, volcanes y ballenas',
  descrizione:
    'Trece días que cruzan el país de una costa a la otra, del mar Caribe al Pacífico: selvas tropicales, cañones de lava volcánica, el bosque nuboso de Monteverde y playas donde se avistan ballenas. Quizá el viaje más denso de los que cuento aquí.',
  periodoMigliore: 'clima tropical todo el año; noviembre va bien en general, menos para las ballenas en Uvita (mejor enero-marzo o julio-octubre)',
  durataConsigliata: '13 días, 12 noches',
  budgetIndicativo: 'unos 250 € por cabeza de actividades extra, además de vuelos y alojamiento',
  scheda: {
    documenti:
      'Pasaporte con al menos 90 días de validez restante desde la entrada (mejor 6 meses). Sin visado para turismo hasta 180 días para los ciudadanos de la UE. El billete de salida del país es una condición de entrada y en el aeropuerto lo comprueban siempre: hay que reservarlo antes de embarcar.',
    valuta:
      'Colón costarricense (CRC), unos 480 CRC por euro al cambio de diciembre de 2026. El dólar estadounidense funciona como moneda paralela y se acepta casi en todas partes. Los bancos cambian euros pero a tipos penalizadores: conviene llegar con dólares o sacar dinero allí.',
    pagamenti:
      'Las tarjetas se aceptan en las zonas turísticas, a menudo con comisiones altas. Conviene cambiar solo en bancos o casas de cambio autorizadas: en los centros turísticos, por la calle, circulan ofertas con tipos "más favorables" que acaban en billetes falsos. En el restaurante la propina ya está incluida (10%); para los guías de los tours se calculan 5-10$ por persona, para el conductor que acompaña todo el recorrido unos 25$ por cabeza al final del viaje.',
    connettivita:
      'Kölbi (de la empresa eléctrica nacional ICE) tiene la mejor cobertura, cerca del 95% del territorio, con 4G extendido y 5G en las ciudades; Claro aguanta mejor en algunas zonas rurales. Para la SIM de prepago hacen falta pasaporte y efectivo, mejor en colones. Una SIM de 5 GB cuesta unos 5$.',
    salute:
      'Ninguna vacunación obligatoria salvo fiebre amarilla para quien viene de países de riesgo. Fuera de los establecimientos principales mejor agua embotellada; el repelente de mosquitos de alta protección y la crema solar hay que traerlos de casa (allí la crema cuesta carísima). Seguro médico recomendado.',
    sicurezza:
      'Quedándose en los itinerarios turísticos el país es tranquilo; los destinos principales (Guanacaste, Manuel Antonio, La Fortuna, Monteverde) se consideran seguros. San José requiere atención por la noche, sobre todo para las mujeres solas: mejor moverse acompañado o en Uber y evitar el centro después de anochecer, mientras que los barrios de Barrio Escalante y La California siguen siendo animados y seguros. Misma precaución en Puerto Viejo de noche. Conviene usar siempre transportes y guías autorizados.',
    trasportiInterni:
      'Van privada con conductor para quien quiere cubrir muchas paradas; autobuses públicos económicos y extendidos, pero lentos; vuelos internos entre San José, Liberia y los demás destinos para ahorrar horas de carretera. En la ciudad, y para el traslado aeropuerto-centro, Uber cuesta un tercio menos que los taxis y es más seguro porque se comprueba la matrícula con antelación. Los taxis oficiales son rojos con el triángulo en el techo, naranjas los de los aeropuertos.',
    costoVita:
      'Es el país más caro de Centroamérica continental. Las actividades cuestan bastante (un día de rafting o tirolina va de 60 a 120$ por persona), y quien viaja con un tour organizado cuenta con 350-500 € en total de extras.',
    lingua: 'Español; el inglés está muy extendido en todo el sector turístico.',
    elettricita: '120V, 60Hz, enchufes de tipo A y B (estándar norteamericano): hace falta un adaptador para las clavijas europeas.',
    fusoOrario: 'UTC-6 todo el año, sin horario de verano: 8 horas menos que en la España peninsular en horario de verano, 7 en invierno.',
    clima:
      'Estación seca de diciembre a abril en el altiplano y la costa del Pacífico, el mejor periodo para trekking y actividades al aire libre. De junio a noviembre llegan las tormentas tropicales, con inundaciones, corrimientos de tierra y transportes en riesgo. La costa caribeña sigue un ciclo propio y puede llover en cualquier mes. Para las ballenas en Uvita las mejores ventanas son enero-marzo y julio-octubre.',
    festivita: 'Las semanas en torno a Navidad y la Semana Santa son los periodos punta internos, con precios más altos y establecimientos llenos: hay que reservarlos con mucha antelación.',
    emergenze: 'Número único 911. La mayoría de las embajadas están en San José: localiza antes de salir la de tu país.',
    primaDiPartire: {
      documento: 'Pasaporte en buen estado con al menos 90 días de validez a la entrada, y billete de vuelta.',
      visto: 'Sin visado por turismo hasta 180 días; la duración exacta la decide el agente a la llegada.',
      vaccini: 'Fiebre amarilla obligatoria (desde 9 meses) solo si llegas de países de riesgo. Recomendadas hepatitis A y B; fiebre tifoidea para zonas rurales o estancias largas.',
      prese: '110-120 V, enchufes tipo A y B como en EE. UU.: desde España hace falta un adaptador.',
      pagamenti: 'Tarjeta en hoteles, restaurantes y excursiones, cajeros fáciles de encontrar; efectivo para taxis, puestos y zonas rurales. El dólar se acepta casi en todas partes.',
      mance: 'La cuenta del restaurante ya incluye un 10 % de servicio; una propina extra es bienvenida pero opcional.',
      lingua: 'Español; el inglés está muy extendido en las zonas turísticas.',
      avvisi: 'https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Recomendaciones-de-viaje.aspx',
    },
    aggiornatoAl: 'septiembre de 2026',
  },
  stileViaggio: ['giungla', 'vulcani', 'pura vida', 'natura'],
  heroImageAlt: 'El volcán Arenal rodeado de selva tropical, Costa Rica',
  heroImage: '/images/copertine/costa-rica-vulcano-arenal.jpg',
  tripPrincipaleSlug: 'costa-rica-itinerario',
}
