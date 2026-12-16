import type { Esperienza } from '@/lib/types'

export const esperienzeCalifornia: Esperienza[] = [
  {
    slug: 'alcatraz',
    paeseSlug: 'california',
    destinazioneSlug: 'san-francisco',
    nome: 'Alcatraz con la audioguía',
    localita: 'Isla de Alcatraz, San Francisco',
    cosE:
      'El ferry desde el Pier 33 lleva a la isla de la antigua cárcel federal. Se sube a pie hasta el bloque de celdas y se recorre con la audioguía, narrada por antiguos presos y guardias.',
    percheFarla:
      'Es la actividad de San Francisco que más aparece en listas y reseñas, y la audioguía se cita casi siempre como lo mejor. Desde la isla se ve además la bahía con el skyline y el Golden Gate.',
    durata: '2 horas y media-3 horas entre travesía y visita',
    periodo: 'todo el año; el tour nocturno sale de martes a sábado. En la isla casi siempre sopla viento frío',
    costo: 'Day Tour unos 48 $ por adulto; el tour nocturno cuesta más',
    comePrenotare:
      'Solo en la web del operador oficial, Alcatraz City Cruises, con semanas de antelación. Las webs que revenden Alcatraz más caro no son la oficial.',
    cosaPortare: 'Cortavientos incluso en verano, calzado cómodo: la subida al bloque de celdas es empinada.',
    perChiEAdatta: 'Cualquiera; hay un trenecito para quien no pueda hacer la subida.',
    giudizio: 'da-verificare',
    alternative: ['Tour nocturno, con menos gente y la ciudad iluminada a la vuelta', 'Golden Gate en bici hasta Sausalito y vuelta en ferry'],
    tripSlugs: ['california-road-trip'],
    imageAlt: 'La isla de Alcatraz con el faro y el bloque de celdas vista desde el ferry en la bahía de San Francisco',
  },
  {
    slug: 'mist-trail-yosemite',
    paeseSlug: 'california',
    destinazioneSlug: 'yosemite',
    nome: 'El Mist Trail de Yosemite',
    localita: 'Yosemite Valley, salida en Happy Isles',
    cosE:
      'El sendero más famoso del parque sube junto al río Merced hasta la cascada Vernal y, para quien tenga piernas, hasta la Nevada. En primavera pasa dentro de la nube de agua, por escalones de granito mojados.',
    percheFarla:
      'Las guías y el National Park Service lo señalan como la caminata que hay que hacer en el valle. Aunque solo se llegue al puente bajo la Vernal, la cascada se ve de cerca.',
    durata:
      'puente de la Vernal 2,6 km ida y vuelta (1-1,5 horas); cima de la Vernal 3,9 km con 300 metros de desnivel (unas 3 horas); cima de la Nevada 8,7 km con 610 metros (5-6 horas)',
    periodo:
      'todo el año, pero en invierno el tramo junto a la Vernal cierra por hielo y caída de piedras; de mayo a junio las cascadas están en su máximo. El parque recomienda entrar antes de las 9',
    costo:
      'entrada al parque 35 $ por coche durante 7 días, más 100 $ por persona para visitantes extranjeros desde los 16 años (recargo vigente desde 2026); el pase anual para no residentes de 250 $ cubre las dos cosas',
    comePrenotare: 'En 2026 Yosemite no exige reserva de entrada; para 2027 hay que mirarlo en nps.gov/yose. Al sendero se llega con el shuttle gratuito del valle (parada 16).',
    cosaPortare: 'Chaqueta impermeable, calzado con buen agarre en roca mojada, agua, capas.',
    perChiEAdatta: 'Quien camina con regularidad: los escalones hacia la cima de la Vernal son empinados y resbaladizos.',
    giudizio: 'da-verificare',
    alternative: ['Glacier Point al atardecer, en coche, de finales de mayo a noviembre', 'Lower Yosemite Fall, un circuito corto y llano'],
    tripSlugs: ['california-road-trip'],
    imageAlt: 'Excursionistas en los escalones de granito del Mist Trail junto a la cascada Vernal, en Yosemite',
  },
  {
    slug: 'general-sherman-moro-rock',
    paeseSlug: 'california',
    destinazioneSlug: 'sequoia',
    nome: 'El General Sherman y Moro Rock',
    localita: 'Giant Forest, Sequoia National Park',
    cosE:
      'Un día en el Giant Forest: el General Sherman, el árbol de mayor volumen de la Tierra, el Congress Trail en circuito entre decenas de secuoyas gigantes, y luego los 350 escalones tallados en la roca hasta la cima de Moro Rock, con vistas sobre la Sierra.',
    percheFarla: 'Son las dos paradas que todas las guías del parque ponen en fila. Se hacen en media jornada, con los shuttles de verano que unen los puntos principales.',
    durata: 'Congress Trail unos 5 km en circuito; Moro Rock 30-45 minutos ida y vuelta',
    periodo: 'todo el año, aunque en invierno pueden hacer falta cadenas; al General Sherman conviene llegar antes de las 9. Moro Rock se evita con tormenta',
    costo: 'entrada 35 $ por coche durante 7 días, más 100 $ por persona para visitantes extranjeros desde los 16 años (2026); cubierto por el pase anual para no residentes',
    comePrenotare: 'Sin reserva; en verano los shuttles gratuitos del Giant Forest permiten dejar el coche.',
    cosaPortare: 'Agua, calzado cómodo, una capa de abrigo: el Giant Forest está por encima de los 2.000 metros.',
    perChiEAdatta: 'Cualquiera para el Congress Trail; la escalera de Moro Rock es expuesta, y quien tenga vértigo puede quedarse a mitad.',
    giudizio: 'da-verificare',
    alternative: ['Tunnel Log y Crescent Meadow en la misma carretera', 'Mariposa Grove, las secuoyas gigantes de Yosemite'],
    tripSlugs: ['california-road-trip'],
    imageAlt: 'El enorme tronco del General Sherman en el Giant Forest, con visitantes al pie para dar la escala',
  },
  {
    slug: 'death-valley-alba',
    paeseSlug: 'california',
    destinazioneSlug: 'death-valley',
    nome: 'Death Valley del amanecer al atardecer',
    localita: 'Death Valley National Park',
    cosE:
      'La jornada clásica en el parque: el amanecer en Zabriskie Point sobre las colinas de arcilla, el Golden Canyon a pie en las horas frescas, Badwater Basin a 86 metros bajo el nivel del mar, el Artists Drive por la tarde y la puesta de sol desde Dante\'s View, 1.700 metros más arriba.',
    percheFarla:
      'Las guías coinciden en el orden: luz baja para las colinas, horas centrales en el coche, caminatas solo con fresco. Así el desierto más caliente de Norteamérica se ve sin riesgos.',
    durata: 'día completo',
    periodo: 'de octubre a abril; de mayo a septiembre nada de caminatas después de las 10 y paradas cortas, el calor es peligroso',
    costo: 'entrada 30 $ por coche durante 7 días, sin recargo para no residentes',
    comePrenotare: 'Sin reserva; el pase se compra en las entradas o en el centro de visitantes de Furnace Creek.',
    cosaPortare: 'Mucha agua en el coche, sombrero, protector solar, depósito lleno en Furnace Creek o Stovepipe Wells.',
    perChiEAdatta: 'Cualquiera, con precauciones por el calor; si el coche se avería, se espera dentro.',
    giudizio: 'da-verificare',
    alternative: ['Mesquite Flat Sand Dunes al atardecer, cerca de Stovepipe Wells', 'El cielo estrellado: Death Valley es uno de los parques más oscuros de Estados Unidos'],
    tripSlugs: ['california-road-trip'],
    imageAlt: 'Las colinas de arcilla amarilla y parda de Zabriskie Point encendidas por la luz del amanecer',
  },
  {
    slug: 'big-sur-highway-1',
    paeseSlug: 'california',
    destinazioneSlug: 'big-sur',
    nome: 'Big Sur por la Highway 1',
    localita: 'De Cambria a Carmel, en la costa central',
    cosE:
      'Unos 150 km de carretera colgada sobre el océano, con las paradas clásicas: Ragged Point, la McWay Falls que cae sobre la playa, la Pfeiffer Beach con su arena violeta, el puente de Bixby Creek y la reserva de Point Lobos con focas, nutrias y cipreses.',
    percheFarla:
      'Es el tramo de costa más citado de toda la Pacific Coast Highway, y las guías aconsejan hacerlo con calma, parando solo en los apartaderos señalizados.',
    durata: 'un día, al menos 6-7 horas con las paradas',
    periodo:
      'todo el año, pero la carretera cierra a tramos por desprendimientos; el tramo del Regent\'s Slide reabrió el 14 de enero de 2026. En verano por la mañana suele haber niebla',
    costo: 'carretera gratuita; Point Lobos 10 $ por coche, aparcamiento de pago en Julia Pfeiffer Burns y Pfeiffer Beach',
    comePrenotare: 'Nada que reservar; antes de salir se comprueba el estado de la carretera en Caltrans QuickMap.',
    cosaPortare: 'Mapas descargados (casi no hay cobertura), depósito lleno en Cambria, una chaqueta.',
    perChiEAdatta: 'Quien disfrute conduciendo por carreteras estrechas y con curvas.',
    giudizio: 'da-verificare',
    alternative: ['17-Mile Drive entre Carmel y Monterey', 'Los elefantes marinos del mirador de Piedras Blancas, al norte de San Simeon'],
    tripSlugs: ['california-road-trip'],
    imageAlt: 'El puente de Bixby Creek sobre los acantilados de Big Sur, con la Highway 1 colgada sobre el océano',
  },
]
