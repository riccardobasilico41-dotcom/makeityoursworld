import type { Paese } from '@/lib/types'

export const panama: Paese = {
  slug: 'panama',
  nome: 'Panama',
  continente: 'America Centrale',
  titolo: 'Panama: The Canal, San Blas, Bocas del Toro and Sunrise over Two Oceans',
  descrizione:
    "The easiest country to get around in Central America: you pay in dollars, domestic flights work and the capital is a hub for all of Latin America. In a few hours you go from the skyline of Panama City to the self-governed Guna archipelago of San Blas, from the highland coffees of Boquete to the Caribbean islands of Bocas del Toro.",
  periodoMigliore:
    "mid-December to mid-April, the dry season; Bocas del Toro has a microclimate of its own, often sunny even in September-October",
  durataConsigliata: '10-14 days to combine the capital, the Caribbean (San Blas or Bocas) and the Boquete highlands',
  budgetIndicativo:
    "average costs for the region, higher in San Blas because of logistics: 4x4 transfer + boat $40-60 each way, nights in a cabaña on the islands $60-150 per person with meals included",
  scheda: {
    documenti:
      "Passport valid for at least 3 months on arrival (6 is safer); no visa for tourist stays for many nationalities, the EU, UK and US included (Italian citizens: up to 90 days); check the limit for yours. On entry you may be asked for an onward ticket out of the country and proof of sufficient funds.",
    valuta:
      "The balboa (PAB) is pegged 1:1 to the US dollar and exists only as coins: in practice you pay in American banknotes. For currency it's the simplest country in the region: you arrive with dollars and don't need to exchange anything.",
    pagamenti:
      "Cards are accepted almost everywhere in the city. Cash remains indispensable in rural areas, in markets and above all in San Blas, where there are no ATMs or electronic payments. ATMs are widespread but you sometimes find them out of service and with high fees.",
    connettivita:
      "Main operators are +Móvil (formerly Cable & Wireless) and Tigo, with good urban coverage and along the main roads; weak or no signal in San Blas and some areas of Bocas del Toro. eSIMs are easy to find.",
    salute:
      "No vaccinations required for entry, except yellow fever for those coming from at-risk countries; vaccination is however recommended for anyone heading toward the Darién. In Panama City tap water is usually drinkable (an exception in the region), but that doesn't hold for the whole country.",
    sicurezza:
      "The US State Department rates Panama at level 2 (\"exercise increased caution,\" updated August 2026). Crime is concentrated in specific neighborhoods of the capital, El Chorrillo and parts of Calidonia, while the tourist areas (Casco Viejo, El Cangrejo, Punta Pacifica) have a police presence and low incidence. The Darién, on the border with Colombia, is to be avoided entirely. Demonstrations are frequent: better to stay away from them.",
    trasportiInterni:
      "Panama City has an efficient metro at token prices (about 0.35 USD a ride with a rechargeable card), taxis at 3-8 USD each way and widespread Uber. For long distances domestic flights (Air Panama) to Bocas del Toro and David are the fastest way; long-distance buses leave from the Albrook terminal.",
    costoVita:
      "Average costs for the region, higher in San Blas because of logistics: the 4x4 transfer plus boat is worth 40-60 USD each way and the cabañas on the islands 60-150 USD per person per night, meals included.",
    lingua: 'Spanish; English is fairly widespread in tourist and business settings, a legacy of the US presence tied to the canal.',
    elettricita: '110V, 60Hz, type A and B sockets (North American standard): travellers from Europe need an adapter.',
    fusoOrario: 'UTC-5 all year, no daylight saving time: 6 hours behind Central European Time, 7 when Europe is on summer time.',
    clima:
      "Dry season from mid-December to mid-April, the best window for the capital, San Blas and the highlands. Bocas del Toro is a story of its own, with a Caribbean microclimate in which September-October and February-March are often the sunniest periods: planning the archipelago by the calendar of the rest of the country is one of the most common mistakes.",
    festivita:
      "Carnival (February or March, depending on the year) is the most heartfelt celebration in the country and in practice shuts Panama down for four days, with Las Tablas as the epicenter. In November the fiestas patrias cluster together, with several holidays close together.",
    emergenze: 'Single number 911. Foreign embassies are in Panama City.',
    primaDiPartire: {
      documento: 'EU citizens: passport valid 3 months on arrival. UK: 6 months after you leave, plus a blank page. Carry a return or onward ticket.',
      visto: 'No visa for tourism up to 90 days, with no extensions. Fill in the online customs declaration before arrival. UK: you may need to show US$1,000 or a credit card.',
      vaccini: 'Yellow fever certificate if arriving from a risk country; vaccine advised for Darién and areas east of the Canal. Hepatitis A and B and typhoid recommended.',
      prese: '110 V with US-style sockets: UK and European plugs need an adapter.',
      sim: 'Four networks (Tigo, Digicel, Claro, Movistar): excellent coverage in cities and tourist areas, poor or none in remote ones.',
      pagamenti: 'The currency in use is the US dollar: bring $20 and $50 notes, as changing euros or pounds is hard. Cards accepted almost everywhere, ATMs in main towns.',
      lingua: 'Spanish; English is understood but not widely spoken, especially outside the capital.',
      frasi: [
        { frase: 'Hola', pronuncia: 'OH-lah', significato: 'Hello' },
        { frase: 'Gracias', pronuncia: 'GRAH-see-ahs', significato: 'Thank you' },
        { frase: 'Por favor', pronuncia: 'por fah-VOR', significato: 'Please' },
        { frase: 'Disculpe', pronuncia: 'dees-KOOL-peh', significato: 'Excuse me, sorry' },
        { frase: '¿Cuánto cuesta?', pronuncia: 'KWAHN-toh KWEHS-tah', significato: 'How much is it?' },
      ],
      avvisi: 'https://www.gov.uk/foreign-travel-advice/panama',
    },
    aggiornatoAl: 'September 2026',
  },
  stileViaggio: ['sea', 'islands', 'nature', 'city'],
  heroImageAlt: "Palm-covered islet surrounded by turquoise sea in the San Blas archipelago, Panama",
  heroImage: '/images/panama/panama-paese.jpg',
  tripPrincipaleSlug: 'centro-america-itinerario',
}
