import type { Paese } from '@/lib/types'

export const giappone: Paese = {
  slug: 'giappone',
  nome: 'Japan',
  continente: 'Asia',
  titolo: 'Japan in 12 Days: Tokyo, Mount Fuji, Kyoto, Hiroshima, Osaka and Chasing the Sakura',
  descrizione:
    "A classic loop from Tokyo to Kyoto, Hiroshima, Osaka and Nara in a little over a week and a half, hunting for cherry blossoms between Chidorigafuchi and Shinjuku Gyoen, with the Golden Pavilion, the torii of Fushimi Inari, the floating torii of Miyajima and the sacred deer of Nara.",
  periodoMigliore: 'early April, for the cherry blossoms (sakura), although the real peak is often late March',
  durataConsigliata: '11-12 days',
  budgetIndicativo: 'about €600-750 for the whole stay on the ground, excluding flights and the JR Pass',
  scheda: {
    documenti:
      "A passport valid for the whole length of the stay, intact and clearly legible: a damaged document can cause problems at immigration control. No visa for tourism up to 90 days; a return or onward ticket out of the country is required. It's a good idea to register on Visit Japan Web before leaving, to get the immigration and customs QR codes and skip the lines. The JESTA system, which is often talked about, is not yet in force: the launch is announced for fiscal year 2028.",
    valuta: "Japanese yen (JPY), approximate rate €1 = 175 yen (December 2026 rate). It's a good idea to exchange some cash before leaving.",
    pagamenti:
      "Cards are increasingly accepted, but Japan is still a country where you need cash: many small restaurants, temples and markets don't take cards. The most reliable ATMs for foreign cards are those at 7-Eleven and post offices. A rechargeable IC card (Suica or Pasmo) is useful for metro, buses and konbini: it costs 2,000 yen, of which 500 is a refundable deposit.",
    connettivita:
      "The classic options are a tourist data SIM, a pocket wifi to pick up at the airport or an eSIM activated before leaving. Note: most tourist SIMs offer data only, with no number for calls. Public wifi is common in stations, konbini and cafés.",
    salute:
      "No vaccinations required and very high health standards. Health insurance is still recommended, because without coverage care is very expensive.",
    sicurezza:
      "Among the safest countries in the world: petty crime is almost nonexistent. The real risks are natural (earthquakes and typhoons), and it helps to install an alert app (like Safety Tips, in English) and knowing where the emergency exits of your accommodation are.",
    trasportiInterni:
      "The JR Pass only pays off if you make several long Shinkansen trips: it covers the Hikari and Sakura but not the faster Nozomi and Mizuho. It has to be activated with your passport, so allow for queues at the counter. On the days you change city, the lifesaver is takkyubin, the service that ships luggage from one hotel to another, bookable at the hotel or at 7-Eleven the evening before.",
    costoVita: 'Roughly €600-750 for twelve days on the ground, excluding flights and the JR Pass, with big variations depending on the restaurants you choose.',
    lingua:
      "Japanese; English is limited outside the big cities and tourist hubs. Google Translate with an offline dictionary and Google Lens for handwritten menus are practically indispensable.",
    elettricita:
      "100V, type A and B sockets (North American standard): you need an adapter. The frequency changes in the middle of the country (50Hz in the east, in Tokyo; 60Hz in the west, in Osaka and Kyoto), but for normal chargers it's irrelevant.",
    fusoOrario: 'UTC+9: 7 hours ahead of Central European Time in summer, 8 in winter.',
    clima:
      "In Tokyo the sakura bloom usually peaks between late March and early April, with about a week's delay in the areas farther north or at altitude (the Chureito Pagoda near Fuji, for example). Summer is very hot and humid, with the typhoon season between August and September; the autumn of momiji, the red foliage, is the other great season to photograph.",
    festivita:
      "Three periods to avoid or to book months in advance, because the whole country is on the move and prices explode: Golden Week (late April-early May), Obon (mid-August) and New Year.",
    emergenze: 'Police 110, ambulance and fire department 119. Most embassies are in Tokyo, and several countries have a consulate in Osaka.',
    primaDiPartire: {
      documento: 'Passport valid for your whole stay, undamaged and legible: no extra validity is required. You need a return ticket.',
      visto: 'EU citizens: no visa for tourism up to 90 days in any 180. UK: visa on arrival for up to 90 days, extendable in Japan.',
      vaccini: 'None required. Recommended: routine jabs and hepatitis A; hepatitis B and Japanese encephalitis depending on your trip.',
      prese: '100V, sockets with two flat parallel pins (US-style): UK and European plugs need an adapter.',
      sim: 'Data SIMs at airports and big electronics stores, or an eSIM or pocket wifi. Your phone must be unlocked.',
      pagamenti: 'Credit cards are accepted, some debit or prepaid cards are not. Many places take cash only. For foreign cards use 7-Eleven and post office ATMs.',
      mance: 'Tipping is not done: bars, restaurants, taxis and hotels don\'t expect it.',
      lingua: 'Japanese.',
      frasi: [
        { frase: 'Konnichiwa', pronuncia: 'kon-nee-chee-WAH', significato: 'Hello' },
        { frase: 'Arigatō gozaimasu', pronuncia: 'ah-ree-GAH-toh go-ZAI-mass', significato: 'Thank you very much' },
        { frase: 'Onegaishimasu', pronuncia: 'oh-neh-guy-shee-MASS', significato: 'Please' },
        { frase: 'Sumimasen', pronuncia: 'soo-mee-mah-SEN', significato: 'Excuse me, sorry' },
        { frase: 'Ikura desu ka?', pronuncia: 'ee-KOO-rah DESS-kah', significato: 'How much is it?' },
      ],
      avvisi: 'https://www.gov.uk/foreign-travel-advice/japan',
    },
    aggiornatoAl: 'September 2026',
  },
  stileViaggio: ['on the road', 'cultura', 'cibo', 'sakura'],
  heroImageAlt: 'The Miyajima torii backlit at sunset, with the mountains and golden clouds, Japan',
  heroImage: '/images/giappone/miyajima-torii-tramonto-riccardo.jpg',
  tripPrincipaleSlug: 'giappone-itinerario',
}
