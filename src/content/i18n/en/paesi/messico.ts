import type { Paese } from '@/lib/types'

export const messico: Paese = {
  slug: 'messico',
  nome: 'Mexico',
  continente: 'Nord America',
  titolo: 'Mexico: cenotes, Maya ruins and islands between two coasts',
  descrizione:
    "Thirteen days across the Yucatán and the Riviera Maya: Maya ruins, turquoise cenotes, a seven-color lagoon, a whale shark and nights that end late. It's the itinerary I did, with the stops that work and the ones to rethink: you can copy it as is or use it as a base for your own trip.",
  periodoMigliore: "roughly the dry season, from November to April; it's worth checking the weather for the year before booking",
  durataConsigliata: '10-14 days to cover the Yucatán and the Riviera Maya without rushing too much',
  budgetIndicativo: "I didn't keep a precise count of the budget; costs vary a lot between the inland areas, which are cheap, and the Riviera Maya, where Tulum and Playa del Carmen have almost European prices",
  scheda: {
    documenti:
      "Electronic passport with at least 6 months of remaining validity. No visa for tourism for EU, UK and US citizens: you can stay up to 180 days. At the Cancún and Mexico City airports you go through e-gates and the permit to stay is issued automatically, with no more paper FMM form.",
    valuta: 'Mexican peso (MXN), roughly €1 = 20 MXN. US dollars are accepted in many tourist areas, but almost always at an unfavorable rate: it\'s better to pay in pesos.',
    pagamenti:
      "Better to withdraw or exchange at a bank (you need your passport) than at the street exchange booths in tourist areas, where counterfeit bills circulate. Cards are accepted in tourist places, sometimes with fees of up to 10%. On Holbox there's only one ATM on the island: it's best to arrive with enough cash.",
    connettivita:
      "Telcel SIM available at kiosks and at OXXO or 7-Eleven minimarkets, roughly 150 MXN plus about 200 MXN of top-up; alternatively an eSIM activated before departure. Good coverage along the coast and in the cities, patchier in the Yucatán interior.",
    salute:
      "No mandatory vaccinations. Routine vaccinations plus hepatitis A and typhoid are recommended. Always bottled water, a kit with an anti-diarrheal and a stomach protector for the classic \"traveler's belly\", and a strong repellent for evenings out at the lagoon. Health insurance with repatriation coverage is strongly recommended.",
    sicurezza:
      "Yucatán and Quintana Roo are among the calmest states in the country and on the classic tourist itineraries there are no particular problems. In the capital there are thefts and robberies in crowded places (subway, bus terminals, markets); it's best to avoid the neighborhoods of Tepito and Iztapalapa and, in the urban belt, Ecatepec, Naucalpan and Ciudad Nezahualcóyotl.",
    trasportiInterni:
      "ADO buses are reliable and comfortable and cover all of the Yucatán and the Riviera Maya; tickets can also be bought at the airport by card. For Holbox you take the ferry from Chiquilá (25-30 minutes, departures every half hour from 6:30 to 20:30). For the interior a rental car is handy; for many stops in a few days, a private van with a driver.",
    costoVita: 'Average costs, with big differences between the interior (Valladolid, Mérida, Campeche, very cheap) and the Riviera Maya, where in Tulum and Playa del Carmen prices are now close to European ones.',
    lingua: 'Spanish; in the Yucatán Yucatec Maya is still widely spoken. English is common throughout the Riviera Maya.',
    elettricita: '127V, 60Hz, type A and B sockets (North American standard): travellers from Europe need an adapter.',
    fusoOrario:
      "Watch out for a classic trap: Quintana Roo (Cancún, Tulum, Holbox) is on UTC-5, while Yucatán and Campeche are on UTC-6. On the Holbox-Chichén Itzá-Tulum route you change time zones several times.",
    clima:
      "Hot, humid tropical climate all year, with a dry season roughly from November to April. The hurricane season runs from June to November. The bioluminescence at Punta Mosquito (Holbox) is best seen from May to September, peaking from June to August, depending on the moon phases; sea turtle hatching along the coast runs from April to October.",
    festivita:
      "Between late October and early November the Hanal Pixán is celebrated, the Maya version of the Día de los Muertos, with altars and traditional dinners in several Yucatán communities. It's much less touristy than the celebrations in the capital.",
    emergenze: 'Single number 911. Foreign embassies are in Mexico City, and many countries have consulates in Cancún too.',
    primaDiPartire: {
      documento: 'EU citizens: passport valid at least 6 months on arrival. UK: valid for your stay (180 days advised). Keep your accommodation and onward flight bookings handy.',
      visto: 'No visa for tourism up to 180 days; the border officer sets your length of stay. Quintana Roo (Cancún, Tulum) charges the Visitax, about 285-295 pesos per person (2.5 UMA in 2026), paid online.',
      vaccini: 'None required. Recommended: hepatitis A and B, typhoid and routine vaccines, including measles.',
      prese: '110 V, 60 Hz, US-style flat-pin sockets: bring an adapter, as they\'re hard to find locally.',
      pagamenti: 'Carry just the cash you need for the day plus a credit card, and use cash machines when needed; always ask for a receipt.',
      mance: 'Tip 10-15% in restaurants, bars and food stalls, and a few coins to porters, taxi drivers and cleaning staff.',
      lingua: 'Spanish, plus many indigenous languages such as Nahuatl and Maya.',
      frasi: [
        { frase: 'Hola', pronuncia: 'OH-lah', significato: 'Hello' },
        { frase: 'Gracias', pronuncia: 'GRAH-see-ahs', significato: 'Thank you' },
        { frase: 'Por favor', pronuncia: 'por fah-VOR', significato: 'Please' },
        { frase: 'Disculpe', pronuncia: 'dees-KOOL-peh', significato: 'Excuse me, sorry' },
        { frase: '¿Cuánto cuesta?', pronuncia: 'KWAHN-toh KWEHS-tah', significato: 'How much is it?' },
      ],
      avvisi: 'https://www.gov.uk/foreign-travel-advice/mexico',
    },
    aggiornatoAl: 'September 2026',
  },
  stileViaggio: ['sea', 'nature', 'culture', 'nightlife'],
  heroImageAlt: 'A boat anchored in the shallow, crystal-clear water of Holbox, with the white shore and palm trees on the horizon',
  heroImage: '/images/messico/holbox-barca-acqua-bassa-riccardo.jpg',
  tripPrincipaleSlug: 'messico-beach-life',
}
