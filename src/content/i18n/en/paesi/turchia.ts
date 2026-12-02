import type { Paese } from '@/lib/types'

export const turchia: Paese = {
  slug: 'turchia',
  nome: 'Turkey',
  continente: 'Medio Oriente',
  titolo: 'Turkey: Istanbul, Cappadocia and the Lycian Coast',
  descrizione:
    "Istanbul between two continents, the fairy chimneys of Cappadocia seen from a hot-air balloon, the white pools of Pamukkale, the Greco-Roman cities of Ephesus and Aphrodisias and the turquoise sea of the Lycian coast between Fethiye, Kaş and Antalya.",
  periodoMigliore: 'April to June and September to October',
  durataConsigliata: '12-16 days',
  budgetIndicativo:
    "roughly €80-130 a day per person at mid-range, flights excluded; the main museums are paid in euros and are expensive (Hagia Sophia €25, Topkapı with harem around €50), the balloon alone costs €180-350",
  scheda: {
    documenti:
      "Citizens of Italy, most EU countries and the UK don't need a visa for tourist stays of up to 90 days in 180; other nationalities should check the rules for theirs. You enter with a passport or, for some EU nationalities (Italians included), an electronic ID card, in both cases with at least 150 days of remaining validity from the date of entry. A paper ID card or one with an extension stamp can cause problems: better to use the passport or the electronic card.",
    valuta:
      "Turkish lira (TRY), with very high inflation: at the end of 2026 roughly over 50 lira to the euro, and local prices change from month to month. State museums, balloons, hotels and many tours have prices directly in euros.",
    pagamenti:
      "Cards are accepted almost everywhere, even in small shops; on public transport you pay with the rechargeable Istanbulkart. Cash in lira for markets, dolmuş, tips and public toilets. At the card terminal it is better to always decline payment in euros (the dynamic conversion is unfavorable) and choose the lira.",
    connettivita:
      "Turkcell, Vodafone and Türk Telekom SIMs are sold at the airport with a passport, at higher prices than in city shops; foreign phones with a local SIM get blocked after 120 days. Tourist eSIMs are the simplest solution. Coverage is good along the coast and in Cappadocia too.",
    salute:
      "No mandatory vaccinations. Private healthcare is good in cities and tourist areas, but without insurance it is expensive: a health insurance policy is recommended. It's best not to drink tap water; in summer it is very hot both on the coast and inland.",
    sicurezza:
      "The tourist areas of Istanbul, Cappadocia, the Aegean and the Mediterranean can be visited with normal caution. Government travel advice (e.g. GOV.UK, travel.state.gov) warns against the areas near the border with Syria and recommends caution at demonstrations and crowded places because of the terrorism risk, present throughout the country. Turkey is a seismic zone. The real risks for tourists are small scams (bars with inflated bills, shoe shiners, taxis) and traffic.",
    trasportiInterni:
      "Cheap domestic flights (Turkish Airlines, AJet, Pegasus, SunExpress) between Istanbul, Kayseri or Nevşehir for Cappadocia, Denizli, Izmir, Dalaman and Antalya. Long-distance buses are comfortable and cheap, even overnight. On the Lycian coast a rental car is essential; the rental company includes the HGS device for tolls. In Istanbul, metro, tram, ferries and BiTaksi.",
    costoVita:
      "Street food and transport cost little; restaurants and hotels in tourist areas are by now at Western European levels; state museum entrances are expensive and in euros.",
    lingua: 'Turkish. English is widespread in tourist areas; on the coast many operators also speak German and Russian.',
    elettricita: '230V, 50Hz, type C and F sockets: European two-pin plugs fit, three-pin ones do not.',
    fusoOrario: 'UTC+3 all year round, with no daylight saving time: 2 hours ahead of Central European Time in winter, 1 hour in summer.',
    clima:
      "Mediterranean on the coast (hot, dry summers, mild and rainy winters), continental in Cappadocia (hot summers, cold winters with snow), humid and changeable in Istanbul.",
    festivita:
      "During Ramadan (roughly from February 8 to March 9, 2027) museums stay open; the two national religious holidays (Ramazan Bayramı and Kurban Bayramı) fill buses, flights and seaside resorts, and everything takes more time.",
    emergenze: 'Single number 112. Foreign embassies are in Ankara; many countries also have consulates in Istanbul and Izmir.',
    primaDiPartire: {
      documento: 'UK: passport valid for at least 150 days after arrival, with a blank page. EU: passport or electronic ID card with at least 5 months\' validity.',
      visto: 'No visa for tourism up to 90 days in any 180. UK: same, with a full British citizen passport.',
      vaccini: 'None required. Recommended: hepatitis A and B, typhoid; rabies for some travellers.',
      lingua: 'Turkish.',
      frasi: [
        { frase: 'Merhaba', pronuncia: 'MEHR-ha-ba', significato: 'Hello' },
        { frase: 'Teşekkür ederim', pronuncia: 'teh-shek-KEWR eh-deh-REEM', significato: 'Thank you' },
        { frase: 'Lütfen', pronuncia: 'LEWT-fen', significato: 'Please' },
        { frase: 'Affedersiniz', pronuncia: 'af-feh-DEHR-see-neez', significato: 'Excuse me, sorry' },
        { frase: 'Ne kadar?', pronuncia: 'neh ka-DAR', significato: 'How much is it?' },
      ],
      avvisi: 'https://www.gov.uk/foreign-travel-advice/turkey',
    },
    aggiornatoAl: 'October 2026',
  },
  stileViaggio: ['city', 'culture', 'archaeology', 'sea', 'road trip'],
  heroImageAlt: 'The tuff valleys of Cappadocia seen from above from a hot-air balloon',
  heroImage: '/images/copertine/turchia-itinerario.jpg',
  tripPrincipaleSlug: 'turchia-itinerario',
}
