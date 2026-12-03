import type { Paese } from '@/lib/types'

export const filippine: Paese = {
  slug: 'filippine',
  nome: 'Philippines',
  continente: 'Asia',
  titolo: 'The Philippines: Palawan, the Visayas and Siargao',
  descrizione:
    "Seven thousand islands: the limestone lagoons of El Nido, the lakes and wrecks of Coron, the sardines and turtles of Moalboal, the Chocolate Hills of Bohol and the waves of Siargao. It's a trip of sea, boats and short flights, to be planned with the typhoon season in mind.",
  periodoMigliore: 'December to May, with January to April as the driest window',
  durataConsigliata: '2-3 weeks',
  budgetIndicativo:
    "roughly €60-110 a day per person at mid-range, excluding international flights; domestic flights and boat excursions are the items that weigh the most",
  scheda: {
    documenti:
      "Passport with at least 6 months of remaining validity. EU, UK and US citizens enter visa-free for tourism for up to 30 days, extendable at the Bureau of Immigration offices; you need an onward ticket out of the country within the permitted period, which airlines check at boarding. Registration on the official eTravel portal (etravel.gov.ph) is mandatory and free, must be done within 72 hours before arrival and gives you a QR code to show at the airport: watch out for sites that charge for it.",
    valuta:
      "Philippine peso (PHP), about 69 pesos to the euro at the December 2026 rate.",
    pagamenti:
      "Cards are accepted in hotels, city restaurants and resorts; GCash and Maya are hugely popular among Filipinos. On the islands cash is essential, for boat excursions, tricycles and environmental fees: in El Nido, Coron and Siargao ATMs are few, sometimes empty, and charge fees of 250-500 PHP per withdrawal. It's best to arrive in Palawan and Siargao already carrying cash.",
    connettivita:
      "Smart, Globe and DITO SIMs at the airport, with your passport (registration is mandatory); tourist eSIMs are common. Good coverage in cities, weak or absent on many islands and on boats.",
    salute:
      "Coming from Europe or North America no vaccinations are mandatory; hepatitis A and typhoid are recommended. Dengue is present all year, more in the rainy season: repellent and long sleeves at dusk. Bottled water only. Health insurance with repatriation is essential, specific coverage for divers.",
    sicurezza:
      "The tourist destinations of Palawan, the Visayas and Siargao can be visited with normal caution. Government travel advice (GOV.UK, travel.state.gov and others) warns against the western and central areas of Mindanao and the Sulu archipelago because of terrorism and kidnappings; in Manila watch out for pickpockets and scams. The most concrete risk is natural: typhoons from June to November, earthquakes and active volcanoes. With rough seas boats stop, and during alerts the coast guard suspends departures.",
    trasportiInterni:
      "Domestic flights with Cebu Pacific, Philippine Airlines and Cebgo (formerly AirSwift, which since 29 March 2026 flies to El Nido from Clark, no longer from Manila) between Manila, Clark, Cebu, Puerto Princesa, Busuanga (Coron), Tagbilaran (Bohol) and Siargao; baggage is often paid separately. OceanJet fast ferries between Cebu and Bohol, fast craft between El Nido and Coron. Vans between Puerto Princesa and El Nido, Ceres buses in Cebu, tricycles and scooters on the islands. In Manila, Grab for cars and taxis.",
    costoVita:
      "Low for local food and land transport (a meal in a carinderia costs €2-4), medium for lodging and tourist restaurants, which in El Nido and Siargao have gone up a lot. Boat excursions cost €20-40 per person, plus environmental fees.",
    lingua: "Filipino (Tagalog) and English, both official: English is spoken almost everywhere. In the Visayas they speak Cebuano.",
    elettricita: "220V, 60Hz, type A, B and C sockets: you need an adapter for European three-pin plugs and often for the two-pin ones too.",
    fusoOrario: "UTC+8 all year: 7 hours ahead of Central European Time in winter, 6 in summer.",
    clima:
      "Tropical. Dry season (amihan) from December to May, hot from March to May; rainy season (habagat) from June to November, with typhoons more frequent between August and October, especially in Luzon and the eastern Visayas. Sea at 27-30 °C all year.",
    festivita:
      "Holy Week (Easter) and the Christmas-New Year period fill flights, ferries and resorts: it's best to book months ahead. In January there are the Sinulog in Cebu and the Ati-Atihan in Kalibo.",
    emergenze: "Single number 911. Most embassies are in Manila.",
    primaDiPartire: {
      documento: 'Passport with at least 6 months\' validity from arrival, plus a return or onward ticket.',
      visto: 'No visa for up to 30 days, extendable in the country. Free eTravel registration within 72 hours before arrival is required, with a QR code. UK: same rules.',
      vaccini: 'Yellow fever certificate required from age 1 if arriving from a risk country, even in transit. Recommended: hepatitis A and B, typhoid. Malaria in Palawan and Mindanao.',
      prese: '220V, 60Hz, type A and B sockets with flat pins: UK and European plugs need an adapter.',
      sim: 'Smart or Globe SIMs must be registered with your passport; eSIMs are available for data on arrival.',
      pagamenti: 'Cards are common in big cities, elsewhere it\'s mostly cash. Plenty of ATMs in cities, few in rural areas: carry cash for the islands.',
      lingua: 'Filipino and English, both official.',
      frasi: [
        { frase: 'Magandang araw', pronuncia: 'mah-gahn-DAHNG ah-ROW', significato: 'Good day' },
        { frase: 'Salamat', pronuncia: 'sah-LAH-maht', significato: 'Thank you' },
        { frase: 'Pakiusap', pronuncia: 'pah-kee-OO-sahp', significato: 'Please' },
        { frase: 'Pasensya na', pronuncia: 'pah-SEN-shah nah', significato: 'Sorry, excuse me' },
        { frase: 'Magkano po?', pronuncia: 'mahg-KAH-noh poh', significato: 'How much is it?' },
      ],
      avvisi: 'https://www.gov.uk/foreign-travel-advice/philippines',
    },
    aggiornatoAl: 'October 2026',
  },
  stileViaggio: ['mare', 'island hopping', 'immersioni', 'snorkeling', 'surf'],
  heroImageAlt: "Limestone islands and turquoise water in the Calamian archipelago, around Coron",
  heroImage: '/images/copertine/filippine-itinerario.jpg',
  tripPrincipaleSlug: 'filippine-itinerario',
}
