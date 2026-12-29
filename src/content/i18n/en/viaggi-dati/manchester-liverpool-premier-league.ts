import type { TripMeta } from '@/lib/types'

const IMG = '/images/viaggi/manchester-liverpool-premier-league'

export const manchesterLiverpoolPremierLeagueMeta: TripMeta = {
  tripSlug: 'manchester-liverpool-premier-league',
  paeseSlug: 'inghilterra',
  provenienza: 'combined',
  mesiConsigliati: [5, 9],
  ritmo:
    'Moderate: two days in Manchester and two in Liverpool, almost all on foot, with the tram and an hour on the train between the two cities. The extension is more tiring, with hill walks and transfers by train and bus.',
  trasporti:
    'Train from Manchester Airport to Piccadilly, Metrolink trams and buses in Manchester, train from Manchester to Liverpool, buses in Liverpool. For the extension, Northern trains to Edale and to Windermere, then the 599 and 555 buses in the Lake District.',
  stile: ['città', 'calcio', 'musei', 'natura'],
  adattoA: [
    'anyone who wants to see a Premier League match or do a stadium tour',
    'Beatles and music lovers',
    'anyone looking for an England less cosmopolitan than London',
    'anyone who wants to add a few days of walking in the national parks',
  ],
  puntiForti: [
    'Four Premier League stadiums in two cities an hour apart by train',
    "Manchester's red-brick neighbourhoods and Liverpool's docks",
    'Plenty of free museums, from the John Rylands Library to the Museum of Liverpool',
    'The Peak District and the Lake District within reach by train',
  ],
  criticita: [
    "Match tickets can only be bought with club membership, and the most sought-after games go to a ballot",
    'You need an ETA and a passport: the ID card is not enough',
    'Frequent rain in every season, and wind on the ridges',
    'Hotels cost more on match weekends',
    'In the Lake District without a car some places, such as Hill Top, are awkward to reach',
  ],
  budgetTotale: undefined,
  viaggioInBreve: {
    percheHoScelto:
      'My brother lived in the north of England for four years, so I went to visit those parts many, many times.',
    conChiSonoPartito: undefined,
    cosaCercavo: undefined,
    treEsperienzePiuBelle: undefined,
    cosaCambierei: undefined,
    aChiLoConsiglio:
      'To anyone who wants the Premier League and a less cosmopolitan England than London, with a few extra days of nature',
  },
  tappeMappa: [
    { nome: 'Manchester', destinazioneSlug: 'manchester' },
    { nome: 'Liverpool', destinazioneSlug: 'liverpool' },
    { nome: 'Peak District', destinazioneSlug: 'peak-district' },
    { nome: 'Lake District', destinazioneSlug: 'lake-district' },
  ],
  giorni: [
    {
      titoloGiorno: 'Day 1 — Arrival in Manchester: the Northern Quarter and Ancoats',
      tratta: 'Manchester Airport → Piccadilly by train → Northern Quarter and Ancoats on foot',
      pernottamento: 'Manchester, city centre',
      statoPernottamento: 'consigliato',
      intensita: 'leggero',
      destinazioneSlug: 'manchester',
      immagine: `${IMG}/giorno-01-northern-quarter.jpg`,
      imageAlt: "Colourful murals and people sitting outside a bar in Manchester's Northern Quarter",
    },
    {
      titoloGiorno: 'Day 2 — Manchester: museums, Castlefield and the match',
      tratta: 'John Rylands Library → National Football Museum → Castlefield → Old Trafford or the Etihad by tram',
      pernottamento: 'Manchester, city centre',
      statoPernottamento: 'consigliato',
      intensita: 'medio',
      costiNoti: 'John Rylands Library free; Old Trafford tour from £28 online',
      destinazioneSlug: 'manchester',
      immagine: `${IMG}/giorno-02-old-trafford.jpg`,
      imageAlt: 'Old Trafford, home of Manchester United, seen from above',
    },
    {
      titoloGiorno: 'Day 3 — By train to Liverpool: the Albert Dock, Pier Head and the Mersey',
      tratta: 'Manchester Piccadilly → Liverpool Lime Street by train → Royal Albert Dock → Pier Head on foot',
      pernottamento: 'Liverpool, city centre or waterfront',
      statoPernottamento: 'consigliato',
      intensita: 'medio',
      costiNoti: 'Beatles Story £20; Mersey cruise £14',
      destinazioneSlug: 'liverpool',
      immagine: `${IMG}/giorno-03-albert-dock.jpg`,
      imageAlt: "The red-brick warehouses of Liverpool's Royal Albert Dock, reflected in the dock basin",
    },
    {
      titoloGiorno: 'Day 4 — Liverpool: the cathedrals, the Cavern Club and Anfield',
      tratta: 'Hope Street and the two cathedrals → Mathew Street → Anfield by bus',
      pernottamento: 'Manchester, city centre (for the extension)',
      statoPernottamento: 'consigliato',
      intensita: 'medio',
      costiNoti: 'Anfield tour £26',
      destinazioneSlug: 'liverpool',
      immagine: `${IMG}/giorno-04-cattedrale-liverpool.jpg`,
      imageAlt: 'Liverpool Cathedral, the Anglican cathedral in red sandstone, with its great tower',
    },
  ],
  budget: [
    { etichetta: 'ETA for the United Kingdom', valore: '£20 per person (2026)' },
    { etichetta: 'Club membership for tickets', valore: 'from £18.99 to £70 depending on the club (2026-27)' },
    { etichetta: 'Match tickets', valore: 'from £20 to £75 depending on the club and the match (2026-27)' },
    { etichetta: 'Stadium tours', valore: 'Anfield £26, Old Trafford from £28 online' },
    { etichetta: 'Trams in Manchester', valore: '£7.10 daily cap with a contactless card' },
    { etichetta: 'Accommodation, trains and meals' },
  ],
}
