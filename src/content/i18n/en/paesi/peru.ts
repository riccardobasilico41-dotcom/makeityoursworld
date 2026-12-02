import type { Paese } from '@/lib/types'

export const peru: Paese = {
  slug: 'peru',
  nome: 'Peru',
  continente: 'Sud America',
  titolo: 'Peru: Machu Picchu, the Amazon, Titicaca and the Treks Few People Do',
  descrizione:
    "No other country in South America holds so many different things together: the world's most famous Inca citadel and the forgotten Choquequirao trek, three different doors into the Amazon, the highest navigable lake on the planet with its natural extension into Bolivia, and one of the most awarded cuisines in the world. I've also been to Peru twice as a volunteer: in Cusco with Proyecto Cusimaky, which I support and invite you to visit, and in Arequipa as an osteopath.",
  periodoMigliore:
    'May to September, the dry season in the Andes: clear skies over Machu Picchu and passable trails. In the Amazon the "dry" season is relative and the rains never stop completely.',
  durataConsigliata:
    '14-16 days for Cusco, the Sacred Valley, Machu Picchu and Titicaca; 21 days or more to add the Amazon or a long trek like Choquequirao',
  budgetIndicativo:
    'very variable: the country itself is cheap, but Machu Picchu is expensive because of the train ($70-500 each way depending on class) and Amazon lodges start at $300-400 for three nights',
  stileViaggio: ['trekking', 'Inca culture', 'Amazon', 'high altitude'],
  scheda: {
    documenti:
      'Passport valid for at least 6 months on arrival. No visa for tourist stays for EU, UK and US citizens (for Italians, up to 90 days out of 183): the days granted are the ones recorded on entry.',
    valuta: 'Nuevo sol (PEN). You exchange at the airport, at banks or at authorized casas de cambio; US dollars are accepted in many tourist settings.',
    pagamenti:
      "Cards are accepted in Lima, Cusco and tourist businesses, much less in markets, on the Titicaca boats and in the villages of the Sacred Valley. Always keep small bills: change for large notes is a recurring problem.",
    connettivita: 'Claro, Movistar, Entel and Bitel, with SIM cards available at the airport on presentation of your passport. Coverage is good in cities and along the tourist circuit, absent at the Amazon lodges and on much of the treks.',
    salute:
      "No vaccinations are required for entry, but yellow fever is recommended for anyone heading into the Amazon and some lodges require it. The real problem, though, is soroche, altitude sickness: Cusco is at 11,200 feet (3,400 meters), Puno at 12,500 (3,800). You need at least two days of acclimatization before any exertion, and it's best to plan the itinerary climbing in altitude by degrees instead of landing in Cusco and leaving right away for a trek.",
    sicurezza:
      'The main risk is theft of personal belongings and documents, now common in every tourist urban center, often by fake taxi drivers, particularly on trips to and from airports and at bus terminals: use only booked taxis or apps. For long-distance buses, choose only the main companies, because fatal accidents involving vehicles in poor condition or unfit drivers are frequent.',
    trasportiInterni:
      'Domestic flights (Lima-Cusco, Lima-Arequipa, Lima or Cusco-Puerto Maldonado, Lima-Iquitos) save whole days and cost little. For overland legs, the cama buses of the better companies are comfortable and safe. Trains serve only the Machu Picchu leg and the tourist Cusco-Puno route.',
    costoVita:
      'Cheap on lodging, food and local transport; the budget concentrates on three items (the train to Machu Picchu, organized treks and Amazon lodges), which alone can be worth more than the rest of the trip combined.',
    lingua: 'Spanish, with Quechua and Aymara widely spoken in the Andes and around Titicaca. English is common only on the tourist circuit.',
    elettricita: '220V, 60Hz, type A and C sockets: European two-pin plugs almost always fit, but a universal adapter is still useful.',
    fusoOrario: 'UTC-5 all year: 7 hours behind Central European Time in summer, 6 in winter.',
    clima:
      "Three countries in one. In the Andes the dry season runs from May to September, with clear days and freezing nights; the rainy season from December to March, with the Inca Trail closing in February for maintenance. On the coast, Lima lives under the garúa, a damp haze that covers it from June to November. In the Amazon it's hot and humid all year, with river levels changing a lot between high water (December-May) and low water (June-November).",
    festivita:
      "Inti Raymi, the festival of the sun, is celebrated in Cusco on June 24 and is the most important event of the year: the city is full and prices skyrocket, so book well ahead. In February, the Virgen de la Candelaria in Puno is one of the biggest festivals on the continent.",
    emergenze: 'Police 105, emergencies 911, dedicated tourist police in the main cities. Foreign embassies are in Lima.',
    primaDiPartire: {
      documento: 'Passport valid for at least 6 months on arrival, plus a return ticket: with less than 6 months you\'ll be refused entry.',
      visto: 'No visa for tourism up to 90 days. Your entry is logged on the digital TAM, which you can check online. UK: normally up to 90 days in 180, maximum 183 days a year.',
      vaccini: 'None required. Recommended: hepatitis A; yellow fever for Amazon areas below 2,300 m; for some travellers hepatitis B, typhoid, rabies.',
      prese: '220 V, 60 Hz (50 Hz in Arequipa): 100-240 V chargers work fine, 110 V-only devices need a converter.',
      pagamenti: 'US dollars are accepted almost everywhere. Change money only at banks or casas de cambio, never on the street, to avoid fake notes.',
      mance: 'There\'s no fixed amount, it depends on how happy you are with the service: 10% of the bill is generally fine.',
      lingua: 'Spanish; Quechua is also spoken inland and Aymara in the south (Puno).',
      frasi: [
        { frase: 'Hola', pronuncia: 'OH-la', significato: 'Hello' },
        { frase: 'Gracias', pronuncia: 'GRAH-see-ahs', significato: 'Thank you' },
        { frase: 'Por favor', pronuncia: 'por fa-VOR', significato: 'Please' },
        { frase: 'Disculpe', pronuncia: 'dees-KOOL-peh', significato: 'Excuse me, sorry' },
        { frase: '¿Cuánto cuesta?', pronuncia: 'KWAN-toh KWES-tah', significato: 'How much is it?' },
      ],
      avvisi: 'https://www.gov.uk/foreign-travel-advice/peru',
    },
    aggiornatoAl: 'September 2026',
  },
  heroImageAlt: 'A lone llama grazes on the Inca terraces of Machu Picchu wrapped in morning mist, Peru',
  heroImage: '/images/peru/machu-picchu-lama-terrazze-riccardo.jpg',
  tripPrincipaleSlug: 'peru-itinerario',
}
