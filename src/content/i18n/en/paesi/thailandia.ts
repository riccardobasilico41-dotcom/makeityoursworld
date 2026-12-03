import type { Paese } from '@/lib/types'

export const thailandia: Paese = {
  slug: 'thailandia',
  nome: 'Thailand',
  continente: 'Asia',
  titolo: 'Thailand: from Bangkok to the southern sea, with Chiang Mai, Phuket and the Similan Islands',
  descrizione:
    "Several trips made over the years, told together: an organized 11-day loop from Bangkok to Hua Hin, Khao Sok, Krabi and Koh Phi Phi, plus repeated visits to Bangkok and separate trips to Chiang Mai and to the islands of the Andaman Sea.",
  periodoMigliore: 'November-April for the Andaman Sea (Phuket, Krabi, Phi Phi, Similan), seasons out of sync with the Gulf of Thailand',
  durataConsigliata: '11 days for the main loop, plus the extra stops',
  budgetIndicativo: 'varies by area and season',
  scheda: {
    documenti:
      "Passport with at least 6 months of remaining validity. A recent change: from September 15, 2026 the visa exemption for Italian citizens, and for many other nationalities (check yours), is back to 30 days per entry, after the period in which it had been extended to 60. The Thailand Digital Arrival Card (TDAC) is also mandatory, to be filled in online within the 72 hours before arrival and shown at the border. Proof of funds may be requested: 20,000 THB per person, 40,000 per family.",
    valuta: 'Thai baht (THB), about €1 = 37 THB at the December 2026 rate.',
    pagamenti:
      "ATMs are everywhere, but almost all Thai banks charge a flat fee of about 220 THB (roughly €6) on every withdrawal with a foreign card: it is best to withdraw rarely and in large amounts. 7-Elevens, open 24 hours and everywhere, serve for almost everything, but by law alcohol is sold from 11 a.m. to midnight (since 29 May 2026).",
    connettivita:
      "Three main operators: AIS, Dtac and True Move, with booths at international airports. The SIM must be registered in the name of a natural person, so you need your passport. Excellent coverage everywhere, islands included.",
    salute:
      "No mandatory vaccinations. Hepatitis A and typhoid are recommended; dengue is present all year, so always carry repellent. Bottled water. Private clinics in tourist areas are of good quality but expensive: health insurance is necessary.",
    sicurezza:
      "A calm country for travelers. The most common problems are commercial: gem scams, scooter and jet ski rentals with damage disputed on return (it is best to photograph the vehicle before leaving and never leave your passport as a deposit), tuk tuks that take you to affiliated shops. Scooter accidents remain the leading cause of injury among tourists.",
    trasportiInterni:
      "Cheap and frequent domestic flights (Bangkok has two airports, Suvarnabhumi/BKK and Don Mueang/DMK, and low-cost flights often use the latter: watch which one), night trains, long-distance buses and ferries to the islands. In the city Grab is the standard for taxis and moto-taxis. By law an organized group must be accompanied by an authorized local guide.",
    costoVita: 'Very cheap for accommodation and street food, with costs that rise a lot on the most touristy islands in high season.',
    lingua: 'Thai; English is widespread in tourist areas, much less in rural areas. The Line app is more used than WhatsApp to communicate with operators and local guides.',
    elettricita: '220V, 50Hz, hybrid sockets that accept type A, B and C plugs: European two-pin plugs (type C) almost always fit without an adapter.',
    fusoOrario: 'UTC+7: 5 hours ahead of Central European Time in summer, 6 in winter.',
    clima:
      "The two coasts have out-of-sync seasons, and it is the first thing to know before choosing where to go: the Andaman Sea (Phuket, Krabi, Phi Phi, Similan) is at its best between November and April, while the Gulf of Thailand (Samui, Phangan, Tao) does well between January-April and July-September. In practice, when it rains on one coast the other is often sunny. The Similan marine park closes from mid-May to mid-October.",
    festivita:
      "Songkran, the Thai New Year (April 13-15), turns the country into a big water fight: wonderful but chaotic, with many services closed. Loi Krathong (November, variable date) is the festival of lanterns and baskets on the water. The Full Moon Party on Koh Phangan, on the other hand, follows the lunar calendar, with dates published a year in advance.",
    emergenze: 'Police 191, tourist police 1155 (speaks English), ambulance 1669. Foreign embassies are in Bangkok.',
    primaDiPartire: {
      documento: 'Passport valid for at least 6 months from entry, in good condition, with two blank pages: a damaged passport can get you refused entry.',
      visto: 'Visa-free for tourism up to 30 days (from 15 September 2026), extendable by 30 days locally. You need onward travel and the online TDAC within 72 hours of arrival.',
      vaccini: 'None required, except yellow fever if arriving from a risk country. Recommended: hepatitis A and B, typhoid; for some, Japanese encephalitis and rabies.',
      prese: '220 V; sockets take European type C and F plugs, so EU plugs fit. UK type G plugs need an adapter.',
      sim: 'Buy a local SIM or pocket Wi-Fi on arrival; 3G and 4G coverage is good in cities and most rural areas.',
      pagamenti: 'Card cloning is common, even in shopping centres, so watch your card. At entry you may be asked for cash funds: 20,000 THB per person (UK citizens: 10,000).',
      lingua: 'Thai. English is only partly spoken, in Bangkok and the main tourist areas.',
      frasi: [
        { frase: 'Sawatdee khrap / kha', pronuncia: 'sa-wat-DEE krap / kah', significato: 'Hello (khrap if you are a man, kha if you are a woman)' },
        { frase: 'Khop khun khrap / kha', pronuncia: 'kop-KOON krap / kah', significato: 'Thank you' },
        { frase: 'Kho thot', pronuncia: 'kor-TOHT', significato: 'Excuse me, sorry' },
        { frase: 'Tao rai?', pronuncia: 'tow-RAI', significato: 'How much is it?' },
        { frase: 'Mai pen rai', pronuncia: 'my-pen-RAI', significato: 'Never mind, no problem' },
      ],
      avvisi: 'https://www.gov.uk/foreign-travel-advice/thailand',
    },
    aggiornatoAl: 'September 2026',
  },
  stileViaggio: ['sea', 'jungle', 'food', 'islands'],
  heroImageAlt: 'A longtail boat in a turquoise bay among the limestone sea stacks of southern Thailand',
  heroImage: '/images/copertine/thailandia-phi-phi-long-tail.jpg',
  tripPrincipaleSlug: 'thailandia',
}
