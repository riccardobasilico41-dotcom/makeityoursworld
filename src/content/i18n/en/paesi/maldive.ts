import type { Paese } from '@/lib/types'

export const maldive: Paese = {
  slug: 'maldive',
  nome: 'Maldives',
  continente: 'Asia',
  titolo: 'The Maldives: local islands, resorts and the big animals of the Indian Ocean',
  descrizione:
    "Twenty-six atolls and about 1,200 coral islands in the Indian Ocean, among the best seas in the world for seeing manta rays, whale sharks, hammerhead sharks and turtles even with just a mask and fins. Since 2009 you can also sleep on inhabited islands, in village guesthouses, spending a fraction of what a resort costs. The guide explains how to combine the two, which atoll to pick in which season and how to organize it all.",
  periodoMigliore:
    'December to April for dry weather and visibility; August to October for the mantas of Hanifaru Bay (Baa Atoll); whale sharks in South Ari all year',
  durataConsigliata: '8-14 days, a week on a liveaboard for divers',
  budgetIndicativo:
    '€80-150 a day per person on the local islands, €200-400 combining a local island and a resort, from €400 up for resort only; intercontinental flights not included',
  scheda: {
    documenti:
      'Passport valid for at least 6 months. Free 30-day tourist visa on arrival, with a return ticket, accommodation booking and sufficient funds. The online IMUGA declaration (Traveller Declaration) is mandatory within 96 hours before arrival (since August 15, 2024 it is no longer needed for departure). It is forbidden to import alcohol, pork, drugs, pornographic material and religious objects meant for display. Check your government\'s travel advice for the Maldives before leaving (e.g. GOV.UK, travel.state.gov).',
    valuta:
      'Maldivian rufiyaa (MVR), about 15.4 to the dollar. The US dollar is accepted everywhere in tourism, but only bills in good condition and printed from 2013 onward.',
    pagamenti:
      'Cards are used in resorts, in the hotels of Malé and Hulhumalé and in many guesthouses, often with a 3-5% fee. Cash for ferries, small operators, tips and island shops. ATMs in Malé, Hulhumalé and on the bigger islands. On your stay you pay a green tax ($6 per person per night in guesthouses, $12 in resorts and on safari boats), 17% TGST and usually 10% service.',
    connettivita:
      'Dhiraagu and Ooredoo, tourist SIMs at the airport. Good 4G on inhabited islands and in resorts; wifi in almost all guesthouses.',
    salute:
      'No mandatory vaccinations, except yellow fever for those arriving from at-risk countries. There is dengue on the inhabited islands: you need repellent. The sun is very strong: better to wear lycra and mineral sunscreen. Outside Malé, health facilities are limited and hyperbaric chambers are few, so health insurance that covers diving and evacuation is essential.',
    sicurezza:
      "For tourists it's a quiet country, with low crime on the islands and in resorts. In Malé there may be political demonstrations: better to keep your distance. The real risk is in the water: currents in the channels (kandu) between atolls and ocean can be stronger than a good swimmer, and boats move fast in the lagoons. Laws are strict on drugs, alcohol outside authorized places and behavior considered offensive to Islam.",
    trasportiInterni:
      'Shared speedboats for the islands near Malé ($25-70 each way depending on distance); slow, cheap MTCC public ferries ($2-6), with infrequent departures on the long routes and no service on Fridays; Trans Maldivian Airways seaplanes for the far-off resorts, daytime only ($500-1,200 round trip); Maldivian and Manta Air domestic flights to Baa, South Ari, Laamu, Fuvahmulah and Addu, followed by a boat.',
    costoVita:
      'On two levels. On the local islands a guesthouse costs $60-150 a night with breakfast, a meal $8-20, an excursion $40-130. In resorts prices start at $300-400 a night, with meals and activities expensive.',
    lingua: 'Dhivehi; English is spoken everywhere in tourism.',
    elettricita: '230V, 50Hz, type G (British) and sometimes D sockets: you need an adapter.',
    fusoOrario:
      'UTC+5: 3 hours ahead of Central European Time in summer, 4 in winter. Some resorts use an "island time" shifted by one hour.',
    clima:
      'Tropical, 27-31 °C all year, water at 27-29 °C. Northeast monsoon (Iruvai, December to April): dry, calm sea, excellent visibility. Southwest monsoon (Hulhangu, May to November): more wind, waves and heavy showers, alternating with sunny days, with the peak between June and July.',
    festivita:
      'Friday is the day off: shops close in the middle of the day for prayer and there are no ferries on the long routes. During Ramadan (in 2027 roughly from February 8 to March 8, with the end-of-fast feast on the 9th or 10th) many places on the local islands close during the day. Independence Day is July 26.',
    emergenze:
      "Police 119, ambulance 102, coast guard 191. Few countries have a resident embassy in the Maldives: many, Italy included, cover it from Colombo (Sri Lanka). Before leaving, register your trip with your government's traveller registration service if it has one.",
    primaDiPartire: {
      documento: 'An e-passport is required, valid 30 days beyond your return (UK: 1 month after arrival); 6 months is safer if you have connecting flights.',
      visto: '30-day tourist visa on arrival, extendable to 90; you need a confirmed hotel booking. Complete the free IMUGA declaration online within 96 hours of arrival.',
      vaccini: 'None required, except yellow fever if arriving from a risk area (including layovers over 12 hours). Recommended: hepatitis A and B, typhoid; for some, rabies.',
      pagamenti: 'Bring US dollars; euros are accepted in resorts and hotels. Visa and Mastercard are the most widely used cards.',
      lingua: 'Dhivehi; English and Arabic are also commonly spoken.',
      frasi: [
        { frase: 'Assalaamu alaikum', pronuncia: 'as-sa-LAH-moo a-LAY-koom', significato: 'Hello (literally: peace be upon you)' },
        { frase: 'Shukuriyya', pronuncia: 'shoo-koo-REE-ya', significato: 'Thank you' },
        { frase: 'Ma\'aaf kurey', pronuncia: 'mah-AHF koo-RAY', significato: 'Excuse me, sorry' },
        { frase: 'Mi kihaa vareh agu?', pronuncia: 'mee kee-HAA va-reh AH-goo', significato: 'How much is this?' },
        { frase: 'Barabaru', pronuncia: 'ba-ra-BAH-roo', significato: 'Fine, all good' },
      ],
      avvisi: 'https://www.gov.uk/foreign-travel-advice/maldives',
    },
    aggiornatoAl: 'October 2026',
  },
  stileViaggio: ['mare', 'snorkeling', 'immersioni', 'isole locali', 'resort'],
  heroImage: '/images/maldive/guriadhoo-atollo-aereo.jpg',
  heroImageAlt: 'A coral island in the Maldives seen from above, with the turquoise lagoon and the reef dropping into the blue',
  tripPrincipaleSlug: 'maldive-guida',
}
