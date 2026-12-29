import type { Paese } from '@/lib/types'

export const cina: Paese = {
  slug: 'cina',
  nome: 'China',
  continente: 'Asia',
  titolo: 'China: how to organize it around trains, payments and the firewall',
  descrizione:
    "It's the hardest country to organize and one of the easiest to travel once you're in. Distances aren't a problem, because high-speed rail wipes them out. The problem is that almost nothing you use to travel elsewhere works here: Google, WhatsApp, credit cards, tickets bought on the spot. If you sort these things out before leaving, you find a huge, very safe and inexpensive country; if you put them off, you lose the first three days.",
  periodoMigliore:
    "April-May and September-October. One point matters more than everything else: avoid the first week of October and Chinese New Year entirely, because the whole country is on the move at once.",
  durataConsigliata:
    "14-16 days for the classic Beijing-Xi'an-Shanghai axis with Hong Kong and Macao; 16-18 days for the China of landscapes across Hunan, Sichuan, Yunnan and Guangxi. Putting them together in one trip means spending half the time on trains.",
  budgetIndicativo:
    "low for what you see: high-speed trains €40-90 per leg, good hotels €40-70 a night outside Shanghai and Hong Kong, meals €4-10. The bill goes up with domestic flights on the long legs, with entrance fees to the natural parks (Zhangjiajie and Yulong Xueshan cost more than you'd expect) and in Hong Kong, which is another country even in its prices.",
  stileViaggio: ['high-speed trains', 'great classics', 'landscapes', 'megacities'],
  scheda: {
    documenti:
      "Passport with at least 6 months of remaining validity. Citizens of the UK, Italy and most EU countries can enter visa-free for up to 30 consecutive days for tourism, under an exemption extended until December 31, 2028 (if you travel after 2028, check again; US citizens are not covered and need a visa, or can use the 240-hour visa-free transit with an onward ticket to a third country): multiple entries are allowed and each one starts a new 30-day period. Two things to know. Hong Kong and Macao have their own border and passport control, so going there and coming back to mainland China counts as a new entry (there EU citizens don't need a visa either, for up to 90 days in both Hong Kong and Macao). And every foreigner must be registered with the police within 24 hours of arrival: hotels do it automatically at check-in, but if you sleep in private apartments or at friends' places you have to go in person, and it's not a formality to neglect. The rules change often: it's worth rechecking them on the Chinese Embassy site before leaving.",
    valuta: "Renminbi or yuan (CNY), often written ¥ or RMB. Cash is exchanged at Bank of China or at the airport; outside the big cities, changing foreign currency is complicated.",
    pagamenti:
      "This is where more travelers get stuck than anywhere else. In China almost nobody uses cash: you pay with Alipay or WeChat Pay by scanning a QR code, from the taxi to the fruit stand. Both apps now let you link a foreign Visa or Mastercard without a Chinese account, but identity verification has to be done before leaving, with a stable connection and your passport at hand: doing it after you land, without access to certain services, is much harder. Physical cards are used only in high-end hotels and big shopping malls. By law cash can't be refused, but many small merchants have no change and don't know what to do with it: keep it as a safety net, not as your main method. ATMs that accept foreign cards exist (Bank of China and ICBC are the most reliable), but not all of them. One last detail trips up the apps: at the moment of payment the VPN must be off, because the mismatch between IP and location triggers the anti-fraud system.",
    connettivita:
      "The Great Firewall blocks Google in all its forms (search, Gmail, Maps, Drive), WhatsApp, Instagram, Facebook, YouTube, X and a good part of Western news sites. There are two ways around it. The simplest is a foreign roaming eSIM, which routes traffic outside China and bypasses the problem without you doing anything. The other is a local SIM (China Mobile, China Unicom): it costs less, you buy it with your passport and it goes through the firewall, so you need a VPN. The VPN has to be installed and tested before leaving, because in China the app stores don't offer it and the providers' sites are often unreachable. Download these beforehand anyway: offline maps, a translator with a camera (pointing at a menu and reading it translated is what makes you independent) and, if you want to navigate like the locals, Amap or Baidu Maps.",
    salute:
      "No mandatory vaccinations. Tap water isn't drinkable: everywhere, even in the simplest hotels, there's a kettle or a hot water dispenser, and that's the local habit. In the big cities healthcare is good, but public hospitals are chaotic and speak almost only Chinese; the international clinics in Beijing and Shanghai are excellent and expensive, so health insurance is essential. Air pollution remains an issue in the northern cities in winter: much less than ten years ago, but not solved, and anyone with breathing problems would do well to check the AQI index day by day. As for altitude, Shangri-La is above 3,200 meters and the Yulong Xueshan cable car reaches 4,500: up there the oxygen canisters sold at the entrance are not a gadget.",
    sicurezza:
      "For ordinary crime it's among the safest countries in the world: you can walk at night anywhere without thinking about it and pickpocketing is rare even in a crowd. The real risk is scams aimed at foreigners, always the same for twenty years and always effective. There's the tea ceremony: a very friendly young couple, in excellent English, offers to take you to a tea room and the bill comes to hundreds of euros. And there's the \"art student\" variant, who invites you to see an exhibition and takes you to a gallery with absurd prices. They happen around Tiananmen, on Nanjing Road in Shanghai and on the tourist streets of Xi'an, and the rule is just one: don't follow into a venue anyone who stopped you in the street. Photographing military installations, police posts and demonstrations is a serious problem. In Xinjiang and Tibet, then, the access and control rules are completely different from the rest of the country.",
    trasportiInterni:
      "High-speed rail is the backbone of the trip and works better than any European network: Beijing-Xi'an in 4h30, Beijing-Shanghai in 4h30, with trains every half hour. The hurdle is booking. Tickets go on sale 15 days before departure, at a time that changes from station to station (the 12306 app tells you), and on the busiest routes they sell out in a few hours. The official 12306 app now has an English version that accepts registration with a passport and payment with a foreign card, but account verification takes time and has to be done beforehand. Alternatively Trip.com accepts bookings up to two months ahead and converts them into a ticket as soon as official sales open, for a fee: you spend a bit more and lose the anxiety. The ticket is electronic and tied to your passport, which becomes your travel document: you hold it to the turnstile reader and walk through. At the station you need 30-40 minutes of margin, because security checks are serious and stations are as big as airports; the gates close a few minutes before departure, no exceptions. For the very long legs, Shanghai-Lijiang for example, a domestic flight is still the better choice: it's cheap and frequent.",
    costoVita:
      "Much lower than its reputation says, except in Hong Kong, Macao and central Shanghai. A meal at a neighborhood restaurant is under €10, the subway costs a few cents, a new, clean hotel in a provincial city can be found for €40. Entrance fees to the natural parks weigh in (Zhangjiajie with the cable cars easily tops €60 each) and so do show tickets.",
    lingua:
      "Mandarin Chinese. Outside high-end hotels and tourist offices, English barely exists, far more so than in Japan or Thailand: signs, menus, ticket offices and apps are in Chinese. You get past it with the right tools: a translator with a camera and voice translation, the hotel address saved in Chinese characters to show the taxi driver and a willingness to get by with gestures. Learning to read four characters (entrance, exit, men, women) makes your day simpler.",
    elettricita: "220V, 50Hz. Sockets are type A (flat, American) and type I (Australian), often combined in the same multi-socket. The small European two-round-pin plug (type C) fits into the two-hole part of many sockets, but not everywhere; the large plug, the three-pin and the Schuko don't fit. It's worth bringing a universal adapter.",
    fusoOrario: "UTC+8 for the whole country, from the Afghan border to Shanghai: a single time zone across 5,000 kilometers, which is why in the west the sun rises very late. It's 6 hours ahead of Central European Time in summer, 7 in winter.",
    clima:
      "It's a continent, so there are all the climates. Beijing has dry, freezing winters and muggy summers. Shanghai is humid all year, with a heavy summer and a typhoon season between July and September. Sichuan and Chongqing live under a gray lid for much of the year, with scorching summers. Yunnan has the best climate in the country, almost always spring-like, but at altitude nights are cold in every season. Zhangjiajie is often in fog: that's its problem and also the reason the mountains look like the ones in Avatar. The two good windows for almost the whole country are April-May and September-October.",
    festivita:
      "Two periods to avoid, no discussion. The first is the Golden Week of the National Day, from October 1 to 7, when hundreds of millions of people travel at once: trains sold out weeks ahead, sites stormed, prices tripled. The second is Chinese New Year (between late January and mid-February, movable date), with the chunyun, the largest annual human migration on the planet: wonderful to watch, impossible to get through as a tourist, with half of the businesses closed. The Labour Day holiday in the first days of May (May 1-5 in 2026) is also busy. In all these periods domestic tourism is staggering and you risk hours of queuing everywhere, from trains to the most famous sites. Outside these dates the country moves normally.",
    emergenze: "Police 110, ambulance 120, fire department 119. Most embassies are in Beijing, with consulates in Shanghai, Guangzhou, Chongqing and Hong Kong.",
    primaDiPartire: {
      documento: 'Passport with at least 6 months\' validity on arrival and 2 blank pages. Carry it at all times for identity checks.',
      visto: 'UK and EU citizens: visa-free up to 30 days for tourism until 31 December 2028 (if you travel after 2028, check again); online arrival card. US citizens: not covered, tourist visa needed, or 240-hour visa-free transit with an onward ticket to a third country.',
      vaccini: 'Yellow fever certificate required from 9 months if arriving from a risk country, even in transit. Recommended: hepatitis A and B; Japanese encephalitis, typhoid by trip.',
      prese: '220V. Mixed sockets for flat two-pin, round two-pin and angled three-pin plugs: UK plugs won\'t fit, bring a universal adapter.',
      sim: 'Top-up SIMs at international airports, with your passport. On a Chinese connection Google, Gmail, Instagram and YouTube are blocked.',
      pagamenti: 'Almost everything is paid with Alipay and WeChat Pay, which link to Visa and Mastercard: set them up before you go. Outside big cities cards and ATMs are scarce.',
      lingua: 'Mandarin Chinese.',
      frasi: [
        { frase: 'Nǐ hǎo', pronuncia: 'nee HOW', significato: 'Hello' },
        { frase: 'Xièxie', pronuncia: 'SHYEH-shyeh', significato: 'Thank you' },
        { frase: 'Qǐng', pronuncia: 'CHING', significato: 'Please' },
        { frase: 'Duìbuqǐ', pronuncia: 'DWAY-boo-chee', significato: 'Sorry, excuse me' },
        { frase: 'Duōshao qián?', pronuncia: 'DWAW-shaow CHYEN', significato: 'How much is it?' },
      ],
      avvisi: 'https://www.gov.uk/foreign-travel-advice/china',
    },
    aggiornatoAl: 'September 2026',
  },
  heroImageAlt: 'The Great Wall at Mutianyu following the ridge between the wooded hills north of Beijing',
  heroImage: '/images/cina/cina-paese.jpg',
  tripPrincipaleSlug: 'cina-classica',
}
