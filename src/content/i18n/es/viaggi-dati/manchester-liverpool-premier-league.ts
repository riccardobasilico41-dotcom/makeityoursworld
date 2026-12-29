import type { TripMeta } from '@/lib/types'

const IMG = '/images/viaggi/manchester-liverpool-premier-league'

export const manchesterLiverpoolPremierLeagueMeta: TripMeta = {
  tripSlug: 'manchester-liverpool-premier-league',
  paeseSlug: 'inghilterra',
  ritmo:
    'Medio: dos días en Manchester y dos en Liverpool casi todo a pie, con el tranvía y una hora de tren entre las dos ciudades. La ampliación es más cansada, con caminatas por las colinas y traslados en tren y autobús.',
  trasporti:
    'Tren del aeropuerto de Manchester a Piccadilly, tranvía Metrolink y autobús en Manchester, tren Manchester-Liverpool, autobús en Liverpool. Para la ampliación, trenes Northern a Edale y a Windermere, y luego los autobuses 599 y 555 en el Lake District.',
  stile: ['città', 'calcio', 'musei', 'natura'],
  adattoA: [
    'quien quiere ver un partido de la Premier League o visitar un estadio',
    'quien ama a los Beatles y la música',
    'quien busca una Inglaterra menos cosmopolita que Londres',
    'quien quiere añadir unos días de caminatas por los parques nacionales',
  ],
  puntiForti: [
    'Cuatro estadios de la Premier League en dos ciudades a una hora en tren',
    'Los barrios de ladrillo rojo de Manchester y los muelles de Liverpool',
    'Muchos museos gratuitos, de la John Rylands Library al Museum of Liverpool',
    'El Peak District y el Lake District, a los que se llega en tren',
  ],
  criticita: [
    'Las entradas para los partidos solo se compran con la membership del club, y para los partidos más solicitados hay sorteo',
    'Hacen falta la ETA y el pasaporte: el documento de identidad no basta',
    'Lluvia frecuente en todas las estaciones, y viento en las crestas',
    'Los fines de semana de partido los hoteles cuestan más',
    'En el Lake District, sin coche, algunos sitios como Hill Top quedan a trasmano',
  ],
  budgetTotale: undefined,
  viaggioInBreve: {
    percheHoScelto:
      'Mi hermano vivió cuatro años en el norte de Inglaterra, así que fui muchísimas veces a visitar esa zona.',
    conChiSonoPartito: undefined,
    cosaCercavo: undefined,
    treEsperienzePiuBelle: undefined,
    cosaCambierei: undefined,
    aChiLoConsiglio:
      'A quien quiere la Premier League y una Inglaterra menos cosmopolita que Londres, con unos días más de naturaleza',
  },
  tappeMappa: [
    { nome: 'Manchester', destinazioneSlug: 'manchester' },
    { nome: 'Liverpool', destinazioneSlug: 'liverpool' },
    { nome: 'Peak District', destinazioneSlug: 'peak-district' },
    { nome: 'Lake District', destinazioneSlug: 'lake-district' },
  ],
  giorni: [
    {
      titoloGiorno: 'Día 1 — Llegada a Manchester: Northern Quarter y Ancoats',
      tratta: 'Aeropuerto de Manchester → Piccadilly en tren → Northern Quarter y Ancoats a pie',
      pernottamento: 'Manchester, centro',
      statoPernottamento: 'consigliato',
      intensita: 'leggero',
      destinazioneSlug: 'manchester',
      immagine: `${IMG}/giorno-01-northern-quarter.jpg`,
      imageAlt: 'Murales de colores y gente sentada a la puerta de un local en el Northern Quarter de Manchester',
    },
    {
      titoloGiorno: 'Día 2 — Manchester: museos, Castlefield y el partido',
      tratta: 'John Rylands Library → National Football Museum → Castlefield → Old Trafford o Etihad en tranvía',
      pernottamento: 'Manchester, centro',
      statoPernottamento: 'consigliato',
      intensita: 'medio',
      costiNoti: 'John Rylands Library gratuita; visita a Old Trafford desde 28 libras online',
      destinazioneSlug: 'manchester',
      immagine: `${IMG}/giorno-02-old-trafford.jpg`,
      imageAlt: 'Old Trafford, el estadio del Manchester United, visto desde arriba',
    },
    {
      titoloGiorno: 'Día 3 — En tren a Liverpool: Albert Dock, Pier Head y el Mersey',
      tratta: 'Manchester Piccadilly → Liverpool Lime Street en tren → Royal Albert Dock → Pier Head a pie',
      pernottamento: 'Liverpool, centro o frente marítimo',
      statoPernottamento: 'consigliato',
      intensita: 'medio',
      costiNoti: 'Beatles Story 20 libras; crucero por el Mersey 14 libras',
      destinazioneSlug: 'liverpool',
      immagine: `${IMG}/giorno-03-albert-dock.jpg`,
      imageAlt: 'Los almacenes de ladrillo rojo del Royal Albert Dock de Liverpool, reflejados en la dársena',
    },
    {
      titoloGiorno: 'Día 4 — Liverpool: las catedrales, el Cavern Club y Anfield',
      tratta: 'Hope Street y las dos catedrales → Mathew Street → Anfield en autobús',
      pernottamento: 'Manchester, centro (para la ampliación)',
      statoPernottamento: 'consigliato',
      intensita: 'medio',
      costiNoti: 'Visita a Anfield 26 libras',
      destinazioneSlug: 'liverpool',
      immagine: `${IMG}/giorno-04-cattedrale-liverpool.jpg`,
      imageAlt: 'La catedral anglicana de Liverpool, de arenisca roja, con su gran torre',
    },
  ],
  budget: [
    { etichetta: 'ETA para el Reino Unido', valore: '20 libras por persona (2026)' },
    { etichetta: 'Membership del club para las entradas', valore: 'de 18,99 a 70 libras según el club (2026-27)' },
    { etichetta: 'Entradas para los partidos', valore: 'de 20 a 75 libras según el club y el partido (2026-27)' },
    { etichetta: 'Visitas a los estadios', valore: 'Anfield 26 libras, Old Trafford desde 28 libras online' },
    { etichetta: 'Tranvía en Manchester', valore: 'tope diario de 7,10 libras con la tarjeta contactless' },
    { etichetta: 'Alojamiento, trenes y comidas' },
  ],
}
