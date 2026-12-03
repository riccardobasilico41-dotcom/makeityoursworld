import type { Paese } from '@/lib/types'

export const costaRica: Paese = {
  slug: 'costa-rica',
  nome: 'Costa Rica',
  continente: 'America Centrale',
  titolo: "Costa Rica in 13 Days: From the Caribbean to the Pacific, Among Sloths, Volcanoes and Whales",
  descrizione:
    "Thirteen days crossing the country from one coast to the other, from the Caribbean Sea to the Pacific: rainforests, volcanic lava canyons, the Monteverde cloud forest and beaches where you can spot whales. Maybe the densest trip among the ones I tell about here.",
  periodoMigliore: "tropical climate all year; November is fine in general, less so for whales at Uvita (January-March or July-October is better)",
  durataConsigliata: "13 days, 12 nights",
  budgetIndicativo: "about €250 each in extra activities, on top of flights and accommodation",
  scheda: {
    documenti:
      "Passport with at least 90 days of remaining validity from entry (6 months is safer). No visa for tourism up to 180 days for EU, UK and US citizens. The onward ticket out of the country is an entry requirement and they always check it at the airport: book it before boarding.",
    valuta:
      "Costa Rican colón (CRC), about 480 CRC to the euro at the December 2026 rate. The US dollar works as a parallel currency and is accepted almost everywhere. Banks exchange euros but at poor rates: it's better to arrive with dollars or withdraw on the spot.",
    pagamenti:
      "Cards are accepted in tourist areas, often with high fees. Exchange only at banks or authorized offices: in tourist centers, on the street, there are offers with \"better\" rates that end up as counterfeit bills. At restaurants the tip is already included (10%); for tour guides figure $5-10 per person, for the driver who follows the whole trip about $25 each at the end of the trip.",
    connettivita:
      "Kölbi (from the national electricity company ICE) has the best coverage, about 95% of the territory, with widespread 4G and 5G in the cities; Claro holds up better in some rural areas. A prepaid SIM requires a passport and cash, preferably in colones. A 5 GB SIM costs about $5.",
    salute:
      "No mandatory vaccinations except yellow fever for those arriving from at-risk countries. Outside the main facilities, bottled water is best; high-protection mosquito repellent and sunscreen should be brought from home (sunscreen is very expensive on site). Health insurance recommended.",
    sicurezza:
      "Sticking to tourist itineraries the country is calm; the main destinations (Guanacaste, Manuel Antonio, La Fortuna, Monteverde) are considered safe. San José requires care in the evening, especially for women on their own: it's better to go out with company or by Uber and avoid the center after sunset, while the neighborhoods of Barrio Escalante and La California remain lively and safe. Same caution in Puerto Viejo at night. It's best to always use authorized transport and guides.",
    trasportiInterni:
      "Private van with a driver for those who want to cover many stops; public buses are cheap and widespread, but slow; domestic flights between San José, Liberia and the other destinations to save hours on the road. In town, and for the airport-center transfer, Uber costs about a third less than taxis and is safer because you check the license plate in advance. Official taxis are red with a triangle on the roof, airport ones are orange.",
    costoVita:
      "It's the most expensive country in mainland Central America. Activities cost a lot (a day of rafting or ziplining runs $60 to $120 per person), and those traveling with an organized tour should budget €350-500 in total extras.",
    lingua: "Spanish; English is widely spoken throughout the tourism sector.",
    elettricita: "120V, 60Hz, type A and B sockets (North American standard): European plugs need an adapter.",
    fusoOrario: "UTC-6 all year, no daylight saving time: 8 hours behind Central European Time in summer, 7 in winter.",
    clima:
      "Dry season from December to April on the highlands and Pacific coast, the best time for trekking and outdoor activities. From June to November tropical storms arrive, with flooding, landslides and disrupted transport. The Caribbean coast follows its own cycle and can see rain in any month. For whales at Uvita the best windows are January-March and July-October.",
    festivita: "The weeks around Christmas and Semana Santa are the domestic peak periods, with higher prices and full accommodation: book well in advance.",
    emergenze: "Single emergency number 911. Most embassies are in San José.",
    primaDiPartire: {
      documento: 'EU citizens: passport in good condition, valid 90 days on arrival, plus a return ticket. UK: valid until at least the day after you leave.',
      visto: 'No visa for tourism up to 180 days; the officer on arrival decides the exact length.',
      vaccini: 'Yellow fever certificate (from 9 months) only if arriving from a risk country. Hepatitis A and B recommended; typhoid for rural areas or longer stays.',
      prese: '110-120 V, type A and B sockets as in the US: UK and European plugs need an adapter.',
      pagamenti: 'Cards for hotels, restaurants and tours, ATMs easy to find; cash for taxis, small vendors and rural areas. US dollars are widely accepted.',
      mance: 'Restaurant bills already include a 10% service charge; anything extra is welcome but optional.',
      lingua: 'Spanish; English is widely spoken in tourist areas.',
      frasi: [
        { frase: 'Hola', pronuncia: 'OH-lah', significato: 'Hello' },
        { frase: 'Gracias', pronuncia: 'GRAH-see-ahs', significato: 'Thank you' },
        { frase: 'Por favor', pronuncia: 'por fah-VOR', significato: 'Please' },
        { frase: 'Disculpe', pronuncia: 'dees-KOOL-peh', significato: 'Excuse me, sorry' },
        { frase: '¿Cuánto cuesta?', pronuncia: 'KWAHN-toh KWEHS-tah', significato: 'How much is it?' },
      ],
      avvisi: 'https://www.gov.uk/foreign-travel-advice/costa-rica',
    },
    aggiornatoAl: "September 2026",
  },
  stileViaggio: ['jungle', 'volcanoes', 'pura vida', 'nature'],
  heroImageAlt: "The Arenal volcano surrounded by rainforest, Costa Rica",
  heroImage: '/images/copertine/costa-rica-vulcano-arenal.jpg',
  tripPrincipaleSlug: 'costa-rica-itinerario',
}
