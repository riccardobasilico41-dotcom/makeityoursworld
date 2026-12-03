import type { Destinazione } from '@/lib/types'

export const destinazioniMalesia: Destinazione[] = [
  {
    slug: 'kuala-lumpur',
    paeseSlug: 'malesia',
    ordine: 1,
    nome: 'Kuala Lumpur',
    tipologia: ['città', 'gastronomia', 'architettura'],
    giorniConsigliati: '2-3 days',
    visitataPersonalmente: true,
    introduzione:
      "A capital that grew from a tin prospectors' camp into a city of skyscrapers, where a mosque, a Hindu temple and a Chinese temple can stand on the same block and where the civic institution is street food.",
    percheAndarci:
      "It's the quickest way to understand how Malaysia works: three communities live in the same city with separate languages, religions and cuisines, and they meet at the food courts. And it's an excellent air hub, from which the whole rest of the trip departs.",
    cosaVedere: [
      'The Petronas Twin Towers, with the skybridge and the observation deck',
      'The Batu Caves, with the nearly 43-meter golden statue of Murugan and the long colorful staircase',
      'The Masjid Jamek mosque, at the confluence of the two rivers the city takes its name from',
      'The Chinatown district around Petaling Street and the Sri Mahamariamman temple',
      'The Islamic Arts Museum, rich and usually quiet',
      'The Jalan Alor night market, where you dine outdoors among stalls of different cuisines',
    ],
    cosaFare: [
      "Climb the Batu Caves early in the morning, before the heat and the groups (there's a dedicated experience page)",
      'Dinner at Jalan Alor, the right way to spend the first evening',
      'Tour the neighborhoods on foot: Chinatown, Little India in Brickfields, Kampung Baru',
      'Walk the canopy walkway of Bukit Nanas forest park, a patch of rainforest in the middle of the city',
    ],
    doveDormire:
      "Bukit Bintang for convenience and evening life, Chinatown for low prices and character, KLCC for proximity to the towers and malls. The city is big and chaotic: it's best to stay near a monorail or metro station.",
    doveMangiare:
      "Kuala Lumpur is a city where you eat very well, and there's only one way to do it: food courts and street stalls, leaving the restaurants alone. Try nasi lemak (coconut rice with sambal, dried anchovies, peanuts and egg: it's considered the national dish and eaten at breakfast), char kway teow, Indian roti canai in the morning with dhal, laksa and charcoal-grilled satay. Jalan Alor in the evening is the most scenic version; the food courts of the malls, with air conditioning, are good and cheap.",
    comeArrivare: "From KLIA (terminals 1 and 2) the KLIA Ekspres train reaches KL Sentral in about 30 minutes, every 15-20 minutes from 5am until just after midnight: 55 ringgit, about €11 (65 from 1 January 2027), with 10% off on the app or paying by contactless card at the gate. The bus to KL Sentral costs about 15 ringgit and takes an hour or more; a Grab about 70-100 ringgit, up to an hour in traffic. Taxis only with the prepaid coupon from the counter. From KL Sentral, continue by metro, monorail or Grab. Immigration may ask for the MDAC filled in online.",
    comeSpostarsi:
      "Metro, monorail and LRT cover the center well, with Touch 'n Go or a single ticket. Grab is cheap and solves everything else. Walking is possible but tiring: patchy sidewalks, heat and humidity.",
    periodoMigliore:
      'all year, with afternoon downpours in any season.',
    costi: "Batu Caves, mosques, temples and parks free; Islamic Arts Museum 20 ringgit (about €4), KL Forest Eco Park 40 ringgit for foreigners (about €8), Petronas skybridge about 80 ringgit (about €16). Metro and monorail cost a few ringgit a ride. Daily budget: about €30-40 with a hostel and food courts, €70-110 with a mid-range hotel in Bukit Bintang, over €200 in a luxury hotel at KLCC.",
    erroriDaEvitare: [
      'Climbing the Batu Caves in the middle of the day: a long staircase under the equatorial sun, with monkeys that steal everything you hold in your hands',
      "Dressing too revealingly to visit temples and mosques: at the Batu Caves and at Masjid Negara shoulders and knees need to be covered, and the sarongs lent at the entrance only partly solve it",
      "Judging the city by the malls of Bukit Bintang: what's worth it is in the neighborhoods, on foot",
      'Counting on cards at street stalls: there you need cash',
    ],
    miaEsperienza:
      "Almost everyone uses Kuala Lumpur as a stopover, and yet it holds up for two full days, as long as you explore it by neighborhoods more than by monuments. The Petronas are best looked at from below at blue hour and that's fine: the climb to the skybridge costs money and gives back less than it promises. The Batu Caves should be done at seven in the morning, when the colorful steps are still in shade and the faithful climb to pray: two hours later it's a scorching staircase with hundreds of people and monkeys tearing bottles out of your hands. The memory that stays, though, is simpler: the evening at Jalan Alor, sitting on plastic stools in the middle of the street, with a Chinese kitchen on the right, a Malay one on the left and an Indian stall opposite. That's where you understand what country you're talking about.",
    luoghi: [
      {
        nome: "Petronas Twin Towers",
        testo: "The twin towers, 452 metres high and the tallest buildings in the world from 1998 to 2004, are the symbol of the city. You visit the skybridge on the 41st floor, linking the two towers, and the observation deck on the 86th floor; at the foot there is KLCC park with its fountain.",
        come: "LRT to KLCC, with a direct exit into the shopping centre. Tickets for the climb are timed and booked online on the official site.",
        quando: "Tuesday to Sunday, 9:00-21:00; closed on Mondays except public holidays (2025). Sunset is the most requested time and slots sell out. From below the towers look best at blue hour.",
        tempo: "1 hour for the climb; KLCC park takes half an hour",
        costo: "about 80 ringgit for foreigners, about €16 (2026); timed tickets on the official website (unofficial resellers don't refund)",
        consiglio: "Anyone who does not want to spend can look at them from below and take the view from another tower, the KL Tower.",
        orari: "Tuesday-Sunday 9am-9pm, closed Monday except public holidays",
        url: "https://www.petronastwintowers.com.my/",
        lat: 3.15785,
        lng: 101.71165
      },
      {
        nome: "Batu Caves",
        testo: "A Hindu shrine in a limestone cave, preceded by the golden statue of Murugan, almost 43 meters tall, and 272 colorful steps. Inside there is a large hall with small temples, light falling through an opening in the roof and monkeys on the steps.",
        come: "Komuter train from KL Sentral to the Batu Caves terminus. Entry to the main cave is free. The Dark Cave, the protected inner cave, can only be visited on the Malaysian Nature Society's educational trips, when they run. Shoulders and knees covered.",
        quando: "Early in the morning, with worshippers climbing and the steps in shade. During the Thaipusam festival the crowds are huge.",
        tempo: "2 hours",
        costo: "free entry",
        consiglio: "Do not hold bottles, glasses or food in your hands: the monkeys snatch them.",
        orari: "daily, from early morning to evening",
        lat: 3.2379,
        lng: 101.684
      },
      {
        nome: "Masjid Jamek",
        testo: "The mosque, from 1909, stands at the confluence of the Klang and Gombak rivers, where the city began. A little further on is Merdeka Square, where on 31 August 1957 the British flag was lowered and the Malayan flag raised for the first time, with the Sultan Abdul Samad Building beside it.",
        come: "LRT to Masjid Jamek. The mosque is visited outside prayer times, with a robe lent at the entrance.",
        quando: "In the morning.",
        tempo: "1 hour",
        consiglio: "Walk on to Chinatown, in the same afternoon.",
        costo: "free entry",
        orari: "visits outside prayer times",
        lat: 3.14905,
        lng: 101.69575
      },
      {
        nome: "Chinatown, Petaling Street and Sri Mahamariamman",
        testo: "The Chinese district with its street market and a historic Hindu temple, a few steps from each other.",
        come: "LRT to Pasar Seni. The market is open-air, the temple is visited barefoot.",
        quando: "In the morning for the temple; in the evening for the street, when the market is liveliest.",
        tempo: "1.5 hours",
        consiglio: "Do not buy the fakes: opening prices are very high.",
        costo: "free entry to the temple",
        lat: 3.1445,
        lng: 101.6978
      },
      {
        nome: "Islamic Arts Museum",
        testo: "A rich museum on the subject: textiles, ceramics, manuscripts and models of mosques. Usually quiet.",
        come: "In the Lake Gardens park, near the National Mosque. By taxi or Grab, or on foot from KL Sentral with a long walk.",
        quando: "Open daily, 9:30-18:00 (last entry 17:30). Ideal in the early afternoon, in the hottest hours.",
        tempo: "2 hours",
        url: "https://www.iamm.org.my/",
        consiglio: "The museum café, air-conditioned and quiet, is an excellent break.",
        costo: "20 ringgit, about €4 (2026)",
        orari: "daily 9:30am-6pm, last entry 5:30pm",
        lat: 3.1418,
        lng: 101.6899
      },
      {
        nome: "Jalan Alor",
        testo: "A street closed to traffic in the evening, with open-air tables and Chinese, Malay and Indian kitchens side by side. The place to eat on the first night.",
        come: "On foot from Bukit Bintang or by monorail to Bukit Bintang.",
        quando: "In the evening.",
        tempo: "1-2 hours",
        consiglio: "Ask the price before ordering fish, which is paid by weight.",
        costo: "dishes from a few ringgit up to about ten, about €1-3",
        orari: "from late afternoon until late at night; cash at the stalls",
        lat: 3.1455,
        lng: 101.7087
      },
      {
        nome: "Merdeka Square and the Sultan Abdul Samad Building",
        testo: "The large lawn where, at midnight on 31 August 1957, the British flag was lowered and the Malayan flag raised, on a 95-metre flagpole. Opposite stands the Sultan Abdul Samad Building of 1897, Moorish in style with copper domes and a clock tower; on the other side, the old Royal Selangor Club in Tudor style.",
        come: "LRT to Masjid Jamek, then five minutes on foot. Seen from outside, together with the mosque.",
        quando: "Early morning, or in the evening when the buildings are lit.",
        tempo: "45 minutes",
        costo: "free",
        orari: "always open",
        consiglio: "Just to the south is the Kuala Lumpur City Gallery, with a scale model of the city: useful for getting your bearings on the first day.",
        lat: 3.1478,
        lng: 101.6934
      },
      {
        nome: "Masjid Negara",
        testo: "The National Mosque, opened in 1965 a few years after independence: an umbrella roof with eighteen points, for the thirteen states of the federation and the five pillars of Islam, and a 73-metre minaret. It's modern architecture, with pools and gardens, very different from the colonial mosques.",
        come: "On foot from the Islamic Arts Museum, five minutes, or by Grab. Non-Muslims use a separate entrance; a long robe is lent free at the door, and shoes come off.",
        quando: "In the morning, outside prayer times.",
        tempo: "45 minutes",
        costo: "free entry",
        orari: "visits for non-Muslims outside prayer times, with shorter slots on Friday",
        consiglio: "Pair it with the Islamic Arts Museum: the mosque first, then the museum in the hot hours.",
        lat: 3.142,
        lng: 101.6917
      },
      {
        nome: "Perdana Botanical Garden (Lake Gardens)",
        testo: "The large colonial park from the 1880s, around a lake on the hill behind the National Mosque. Inside are the orchid garden and the hibiscus garden, Malaysia's national flower, and it's where the city goes jogging in the morning.",
        come: "By Grab, or on foot from Masjid Negara up through the park.",
        quando: "At dawn or late afternoon; at midday there's little shade.",
        tempo: "1-2 hours",
        costo: "free entry",
        consiglio: "If you don't want to walk much, stick to the orchid garden, the best kept.",
        lat: 3.1429,
        lng: 101.6848
      },
      {
        nome: "KL Forest Eco Park (Bukit Nanas)",
        testo: "One of the oldest forest reserves in the country, protected since 1906: real rainforest right in the centre, at the foot of KL Tower. A canopy walkway takes you through the treetops, with skyscrapers poking out between the leaves.",
        come: "Monorail to Bukit Nanas, then a ten-minute walk uphill; you can also enter from the KL Tower side. Pay at the entrance, preferably in cash.",
        quando: "Early morning, before the heat. The walkway closes in bad weather.",
        tempo: "1-1.5 hours",
        costo: "40 ringgit for foreigners, about €8 (2026)",
        consiglio: "Bring repellent and water: it's real forest, with mosquitoes and humidity.",
        lat: 3.1516,
        lng: 101.7015
      },
      {
        nome: "KL Tower (Menara Kuala Lumpur)",
        testo: "The 421-metre telecommunications tower, completed in 1995. It stands on Bukit Nanas hill, so its observation deck at 276 metres is higher than the Petronas skybridge, and on the open-air Sky Deck you're outside, in the wind.",
        come: "Free shuttle from the entrance on Jalan Puncak, or on foot through KL Forest Eco Park.",
        quando: "At sunset, with the Petronas lighting up opposite.",
        tempo: "1 hour",
        orari: "daily 9am-10pm; the open-air Sky Deck closes in bad weather",
        url: "https://kltower.com.my/",
        consiglio: "This is the tower you see the Petronas from: if you only go up one, make it this one.",
        lat: 3.1528,
        lng: 101.7038
      },
      {
        nome: "Thean Hou Temple",
        testo: "A six-tiered Chinese temple finished in the late 1980s and dedicated to Mazu, the sea goddess dear to sailors. Red and gold roofs, hundreds of lanterns and a terrace looking over the city.",
        come: "By Grab, about 15 minutes from the centre: there's no convenient station nearby.",
        quando: "Late afternoon, with warm light on the roofs; at Chinese New Year the lanterns number in the thousands and it's crowded.",
        tempo: "1 hour",
        costo: "free entry",
        consiglio: "It pairs well with Brickfields, a few minutes away by Grab.",
        lat: 3.1218,
        lng: 101.6873
      },
      {
        nome: "Kampung Baru",
        testo: "A Malay village from 1900 that survives among the skyscrapers, with wooden houses on stilts, vegetable plots and nasi lemak stalls. The contrast with the Petronas, a kilometre away, is the reason to come.",
        come: "LRT to Kampung Baru. From the KLCC side you can walk over the Saloma Link footbridge across the Klang River.",
        quando: "At sunset, then dinner at the stalls and the lit-up bridge.",
        tempo: "1-2 hours",
        costo: "free",
        consiglio: "The houses are lived in: stay on the streets and don't walk into the yards.",
        lat: 3.1631,
        lng: 101.703
      },
      {
        nome: "Central Market (Pasar Seni) and Kwai Chai Hong",
        testo: "The covered market of 1888, with its sky-blue Art Deco façade from 1937, now full of crafts: batik, carved wood, pewter. A few steps away, Kwai Chai Hong is a restored Chinatown lane with murals of neighbourhood life in the 1960s.",
        come: "LRT to Pasar Seni. The market is air-conditioned.",
        quando: "The market in the hot hours; Kwai Chai Hong in the evening, with the lights.",
        tempo: "1 hour",
        costo: "free entry",
        consiglio: "Upstairs in the market there's a cheap food court.",
        lat: 3.1456,
        lng: 101.6956
      },
      {
        nome: "Brickfields (Little India)",
        testo: "The Indian quarter next to KL Sentral: colourful arches on Jalan Tun Sambanthan, flower-garland stalls, sari shops and Tamil music from the loudspeakers. It's the place for rice served on a banana leaf.",
        come: "On foot from KL Sentral or the KL Sentral monorail stop, five minutes.",
        quando: "At lunchtime, for banana leaf rice.",
        tempo: "1-1.5 hours",
        costo: "free",
        consiglio: "Banana leaf is eaten with the right hand; at the end, fold the leaf towards you to say you enjoyed it.",
        lat: 3.1304,
        lng: 101.6856
      }
    ],
    programmi: [
      {
        titolo: "1 day",
        tappe: [
          "Early morning: Batu Caves, climbing in the shade",
          "Back for breakfast at KL Sentral",
          "Early afternoon: Islamic Arts Museum, in the cool",
          "Late afternoon: walk to Masjid Jamek, then Chinatown",
          "Blue hour: the Petronas from below",
          "Evening: dinner at Jalan Alor"
        ]
      },
      {
        titolo: "2 days",
        tappe: [
          "Day 1: Batu Caves at dawn, Masjid Negara and the Islamic Arts Museum in the hot hours, Petronas and KLCC Park at blue hour",
          "Day 2: Masjid Jamek and Merdeka Square in the morning, Central Market and Chinatown",
          "Lunch in Brickfields with banana leaf rice, then Thean Hou Temple",
          "Evening: dinner at Jalan Alor and Bukit Bintang"
        ]
      },
      {
        titolo: "3 days",
        tappe: [
          "Days 1 and 2: as above",
          "Day 3: KL Forest Eco Park at opening time and up KL Tower",
          "Afternoon: Perdana Botanical Garden, or a free afternoon during the heat",
          "Sunset in Kampung Baru, then the Saloma Link bridge towards the lit-up Petronas",
          "Instead of a third day in the city: a day trip to Malacca or Putrajaya"
        ]
      }
    ],
    zone: [
      {
        nome: "Bukit Bintang",
        perChi: "anyone who wants food, shops and nightlife",
        testo: "The shopping center, with a huge choice of lodging and restaurants. It is loud and a little touristy, but well connected.",
        fascia: "€40-110"
      },
      {
        nome: "KLCC",
        perChi: "anyone looking for views of the towers and high-end hotels",
        testo: "Quiet, clean, with quality restaurants. Less neighbourhood life.",
        fascia: "€90-220"
      },
      {
        nome: "Chinatown and Pasar Seni",
        perChi: "anyone who wants to save money and be close to markets and the station",
        testo: "Hostels and cheap hotels, close to the airport train. Noisy in the evening.",
        fascia: "€25-70"
      },
      {
        nome: "KL Sentral and Brickfields",
        perChi: "anyone arriving or leaving by train or plane",
        testo: "Hotels around the central station, where the KLIA Ekspres arrives and the metro, monorail and Batu Caves trains stop. Convenient rather than pretty; in the evening you eat in Brickfields.",
        fascia: "€40-100"
      }
    ],
    sapori: [
      {
        nome: "Nasi lemak",
        testo: "Coconut rice with fried anchovies, egg, cucumber and sambal. The national breakfast; found everywhere, from street stalls."
      },
      {
        nome: "Char kway teow",
        testo: "Rice noodles stir-fried over fierce heat with prawns, egg and bean sprouts. A Chinese-Malay street dish, excellent at night on Jalan Alor."
      },
      {
        nome: "Bak kut teh",
        testo: "Pork ribs in a broth of spices and garlic, of Chinese origin. Eaten for breakfast or lunch in the places of Klang and Chinatown."
      },
      {
        nome: "Roti canai",
        testo: "Flat Indian bread, crisp and rich, served with lentil curry. Eaten in the mamak places that stay open all night."
      }
    ],
    attenzioni: [
      "Motorbike snatch thefts: keep your phone away from the curb and your bag on the side away from the road.",
      "At the Batu Caves, monkeys are aggressive about food and open bags. In the shrine, shoulders and knees covered.",
      "Taxis: use Grab or metered taxis. Refuse anyone who proposes a «fixed price» at the station.",
      "Heat and afternoon downpours are almost daily: outdoor visits in the morning."
    ],
    gite: [
      {
        nome: "Malacca",
        distanza: "about 2 hours by bus",
        come: "Bus from the TBS terminal to Melaka Sentral, then a few minutes by Grab to the old town.",
        testo: "The Portuguese, Dutch and British port on the strait, a UNESCO site, with Peranakan houses and the Jonker Street night market at weekends. It deserves a night; it has its own page on the site."
      },
      {
        nome: "Putrajaya",
        distanza: "about 25 km, half an hour by train",
        come: "KLIA Transit train from KL Sentral to Putrajaya station, then Grab between the monuments.",
        testo: "The administrative capital built from scratch in the 1990s around an artificial lake: the pink Putra Mosque, the steel Tuanku Mizan Mosque and the monumental bridges. Half a day is enough."
      },
      {
        nome: "Kuala Selangor fireflies",
        distanza: "about 70 km, 1.5 hours by car",
        come: "By car or on an evening tour from Kuala Lumpur; the small boats leave after sunset from Kampung Kuantan.",
        testo: "In the mangroves of the Selangor River thousands of fireflies light up in unison on the trees. You only see it on moonless, rainless nights, in a rowing boat and in silence."
      }
    ],
    faq: [
      {
        domanda: "How many days do you need in Kuala Lumpur?",
        risposta: "Two full days for the Batu Caves, the Petronas, the museums and the neighbourhoods. A third adds KL Tower and the forest park, or a day trip to Malacca or Putrajaya."
      },
      {
        domanda: "Should you go up the Petronas Twin Towers?",
        risposta: "The skybridge costs about 80 ringgit and sunset slots sell out early. The towers look better from below at blue hour, or from KL Tower, which is higher and faces them."
      },
      {
        domanda: "How do you get to the Batu Caves and how much does it cost?",
        risposta: "By KTM Komuter train from KL Sentral to the Batu Caves terminus, about 35-40 minutes for a few ringgit. Entry to the main cave is free; it's best to arrive at dawn."
      },
      {
        domanda: "Where to stay in Kuala Lumpur?",
        risposta: "Bukit Bintang for food and convenience, Chinatown to spend little, KLCC for views of the towers. What matters is being near a metro or monorail stop."
      },
      {
        domanda: "How do you get from the airport to central Kuala Lumpur?",
        risposta: "The KLIA Ekspres reaches KL Sentral in about 30 minutes for 55 ringgit (65 from 2027). The bus costs about 15 ringgit but takes over an hour; a Grab about 70-100 ringgit."
      },
      {
        domanda: "How should you dress for mosques and temples in Kuala Lumpur?",
        risposta: "Shoulders and knees covered, and shoes off before going in. Masjid Negara and Masjid Jamek lend a long robe at the entrance; at the Batu Caves it's best to arrive already suitably dressed."
      }
    ],
    esperienzeSlugs: ['batu-caves'],
    tripSlugs: ['malesia-singapore'],
    imageAlt: 'The Kuala Lumpur skyline at dusk with the Petronas Twin Towers lit up',
    immagine: '/images/malesia/kuala-lumpur.jpg',
  },
  {
    slug: 'penang',
    paeseSlug: 'malesia',
    ordine: 2,
    nome: 'Penang and George Town',
    tipologia: ['gastronomia', 'cultura', 'città coloniali'],
    giorniConsigliati: '3 days',
    visitataPersonalmente: true,
    introduzione:
      "An island on the Strait of Malacca with George Town at its center, a former British free port and now a UNESCO site: Chinese shophouses, mosques, temples, clan houses on the water and street food famous throughout the country.",
    percheAndarci:
      "For the food, which here is enough on its own to justify the trip, and because George Town is the city where Malaysia's cultural layers read best: different communities a few blocks apart, each with its own religious architecture, all arrived by sea.",
    cosaVedere: [
      "George Town's UNESCO historic center, with the Peranakan shophouses",
      'The Clan Jetties, the stilt villages of Chinese families, each of a different clan',
      "The Kek Lok Si temple, a large Buddhist complex on Air Itam hill",
      "Cheong Fatt Tze's Blue Mansion and the Pinang Peranakan Mansion",
      'The Street of Harmony, where a mosque, a Chinese temple, a Hindu temple and an Anglican church stand on the same street',
      "The murals of the center, which have made George Town famous well beyond its perimeter",
    ],
    cosaFare: [
      "Eat at the street stalls, the reason you come here (there's a dedicated experience page)",
      'Tour the historic center on foot following the murals and the wrought-iron installations',
      'Take the funicular up Penang Hill for the view over the island and the cool air',
      "Hike in Penang National Park to Monkey Beach",
    ],
    doveDormire:
      "Inside the UNESCO perimeter of George Town, preferably in a restored shophouse: everything is walkable and it's the only way to see the city in the evening. Batu Ferringhi is the beach and resort area, but it's on the other side of the island and cuts you off from the best part.",
    doveMangiare:
      "It's the reason for the trip. Try in order: assam laksa, the sour fish and tamarind soup that is the island's signature dish; char kway teow stir-fried in a wok over a live flame; cendol, the iced dessert with coconut milk and palm sugar; Indian-Muslim nasi kandar, with curries poured one over another on rice; and rojak, a salty fruit salad with fermented shrimp sauce. You eat at coffee shops and food courts more than in restaurants, and the best stalls keep their own hours: some open only in the morning, others only after sunset.",
    comeArrivare: "Penang International Airport (PEN) is in the south of the island, about 30-45 minutes by Grab or taxi from George Town; there is also the slower Rapid Penang bus. From Kuala Lumpur you fly in under an hour, or take the ETS train from KL Sentral to Butterworth, on the mainland, in about 4 hours, and from there the ferry across the strait to the George Town terminal in a few minutes: the nicest way to arrive. Buses from Kuala Lumpur and the Cameron Highlands (about 4-5 hours) reach the island over the bridge.",
    comeSpostarsi: 'George Town is explored on foot; for the rest of the island cheap public buses and Grab.',
    periodoMigliore:
      'the driest season, early in the year. During the city festivals, such as the George Town Festival, the city fills up.',
    costi: "Blue Mansion RM25 with the guided tour, Penang Hill funicular RM40 return for foreigners (2026); the old town and the murals are free, and dishes at the stalls cost from a few ringgit to about ten. Budget: about €30-40 a day with a guesthouse, street stalls and buses. Mid-range: €70-100 with a hotel in a restored shophouse, Grab and some entry fees. High: over €150 with historic hotels such as the Eastern & Oriental and restaurant dinners.",
    erroriDaEvitare: [
      "Going to Penang for the beaches: Batu Ferringhi is mediocre and keeps you away from the part that matters",
      "Eating at restaurants with illustrated menus: the best stalls have no English signs and close when they run out of ingredients",
      "Touring the historic center at noon: between eleven and three the heat is serious and the shade scarce",
      "Staying just one night: George Town needs at least two evenings, because half the stalls only work after sunset",
    ],
    confronti: [
      {
        titolo: 'Penang or Malacca?',
        introduzione:
          "They are the two Strait cities inscribed together on the UNESCO list, they have the same history (colonial ports with Chinese, Indian and Malay communities) and are often set against each other when time is short. They are less alike than they seem.",
        opzioni: [
          {
            nome: 'George Town (Penang)',
            sintesi: "Bigger and livelier, considered the food capital of the country, on an island that also has mountains, a national park and beaches.",
            costo: 'the city is almost entirely free; flight or bus from KL',
            durata: '2-3 days',
            pro: [
              "The street food is on another level, and it's the main reason to come to Malaysia",
              'Bigger historic center, still inhabited as well as restored for visitors',
              "There's more beyond the city: Penang Hill, the national park, the Clan Jetties",
            ],
            contro: ['Farther from Kuala Lumpur', 'More chaotic and less photogenic overall', 'The beaches are disappointing'],
            perChi: 'Anyone with at least two days who also comes to eat. If you pick just one, this is it.',
          },
          {
            nome: 'Malacca',
            sintesi: 'Smaller and older, with the Portuguese, Dutch and British layering visible in just a few blocks, not far from Kuala Lumpur.',
            costo: 'bus from KL, inexpensive',
            durata: '1-2 days',
            pro: [
              'Convenient: it fits between Kuala Lumpur and Singapore with no detours',
              'Older and more readable colonial history, with three overlapping European dominations',
              'Jonker Street on weekends and the Peranakan quarter are very beautiful',
            ],
            contro: [
              'Much more touristy in proportion, and on weekends swamped by day visitors',
              'The center is exhausted in half a day',
              "The food is good but doesn't hold up against Penang",
            ],
            perChi: 'Anyone with just one day or traveling overland to Singapore.',
          },
        ],
        raccomandazione:
          "With a week available you do both: Malacca is a one-day stop on the way to Singapore, Penang a stop of its own of two or three. If you have to pick one, Penang, unless the trip ends in Singapore overland: in that case Malacca costs almost no time.",
      },
    ],
    miaEsperienza:
      "You go to Penang to eat, and anyone who says otherwise hasn't been. George Town's historic center is beautiful (peeling shophouses, Chinese signs, the Clan Jetties on stilts where people still live), but what makes it different from any other Malaysian city is that each community brought its own cuisine here and none watered it down. Assam laksa, with that sour fish and tamarind broth that throws you off at the first spoonful, is the dish worth the detour. You need to know how it works: the best stalls have no English signs, open at their own hours and close when they run out, and it happens that you show up and find the shutter down at two in the afternoon. As for the art side, the murals are fun and by now there are lines to take pictures in front of the most famous ones, but the city is a UNESCO site for something else.",
    luoghi: [
      {
        nome: "Historic centre of George Town",
        testo: "A UNESCO site for its mosaic of cultures: Peranakan shophouses, Chinese temples, mosques, churches and old British houses. You walk it through the narrow streets with the street murals.",
        come: "From the ferry terminal or hotels, on foot. Many walking routes.",
        quando: "Early morning and after four in the afternoon. Between eleven and three the heat is serious.",
        tempo: "half a day",
        consiglio: "Look for the murals but also for the craftsmen's workshops, and stop for a white coffee in an old coffee shop.",
        costo: "Free: you walk, and the murals cost nothing.",
        lat: 5.41444,
        lng: 100.32917,
      },
      {
        nome: "Clan Jetties",
        testo: "Stilt villages where Chinese families, grouped by clan, have lived for generations. The best known is Chew Jetty, with wooden houses, small altars and shops.",
        come: "On foot from the George Town waterfront. It is a place where people live: walk quietly, ask before photographing.",
        quando: "In the morning or late afternoon.",
        tempo: "1 hour",
        consiglio: "Buy something from one of the shops along the pier: it is the only proper way to support those who live there.",
        lat: 5.41314,
        lng: 100.34128,
      },
      {
        nome: "Kek Lok Si",
        testo: "The largest Buddhist temple in Malaysia, at the foot of Air Itam hill. The seven-storey Ten Thousand Buddhas Pagoda has a Chinese base, a Thai middle section and a Burmese dome; higher up is a large bronze statue of Guanyin.",
        come: "Rapid Penang bus from George Town or taxi. Inclined lifts take you up to the statue.",
        quando: "In the morning; during Chinese New Year it is crowded with lanterns and worshippers.",
        tempo: "1.5 hours",
        costo: "entry to the complex free; the inclined lifts are paid separately",
        consiglio: "Go up to the Guanyin statue: the view over Penang is worth the steps.",
        lat: 5.39952,
        lng: 100.27373,
      },
      {
        nome: "Cheong Fatt Tze Mansion (Blue Mansion)",
        testo: "The mansion of the merchant Cheong Fatt Tze, built between 1897 and 1904, with indigo walls made from lime and natural dye, inner courtyards and original furnishings. Its restoration received a UNESCO heritage conservation award.",
        come: "On foot from central George Town. Visits are by guided tour in English, at set times; the house is also a hotel.",
        quando: "In the morning, with the English-language tour.",
        tempo: "1 hour",
        url: "https://www.cheongfatttzemansion.com/",
        consiglio: "Arrive in time for the first tour: groups are small and the story is worth more than the rooms.",
        costo: "Guided tour RM25 for adults, about €5; RM12.50 under 12 (2026).",
        orari: "Guided tours every day at 11:00 and 15:30, 45 minutes; booking online is advisable.",
        lat: 5.42141,
        lng: 100.33495,
      },
      {
        nome: "Street of Harmony",
        testo: "A stretch of Jalan Masjid Kapitan Keling and around, where a mosque, a Chinese temple, a Hindu temple and an Anglican church stand close together. A real example of coexistence.",
        come: "On foot in the old town.",
        quando: "In the morning. Mosques are closed to non-Muslims during prayer.",
        tempo: "1 hour",
        costo: "free",
        consiglio: "Visit the Kapitan Keling Mosque outside prayer times, in covered clothing.",
        lat: 5.41667,
        lng: 100.33739,
      },
      {
        nome: "Penang Hill",
        testo: "A hill rising to 833 metres above the city, reached by a funicular that gets to the top in 5-10 minutes, with cooler air, a botanic garden and views over George Town and the mainland.",
        come: "By bus from Komtar or by taxi to the funicular station, then up by funicular.",
        quando: "Open daily from 6:15am to 9:45pm. In the morning there's less mist and shorter queues.",
        tempo: "3 hours",
        url: "https://www.penanghill.gov.my/",
        consiglio: "Go up early: in the afternoon the funicular queues are long.",
        costo: "Funicular return, normal lane: RM40 for foreign adults, about €8; RM20 for children aged 4-12 (2026).",
        orari: "Daily 6:15am-9:45pm.",
        lat: 5.42444,
        lng: 100.26892,
      },
      {
        nome: "Khoo Kongsi",
        testo: "The clan house of the Khoo family, the most lavish in George Town: a granite courtyard enclosed by the members' row houses and, at the end, the Leong San Tong temple, rebuilt in the early twentieth century after a fire. Roofs crowded with ceramic figures, carved columns and gilded beams. It shows well how the Hokkien clans ran community life.",
        come: "On foot from the old town, through the lane from Cannon Square. Self-guided, with panels and a small museum on the ground floor.",
        quando: "In the morning, when the light reaches the courtyard.",
        tempo: "1 hour",
        lat: 5.41503,
        lng: 100.33712,
        url: "https://www.khookongsi.com.my/",
      },
      {
        nome: "Pinang Peranakan Mansion",
        testo: "The green mansion built in the late nineteenth century by Chung Keng Quee, leader of the Chinese community and tin magnate, now a museum of Peranakan culture. It holds more than a thousand period pieces: Nyonya porcelain, jewellery, inlaid furniture, wedding clothes. The interiors, with the central courtyard and the gilded screens, are worth the visit on their own.",
        come: "On foot from the old town, on Church Street. Self-guided or with the museum guides.",
        quando: "Mid-morning or early afternoon, to be indoors in the hottest hours.",
        tempo: "1-1.5 hours",
        lat: 5.418,
        lng: 100.34119,
        url: "https://www.pinangperanakanmansion.com.my/",
        consiglio: "Pair it with the Blue Mansion: one tells the story of the Chinese merchants, the other of the Peranakan families.",
      },
      {
        nome: "St. George's Church",
        testo: "Built in 1818 by the East India Company, it is the oldest Anglican church in Southeast Asia: white Doric columns, a lawn and a small pavilion in memory of Francis Light, the founder of the colony. It is a few steps from the Kapitan Keling Mosque and the temple of the goddess of mercy.",
        come: "On foot on Farquhar Street, in the old town.",
        quando: "In the morning, together with the Street of Harmony.",
        tempo: "20 minutes",
        lat: 5.41972,
        lng: 100.33911,
      },
      {
        nome: "Fort Cornwallis",
        testo: "The star fort built by the British where Francis Light landed in 1786, first in timber and then in brick in the early nineteenth century. What remains are the low walls, the cannons facing the sea and a small chapel. It is more interesting for its history than for what you see.",
        come: "On foot on the seafront, near the Queen Victoria clock tower and the Esplanade.",
        quando: "Late afternoon, then a walk on the Esplanade at sunset.",
        tempo: "45 minutes",
        lat: 5.4205,
        lng: 100.3439,
      },
      {
        nome: "Armenian Street and the murals",
        testo: "The street where in 2012 the Lithuanian artist Ernest Zacharevic painted the children on a bicycle, the mural that made George Town's street art famous. Around it are other paintings and the wrought-iron caricatures that tell the history of the streets. Today it is full of shops and cafés, and there is a queue for photos at the best-known murals.",
        come: "On foot; the murals are spread between Armenian Street, Lebuh Ah Quee and Cannon Street. The tourist office has a map.",
        quando: "Before nine, when the murals are free and it is still cool.",
        tempo: "1-2 hours",
        costo: "Free.",
        lat: 5.41474,
        lng: 100.33811,
      },
      {
        nome: "Little India and Sri Mahamariamman",
        testo: "The Indian quarter between Queen Street and Market Street, with sari shops, flower garlands, Tamil music and sweet stalls. At its heart is Sri Mahamariamman, from 1833, the oldest Hindu temple on the island, with its entrance tower covered in colourful deities.",
        come: "On foot, next to the Street of Harmony. Enter the temple barefoot and covered.",
        quando: "At sunset, when the lights come on; during Deepavali it is decorated for the festival.",
        tempo: "1 hour",
        lat: 5.41774,
        lng: 100.33856,
        consiglio: "Stop for a teh tarik and roti canai at one of the places with tables on the pavement.",
      },
      {
        nome: "Wat Chayamangkalaram and Dhammikarama",
        testo: "Two Buddhist temples facing each other on Burma Lane, in Pulau Tikus. The Thai Wat Chayamangkalaram houses a large reclining Buddha more than 30 metres long; the Burmese Dhammikarama, founded in 1803, has stone elephants at the entrance and gilded pagodas. Two different styles a few metres apart.",
        come: "About 3 km northwest of the centre: Grab in 10-15 minutes or a Rapid Penang bus. Enter barefoot, with shoulders and knees covered.",
        quando: "In the morning, when worshippers are there and it is less hot.",
        tempo: "1 hour",
        lat: 5.4318,
        lng: 100.31341,
      },
      {
        nome: "Gurney Drive",
        testo: "The seafront north of the centre, with the island's most famous open-air food court: dozens of stalls of char kway teow, satay, oyster omelette, rojak and laksa under the evening lights. More touristy than the George Town stalls, but handy for tasting many dishes in one dinner.",
        come: "Grab from the old town in about 10-15 minutes.",
        quando: "In the evening, after sunset, when all the stalls are open.",
        tempo: "1-2 hours",
        lat: 5.43656,
        lng: 100.31256,
        consiglio: "Walk the whole row before ordering: the same dish varies a lot from stall to stall.",
      },
      {
        nome: "Penang Botanic Gardens",
        testo: "The botanic garden founded by the British in the late nineteenth century in a valley near a waterfall, also called the Waterfall Gardens. Lawns, old tropical trees, ferns and macaques used to people. A steep trail also starts here and climbs on foot to Penang Hill.",
        come: "Grab or Rapid Penang bus from the centre, about 20 minutes.",
        quando: "Early morning, when residents run and walk and it is cool.",
        tempo: "1-2 hours",
        lat: 5.43996,
        lng: 100.28833,
        consiglio: "Keep food out of sight: the monkeys snatch it from your hands.",
      },
    ],
    programmi: [
      {
        titolo: "1 day",
        tappe: [
          "Armenian Street murals before nine",
          "Khoo Kongsi and the Street of Harmony with the Kapitan Keling Mosque",
          "Lunch in a coffee shop in the centre",
          "Blue Mansion on the 3:30pm tour",
          "Clan Jetties at sunset",
          "Dinner at the George Town street stalls or at Gurney Drive",
        ],
      },
      {
        titolo: "2 days",
        tappe: [
          "Day 1: as above",
          "Day 2: Kek Lok Si in the morning, then assam laksa in Air Itam",
          "Penang Hill by funicular in the afternoon",
          "Little India and nasi kandar for dinner",
        ],
      },
      {
        titolo: "3 days",
        tappe: [
          "Days 1-2: as above",
          "Day 3: Botanic Gardens early, then Wat Chayamangkalaram and Dhammikarama",
          "Pinang Peranakan Mansion in the hot hours",
          "Fort Cornwallis and the Esplanade at sunset",
          "Alternatively, a day in Penang National Park",
        ],
      },
    ],
    zone: [
      {
        nome: "George Town old town",
        perChi: "those who want to do everything on foot",
        testo: "Restored shophouses turned into guesthouses and small hotels. Very convenient, a bit noisy at night.",
        fascia: "€40-100",
      },
      {
        nome: "Batu Ferringhi",
        perChi: "those looking for the sea and resorts",
        testo: "A strip of beach with big hotels. The sea is mediocre, but it's the easiest area for families.",
        fascia: "€70-200",
      },
      {
        nome: "Komtar and Jalan Burma",
        perChi: "those on a budget",
        testo: "Mid-range hotels, outside the tourist core but a few minutes away by bus or taxi.",
        fascia: "€30-70",
      },
      {
        nome: "Gurney Drive",
        perChi: "those who want modern hotels and malls",
        testo: "Large hotels and apartments on the seafront, with the food court on the doorstep. The old town is a Grab ride away.",
        fascia: "€50-130",
      },
    ],
    sapori: [
      {
        nome: "Assam laksa",
        testo: "Noodles in a sour fish and tamarind broth with mint and pineapple. The dish worth the detour; eaten in Air Itam."
      },
      {
        nome: "Char kway teow",
        testo: "Noodles stir-fried over high flame with prawns, cockles and egg. In Penang the version is smoky from the charcoal fire."
      },
      {
        nome: "Nasi kandar",
        testo: "Rice with various curries ladled over, of Indian Muslim origin. You order at the counter and point to what goes on the plate."
      },
      {
        nome: "Cendol",
        testo: "Shaved ice, coconut milk, palm syrup and green jellies. Penang's dessert."
      }
    ],
    attenzioni: [
      "The best stalls have no English signs, open at their own hours and close when they run out: arrive early or do not count on a seat.",
      "Avoid the centre between eleven and three: the heat is strong and shade is scarce.",
      "In temples and mosques, shoulders and knees covered, shoes off.",
      "At the tourist stalls around the murals food and souvenirs cost more than in the side streets."
    ],
    gite: [
      {
        nome: "Penang National Park and Monkey Beach",
        distanza: "about 1 hour by bus",
        come: "Bus 101 from George Town to Teluk Bahang; you register at the park entrance and foreigners pay a conservation fee (about RM50 per adult, cash only: check at the gate), then take the forest trail or a paid boat, price agreed beforehand.",
        testo: "Malaysia's smallest national park, created in 2003, with forest, beaches and a meromictic lake. Monkey Beach is about an hour and a half on the trail; Pantai Kerachut is a turtle nesting site.",
      },
      {
        nome: "Batu Ferringhi",
        distanza: "about 15 km, 30-45 minutes",
        come: "Bus 101 from George Town or Grab.",
        testo: "The resort beach on the north coast. The sea is not Malaysia's best, but in the evening there is a market along the main road and seafood on the sand.",
      },
    ],
    faq: [
      {
        domanda: "How many days do you need in Penang?",
        risposta: "Two or three: one for George Town's old town, one for Kek Lok Si and Penang Hill, the third to eat slowly or for the national park. With a single night you miss half the stalls, which only open in the evening.",
      },
      {
        domanda: "Penang or Malacca?",
        risposta: "Penang if you also come for the food and have at least two days; Malacca if time is short or you travel overland to Singapore. With a week you can do both.",
      },
      {
        domanda: "Where to stay in George Town?",
        risposta: "Inside the UNESCO area, in a restored shophouse: you walk everywhere and see the city at night. Batu Ferringhi only makes sense if you want a beach resort.",
      },
      {
        domanda: "How much is the Penang Hill funicular?",
        risposta: "RM40 return for foreign adults in the normal lane and RM20 for children aged 4-12 (2026). It runs daily from 6:15am to 9:45pm.",
      },
      {
        domanda: "Do you need to book the Blue Mansion?",
        risposta: "It's a good idea: entry is only with the 11am or 3:30pm guided tour, which lasts 45 minutes and costs RM25, and places often sell out.",
      },
      {
        domanda: "Is Penang a beach destination?",
        risposta: "Not really. Batu Ferringhi is mediocre and far from the centre; for the sea in Malaysia, Langkawi or the Perhentians are better.",
      },
    ],
    esperienzeSlugs: ['street-food-penang'],
    tripSlugs: ['malesia-singapore'],
    imageAlt: 'The roofs of George Town, Weld Quay and the Clan Jetties seen from above, with the strait and Butterworth in the background',
    immagine: '/images/malesia/penang.jpg',
  },
  {
    slug: 'malacca',
    paeseSlug: 'malesia',
    ordine: 3,
    nome: 'Malacca',
    tipologia: ['storia', 'città coloniali', 'gastronomia'],
    giorniConsigliati: '1-2 days',
    visitataPersonalmente: true,
    introduzione:
      "The port that for centuries controlled the most strategic strait in Asia, conquered by the Portuguese, then by the Dutch and finally by the British: three European dominations overlapping in a few blocks, plus the Peranakan culture born of marriages between Chinese merchants and Malay women.",
    percheAndarci:
      "Here the colonial history of Southeast Asia is read by walking (the ruined Portuguese church, the red Dutch square, the fort), and the city lies halfway between Kuala Lumpur and Singapore.",
    cosaVedere: [
      'Dutch Square with Christ Church and the Stadthuys, the old Dutch town hall',
      "The ruins of St. Paul's Church at the top of the hill, with the view over the strait",
      'The Porta de Santiago, what remains of the Portuguese fortress A Famosa',
      "Jonker Street, Chinatown's main street, with the weekend night market",
      'The Baba & Nyonya Heritage Museum, a Peranakan house preserved with its original furnishings',
      "Cheng Hoon Teng, a historic Chinese temple",
    ],
    cosaFare: [
      'Walk the UNESCO historic center, which can be done entirely on foot in half a day',
      'Dine Peranakan, the cuisine born of the meeting of Chinese and Malays, typical of Malacca and Penang',
      'Jonker Street night market at the weekend',
      'A river boat ride at sunset, with the murals on the banks',
    ],
    doveDormire:
      "Inside the historic center, better on the Chinatown side: in the evening, when the day-visitor coaches have left, the neighborhood changes completely, and that's the reason to stay overnight.",
    doveMangiare:
      "The cuisine to look for is Peranakan or Nyonya: ayam pongteh, chicken stewed with fermented soy sauce, and Nyonya laksa, with coconut milk, which is different from the Penang one. The popular specialty is instead chicken rice ball, chicken with rice served in compact balls, typical of the city. Also try Malacca cendol, rich in palm sugar, and satay celup, skewers cooked by customers in a pot of boiling peanut sauce in the middle of the table.",
    comeArrivare: "Malacca has no useful scheduled flights: you arrive by bus. Buses leave Kuala Lumpur's TBS terminal constantly and reach Melaka Sentral in about 2 hours; from KLIA airport there are direct buses, taking about 2-2.5 hours. Melaka Sentral is outside town: from there to the old town it's a few minutes by Grab or a local bus. For Singapore there are direct buses taking about 4-5 hours including the border, best booked at least the day before.",
    comeSpostarsi: 'The historic center is explored on foot. For the bus station, which is outside the city, you need a local bus or Grab.',
    periodoMigliore: 'all year, with the driest months early in the year. The Jonker Street night market is only on weekends, which affects the choice of days.',
    costi: "State museums (Stadthuys, Maritime Museum, Sultanate Palace) RM20 each for foreigners, Baba & Nyonya RM25, Menara Taming Sari from RM20 (2026); St. Paul's, the Porta de Santiago and the temples are free. Budget: about €30-40 a day with a guesthouse in Chinatown, street food and buses. Mid-range: €60-90 with a hotel in a historic house and some Nyonya dinners. High: over €140 with the luxury hotels on the river.",
    erroriDaEvitare: [
      'Going on a weekend expecting quiet: from Friday to Sunday Malacca is a very popular domestic destination',
      "Doing it as a day trip from Kuala Lumpur: you only see it in the worst hours and miss the evening, which is when the city works",
      "Riding the trishaws decorated with lights and blasting music expecting a romantic ride: they're a kitsch attraction, which is fine if you know in advance",
    ],
    miaEsperienza:
      "Malacca is a short stop that delivers much more than it promises, on one condition: sleeping there. By day, especially on weekends, the center is a continuous flow of day visitors from Kuala Lumpur and Singapore, with trishaws decorated with LED lights passing by blasting music: a level of kitsch that becomes fun the second time. In the evening, when the coaches leave, what remains are the Chinatown alleys, the Peranakan houses with open doors and the lit-up river. St. Paul's hill, with the roofless Portuguese church and the Dutch tombstones leaning against the walls, is the place where this city's layers make sense in two minutes. And Nyonya cuisine, born from the meeting of Chinese merchants and Malay women, is one of the most interesting things I ate in the whole country.",
    luoghi: [
      {
        nome: "Dutch Square, Christ Church and Stadthuys",
        testo: "The Dutch centre of the city, with its brick-red buildings: Christ Church, completed in 1753, and the Stadthuys, the old seat of the Dutch government, built in 1650.",
        come: "On foot from the historic centre. The Stadthuys houses a history and ethnography museum.",
        quando: "In the morning, before the crowd.",
        tempo: "1 hour",
        consiglio: "Start here and go up to St. Paul by the side stairs.",
        costo: "RM20 for foreign adults, about €4; RM10 for children (2026).",
        orari: "Tuesday to Sunday 9am-5:30pm, last entry 4:30pm; closed on Mondays.",
        lat: 2.19406,
        lng: 102.24915,
        url: "https://www.perzim.gov.my/",
      },
      {
        nome: "St. Paul's Hill and Porta de Santiago",
        testo: "On the hill stand the ruins of the church that began as a Portuguese chapel in 1521, with Dutch tombstones along the walls. At the foot is the Porta de Santiago, the last part of the A Famosa fortress.",
        come: "On foot, with a short climb. From the top you see the strait.",
        quando: "At sunset, with the light falling over the strait.",
        tempo: "1 hour",
        costo: "free",
        consiglio: "Read the gravestones: they are a summary of the city's history.",
        lat: 2.1928,
        lng: 102.249,
      },
      {
        nome: "Jonker Street",
        testo: "The main street of Chinatown, with antique shops, cafés and, on weekends, a crowded night market.",
        come: "On foot from the centre. The night market runs Friday, Saturday and Sunday evenings.",
        quando: "On weekdays to walk calmly; on weekends for the market.",
        tempo: "1-2 hours",
        consiglio: "Eating on Jonker is not always the best choice: try the side streets.",
        lat: 2.19672,
        lng: 102.24653,
        costo: "Free.",
        orari: "Night market on Friday, Saturday and Sunday from the evening.",
      },
      {
        nome: "Baba & Nyonya Heritage Museum",
        testo: "The house of a Peranakan family, preserved with its original furnishings: carved wood, porcelain and family photos. It tells the story of the Chinese-Malay community born from Chinese merchants marrying local women.",
        come: "On foot from Jonker Street.",
        quando: "Closed on Tuesdays. Other weekdays 10am-4:15pm, weekends 10am-4:45pm (2025).",
        tempo: "1 hour",
        url: "https://www.babanyonyamuseum.com/",
        consiglio: "Check hours and visiting arrangements on the website before going.",
        costo: "About RM20-25, roughly €4-5.",
        orari: "Closed on Tuesdays; other weekdays 10am-4:15pm, Saturday and Sunday 10am-4:45pm.",
      },
      {
        nome: "Cheng Hoon Teng",
        testo: "A historic Chinese temple, still in use; in the nearby streets there are also the Sri Poyatha Moorthi Hindu temple and the Kampung Kling Mosque, founded in 1748 and rebuilt in brick in 1872, with architecture mixing Sumatran, Chinese, Hindu and Malay elements: three cultures a few steps apart.",
        come: "On foot, in the old town, on Jalan Tukang Emas, known as Harmony Street.",
        quando: "In the morning.",
        tempo: "1 hour",
        costo: "free",
        consiglio: "Visit both on the same walk, with a covered head for the mosque.",
        lat: 2.19747,
        lng: 102.24686,
        url: "https://www.chenghoonteng.org.my/",
      },
      {
        nome: "Maritime Museum (Muzium Samudera)",
        testo: "A large replica of the Flor de la Mar, the Portuguese carrack that sank off Malacca in 1511 loaded with the spoils of the conquest. Inside and in the buildings next door, the story of the port: Arab, Chinese and Indian merchants, spices, European rule. It is the museum families like most.",
        come: "On foot along the river, a few minutes from Dutch Square. The same ticket covers the museum's nearby sections.",
        quando: "In the hot hours, to be indoors.",
        tempo: "1 hour",
        costo: "RM20 for foreign adults, about €4; RM10 for children (2026).",
        orari: "Tuesday to Sunday 9am-5:30pm, last entry 4:30pm; closed on Mondays.",
        url: "https://www.perzim.gov.my/",
      },
      {
        nome: "Sultanate Palace",
        testo: "The reconstruction in dark timber, without nails, of the palace of Sultan Mansur Shah, who reigned in the fifteenth century when Malacca was the richest port on the Strait. Inside is the museum of Malay culture: costumes, weapons, court scenes. It tells the story of Malacca before the Europeans.",
        come: "On foot at the foot of St. Paul's Hill, on the side opposite the Porta de Santiago. Shoes off inside.",
        quando: "In the morning, before the climb to St. Paul's.",
        tempo: "45 minutes",
        costo: "RM20 for foreign adults, about €4; RM10 for children (2026).",
        orari: "Tuesday to Sunday 9am-5:30pm, last entry 4:30pm; closed on Mondays.",
        lat: 2.1929,
        lng: 102.2504,
        url: "https://www.perzim.gov.my/",
      },
      {
        nome: "Malacca River cruise",
        testo: "The boat that travels about 9 km up the river past houses painted with murals, restored warehouses, bridges and the village of Kampung Morten. In the evening, with the lights on the banks, it is the most relaxing way to see the city.",
        come: "From the jetty near the Maritime Museum or the other landings along the river; tickets at the counter or online.",
        quando: "After sunset, with the banks lit up.",
        tempo: "45 minutes",
        orari: "Daily 9am-11pm.",
        url: "https://www.melakarivercruise.my/",
      },
      {
        nome: "Kampung Morten",
        testo: "A traditional Malay village left in the middle of the city, on a bend of the river: wooden houses on stilts with steep roofs, gardens and decorated staircases. It is lived in, and some families open their home to visitors.",
        come: "On foot along the river walk, about 15 minutes from Jonker Street, or on the cruise.",
        quando: "Late afternoon, then back along the river at sunset.",
        tempo: "45 minutes",
        lat: 2.20339,
        lng: 102.25103,
        consiglio: "It is a residential area: no photos inside the yards without asking.",
      },
      {
        nome: "Kampung Hulu Mosque",
        testo: "Dating from 1728, it is one of the oldest mosques in Malaysia still in use. It has the tiered pyramid roof typical of Javanese mosques and a minaret that looks like a pagoda: architecture mixing Malay, Chinese and Hindu influences, like nearby Kampung Kling.",
        come: "On foot in northern Chinatown. Non-Muslims enter outside prayer times, in covered clothing.",
        quando: "In the morning, away from Friday prayers.",
        tempo: "20 minutes",
        lat: 2.19925,
        lng: 102.24761,
      },
      {
        nome: "Menara Taming Sari",
        testo: "An 80-metre revolving observation tower: the cabin rotates as it climbs and in a few minutes shows the old town, the river, the strait and the artificial islands. There is nothing historic about it, but it helps you understand the shape of the city.",
        come: "On foot from Dutch Square, towards the seafront.",
        quando: "At sunset, with the light over the strait.",
        tempo: "30 minutes, with a 7-minute ride",
        costo: "From RM20 for adults, about €4 (2026).",
        orari: "Weekdays 9am-10pm; weekends and public holidays 9am-11pm.",
        lat: 2.19083,
        lng: 102.24711,
        url: "https://www.menaratamingsari.com/",
      },
      {
        nome: "Bukit China",
        testo: "The hill that, according to tradition, the sultan gave to the Chinese princess Hang Li Po and her retinue in the fifteenth century. Today it is one of the largest Chinese cemeteries outside China, with thousands of horseshoe-shaped tombs among the trees. At its foot are the sultan's well and the Sam Po Kong temple.",
        come: "On foot or by Grab from the centre, about 1 km east of Jonker Street. Paths between the tombs lead to the top.",
        quando: "Early morning, when the hill is full of people walking and exercising.",
        tempo: "1 hour",
        lat: 2.2,
        lng: 102.2577,
        consiglio: "Respect the graves: stay on the paths, not on the burials.",
      },
      {
        nome: "Portuguese Settlement",
        testo: "The seaside quarter where the descendants of the Portuguese who arrived in 1511 live, still speaking Kristang, a Portuguese creole. Low houses, crosses on the doors, a square with seafood restaurants. At the end of June it celebrates the Festa de San Pedro, with decorated boats.",
        come: "About 3 km southeast of the centre, 10 minutes by Grab.",
        quando: "In the evening, for grilled fish in the square.",
        tempo: "1-2 hours",
        lat: 2.18583,
        lng: 102.26583,
        consiglio: "Try devil curry, the spicy curry of Kristang cooking.",
      },
      {
        nome: "Masjid Selat (Straits Mosque)",
        testo: "A modern mosque built on stilts over the water, on the artificial island of Pulau Melaka, opened in 2006. At high tide it seems to float; at sunset the light behind the minaret draws many photographers.",
        come: "About 3 km south of the centre, by Grab. Non-Muslims enter outside prayer times, in covered clothing; women with their heads covered.",
        quando: "At sunset, staying outside during the evening prayer.",
        tempo: "45 minutes",
        lat: 2.17889,
        lng: 102.24917,
      },
    ],
    programmi: [
      {
        titolo: "1 day",
        tappe: [
          "Morning: Dutch Square, Christ Church and the Stadthuys museum",
          "Sultanate Palace, then up St. Paul's Hill and the Porta de Santiago",
          "Nyonya lunch",
          "Early afternoon: Baba & Nyonya Museum",
          "Cheng Hoon Teng, Kampung Kling and Kampung Hulu",
          "Evening: Jonker Street and a cruise on the lit-up river",
        ],
      },
      {
        titolo: "2 days",
        tappe: [
          "Day 1: as above",
          "Day 2: Bukit China early, then the Maritime Museum in the hot hours",
          "Kampung Morten along the river in the afternoon",
          "Sunset at Masjid Selat",
          "Dinner at the Portuguese Settlement",
        ],
      },
      {
        titolo: "3 days",
        tappe: [
          "Days 1-2: as above",
          "Day 3: morning trip to Pulau Besar",
          "Menara Taming Sari at sunset",
          "A last satay celup dinner",
        ],
      },
    ],
    zone: [
      {
        nome: "Chinatown and Jonker Street",
        perChi: "those who want to be in the heart of the city",
        testo: "Guesthouses in historic houses, many close to everything. Noisy at weekends.",
        fascia: "€25-90",
      },
      {
        nome: "Riverside",
        perChi: "those looking for a river view",
        testo: "Hotels with river views, quieter. A bit further from Jonker Street.",
        fascia: "€50-150",
      },
      {
        nome: "Bandar Hilir",
        perChi: "those who want a modern hotel close to the centre",
        testo: "Large hotels and malls between Dutch Square and the sea, near the Menara Taming Sari. Convenient but without atmosphere.",
        fascia: "€40-100",
      },
    ],
    sapori: [
      {
        nome: "Chicken rice ball",
        testo: "Rice shaped into balls and served with poached chicken. The local version of chicken rice."
      },
      {
        nome: "Nyonya laksa",
        testo: "Noodles in coconut and prawn broth, typical of Peranakan cooking."
      },
      {
        nome: "Cendol",
        testo: "Shaved ice, coconut milk, palm syrup and green jellies. A much-loved dessert in Malacca."
      },
      {
        nome: "Satay celup",
        testo: "Skewers cooked at the table in a pot of boiling sauce. A Malacca specialty."
      }
    ],
    attenzioni: [
      "From Friday to Sunday the city is crowded with day-trippers: if you can, come on weekdays.",
      "The trishaws decorated with lights and loud music are an attraction: agree the price before getting on.",
      "Do not make it a day trip from Kuala Lumpur: you miss the evening, when the coaches leave.",
      "The heat is strong at midday: carry water and cover your head."
    ],
    gite: [
      {
        nome: "Pulau Besar",
        distanza: "about 20 km, then 15 minutes by boat",
        come: "By Grab or taxi to the Anjung Batu jetty in Umbai, then the ferry to the island.",
        testo: "A small island off the coast, with quiet beaches, trails and tombs of Muslim saints visited by pilgrims. Half a day of sea and silence after the crowded centre.",
      },
      {
        nome: "Port Dickson",
        distanza: "about 90 km, 1.5 hours by car",
        come: "By car or with a driver; buses from Melaka Sentral are slower.",
        testo: "The beach resort closest to Kuala Lumpur, with long beaches and the Tanjung Tuan lighthouse. The sea is average: you stop here for a rest day on the way north.",
      },
    ],
    faq: [
      {
        domanda: "How many days do you need in Malacca?",
        risposta: "One full day is enough for the old town; with two you add museums, Kampung Morten and an unhurried evening on the river. Stay at least one night.",
      },
      {
        domanda: "Can you visit Malacca as a day trip from Kuala Lumpur?",
        risposta: "You can, with about 2 hours by bus each way, but you see the city in its hottest and most crowded hours and miss the evening, which is the best time.",
      },
      {
        domanda: "When is the Jonker Street night market?",
        risposta: "Friday, Saturday and Sunday from the evening. On other days the street is quieter and easier to walk.",
      },
      {
        domanda: "Malacca or Penang?",
        risposta: "Malacca if time is short or you travel overland to Singapore; Penang if you have two or three days and also come for the food.",
      },
      {
        domanda: "How much are Malacca's museums?",
        risposta: "State museums such as the Stadthuys, the Maritime Museum and the Sultanate Palace cost RM20 each for foreign adults and close on Mondays. The Baba & Nyonya Heritage Museum is private and closes on Tuesdays.",
      },
      {
        domanda: "How do you get from Malacca to Singapore?",
        risposta: "By direct bus, about 4-5 hours including the border. The SG Arrival Card is filled in online in the three days before arrival.",
      },
    ],
    esperienzeSlugs: [],
    tripSlugs: ['malesia-singapore'],
    imageAlt: 'The Malacca river among the colorful houses of the historic center, with a tourist boat',
    immagine: '/images/malesia/malacca.jpg',
  },
  {
    slug: 'cameron-highlands',
    paeseSlug: 'malesia',
    ordine: 4,
    nome: 'Cameron Highlands',
    tipologia: ['natura', 'montagna', 'trekking'],
    giorniConsigliati: '2 days',
    visitataPersonalmente: true,
    introduzione:
      "The plateau where the British took refuge from the heat: tea plantations as far as the eye can see, strawberry greenhouses, mossy forest and a cool climate in the evening. It's one of the few places on the peninsula where you need a sweatshirt.",
    percheAndarci:
      "After a few days of equatorial heat the physical relief is felt, and the tea plantations that roll down the hills in waves are a much-photographed landscape. The mossy forest, the highland moss forest, is something else entirely.",
    cosaVedere: [
      'The tea plantations, with the green terraces following the hills',
      'The mossy forest on Gunung Brinchang, a highland wood covered in moss and ferns, walkable on a boardwalk',
      'The strawberry farms and greenhouses, the plateau\'s other typical produce',
      "The Brinchang market, with the plateau's produce",
    ],
    cosaFare: [
      "Visit a plantation with a tasting and a view over the terraces (there's a dedicated experience page)",
      'Walk in the mossy forest in the morning, when the fog is still among the trees',
      "One of the numbered trails in the area, from easy to quite demanding",
      "Look for the rafflesia, a giant flower, with a local guide: it blooms in periods and isn't guaranteed",
    ],
    doveDormire:
      "Tanah Rata is the most convenient town and has the widest offer; Brinchang is closer to the plantations but more anonymous. Rooms rarely have heating: at night it's really cold and blankets matter more than stars.",
    doveMangiare:
      "The plateau has its own food identity tied to the climate: steamboat, the pot of boiling broth in the middle of the table where vegetables and meat are cooked, is what everyone eats in the evening because it's cold, and it's the right thing to do. For the rest, tea and scones in the plantations' tea rooms (a colonial legacy that here isn't a pose) and strawberries in every possible form, including those it would be better to avoid.",
    comeArrivare:
      "Buses from Kuala Lumpur (TBS terminal) reach Tanah Rata in about 4 hours, from Ipoh in about 2 and from Penang in 4-5; book ahead at weekends. By ETS train you reach Ipoh or Tapah Road, then a taxi or bus up the hill. The last stretch is a mountain road with many hairpins: those prone to car sickness will feel it.",
    comeSpostarsi:
      "Distances between points of interest are awkward on foot and public transport is sparse: almost everyone joins a half-day tour or takes a taxi for the day. Grab works intermittently.",
    periodoMigliore:
      'all year, with cool, stable temperatures. Rain is frequent in the afternoon in every season: outings should be scheduled for the morning.',
    costi:
      "BOH plantations free to enter, Mossy Forest about RM30 for foreigners, trails free; compare half-day tours between the Tanah Rata agencies. Daily budget per person in a double room: €25-40 with a Tanah Rata guesthouse and local food, €50-80 with a hotel in Brinchang and guided tours, from €120 in colonial resorts.",
    erroriDaEvitare: [
      'Going on a weekend or during Malaysian school holidays: the plateau is a much-loved domestic destination and the hairpin roads turn into a line of cars',
      "Bringing nothing warm: here, the only place on the trip, the evening is freezing",
      'Booking the cheapest tours for the mossy forest, which often only take you to the crowded boardwalk near the tower instead of the real part',
      "Expecting unspoiled landscapes: the plateau is heavily farmed and in some areas plastic greenhouses have eaten the view",
    ],
    miaEsperienza:
      "The Cameron Highlands work mostly by contrast: we arrived after days of humid heat and in the evening we slept under a blanket, which by then felt like a luxury. The tea plantations are beautiful, with green terraces rolling down in waves, and the tea room overlooking the hills is one of those colonial things that don't feel out of place here. The mossy forest is the part that surprises most (a dwarf forest at 2,000 meters completely covered in moss, with fog among the branches) and also the one where it pays to be practical: there are two mossy forests, the real one and the tourist boardwalk next to the tower's parking lot, and the cheapest tours only go to the second. There's also the other side of the coin: the plateau is agricultural and in some stretches plastic greenhouses cover entire slopes. It's a farmed area with some beautiful pieces in it, not a national park. To be honest, the Cameron Highlands didn't really thrill us, but we were also tired.",
    luoghi: [
      {
        nome: "Tea plantations",
        testo: "Hills covered in tea terraces as far as the eye can see, such as the BOH Sungai Palas plantation, where the trail to the mossy forest also starts. Some plantations have a tea room with a view.",
        come: "By car or tour from Tanah Rata or Brinchang. Narrow mountain roads.",
        quando: "In the morning, with less mist and fewer people.",
        tempo: "2 hours",
        costo: "free entry; tea and cakes extra",
        orari: "BOH Sungei Palas: 8.30am-4.30pm, closed on Mondays; open on some holidays.",
        url: "https://bohtea.com/visit-our-tea-gardens/",
        lat: 4.51638,
        lng: 101.41625,
        consiglio: "Have tea on the terrace and look at the hills for half an hour: it is the best part.",
      },
      {
        nome: "Mossy Forest on Gunung Brinchang",
        testo: "A highland forest near the top of Gunung Brinchang, covered in moss, ferns and wild orchids, with mist among the branches. It's walked on a wooden boardwalk.",
        come: "By 4x4 or guided tour from Tanah Rata or Brinchang. Ask to be taken to the real part, not just to the boardwalk next to the tower car park.",
        quando: "Early in the morning: the mist rises by midday.",
        tempo: "2-3 hours",
        costo: "about RM30 for foreign adults up to the end of the boardwalk (about €6, rate reported by tour operators)",
        orari: "Daily 8am-5pm (Pahang Forestry Department).",
        url: "https://www.forestry.gov.my/en/pahang/taman-eko-rimba-mossy",
        lat: 4.50064,
        lng: 101.38919,
        consiglio: "Prefer a guided tour with an extra hour: the cheapest tours only go to the crowded boardwalk.",
      },
      {
        nome: "Strawberry farms and greenhouses",
        testo: "Growing strawberries and vegetables is the plateau's other typical activity. You visit greenhouses, eat strawberries and buy honey and tea.",
        come: "By car or tour, along Brinchang's main road.",
        quando: "In the morning.",
        tempo: "1 hour",
        lat: 4.49618,
        lng: 101.38628,
        consiglio: "Do not expect untouched landscape: many areas are covered by plastic greenhouses.",
      },
      {
        nome: "Brinchang and the market",
        testo: "One of the main towns on the plateau, with a local produce market, a night market and restaurants serving steamboat.",
        come: "On foot in Brinchang or by bus from Tanah Rata.",
        quando: "Late afternoon and evening.",
        tempo: "2 hours",
        costo: "free",
        lat: 4.491,
        lng: 101.3885,
        consiglio: "Bring a sweater: it is cold in the evening.",
      },
      {
        nome: "Kea Farm market",
        testo: "A row of stalls along the main road below the greenhouses, with strawberries, sweet corn, sweet potatoes, plants, honey and souvenirs. It is the busiest market for highland produce.",
        come: "On the road between Brinchang and the Sungei Palas plantation, by car or with tours.",
        quando: "In the morning, with freshly picked produce.",
        tempo: "45 minutes",
        costo: "free",
        lat: 4.50438,
        lng: 101.4067,
      },
      {
        nome: "Sam Poh Temple",
        testo: "A Chinese Buddhist temple on a hill above Brinchang, with golden statues, stone lions and a view over the town's roofs and the greenhouses.",
        come: "Uphill on foot from Brinchang, 10-15 minutes.",
        quando: "In the morning or at sunset.",
        tempo: "30 minutes",
        costo: "free entry",
        lat: 4.48885,
        lng: 101.39112,
      },
      {
        nome: "Time Tunnel",
        testo: "A small private museum full of everyday objects from 20th-century Malaysia, reconstructed shops and photos of the colonial highlands. Naive but fun when it rains.",
        come: "On the edge of Brinchang, towards Kea Farm.",
        quando: "On rainy afternoons.",
        tempo: "1 hour",
        lat: 4.49729,
        lng: 101.39526,
      },
      {
        nome: "Robinson Falls and Trail 9",
        testo: "A waterfall at the end of a short forest path, a few minutes from Tanah Rata. From here Trail 9A drops through the forest to the BOH Habu plantation.",
        come: "On foot from the bottom of Tanah Rata, following the road towards the power station.",
        quando: "In the morning, before the afternoon rain.",
        tempo: "1-3 hours depending on the route",
        costo: "free",
        lat: 4.4636,
        lng: 101.38775,
        consiglio: "Highland trails close and reopen for landslides and maintenance: ask in town which ones are open.",
      },
      {
        nome: "Gunung Jasar and Trail 10",
        testo: "Tanah Rata's easiest trail climbs in about an hour to the summit of Gunung Jasar, at about 1,700 metres, through the forest, with a few views over the hills.",
        come: "From the start of Trail 10, above the town.",
        quando: "Early morning, as the mist lifts.",
        tempo: "2-3 hours return",
        costo: "free",
        lat: 4.47818,
        lng: 101.36096,
        consiglio: "Mud and roots: hiking shoes and something for the rain.",
      },
      {
        nome: "Tanah Rata",
        testo: "The highlands' main town, at about 1,440 metres, with the bus station, guesthouses, Indian and Chinese restaurants and the start of several trails. It is the easiest base for those not driving.",
        come: "Buses from Kuala Lumpur, Ipoh and Penang arrive here.",
        quando: "In the evening, for dinner.",
        tempo: "1 hour",
        costo: "free",
        lat: 4.47069,
        lng: 101.37769,
      },
    ],
    programmi: [
      {
        titolo: "1 day",
        tappe: [
          "Mossy Forest with a guided tour at dawn",
          "Sungei Palas plantation with tea on the terrace",
          "Kea Farm market and a strawberry farm",
          "Afternoon in Brinchang and at Sam Poh Temple",
          "Evening: steamboat",
        ],
      },
      {
        titolo: "2 days",
        tappe: [
          "Day 1: the day above",
          "Day 2: Trail 10 to Gunung Jasar in the morning",
          "Robinson Falls in the afternoon",
          "Evening in Tanah Rata",
        ],
      },
      {
        titolo: "3 days",
        tappe: [
          "Days 1-2: as above",
          "Day 3: plantations along the Ringlet road",
          "Time Tunnel if it rains",
          "Leave for Ipoh in the afternoon",
        ],
      },
    ],
    zone: [
      {
        nome: "Tanah Rata",
        perChi: "anyone who wants to be close to trails and buses",
        testo: "The centre with hostels and guesthouses, convenient for excursions and restaurants. A bit busy.",
        fascia: "€20-70",
      },
      {
        nome: "Brinchang",
        perChi: "anyone who wants to be near the Mossy Forest and the market",
        testo: "Quieter, with mid-range hotels and colder in the evening.",
        fascia: "€40-120",
      },
      {
        nome: "Kea Farm and Tringkap",
        perChi: "those travelling by car who want resorts",
        testo: "Resorts and apartments with hill views north of Brinchang, close to plantations and greenhouses. Outside the towns, you need a car.",
        fascia: "€50-150",
      },
    ],
    sapori: [
      {
        nome: "Steamboat",
        testo: "A pot of boiling broth in the middle of the table where you cook meat, fish and vegetables. Ideal for the cold evenings of the plateau."
      },
      {
        nome: "Scones with strawberries and cream",
        testo: "A British legacy, served in the tea rooms of the plantations."
      },
      {
        nome: "Plantation tea",
        testo: "Local black tea, served in the plantation tea rooms."
      },
      {
        nome: "Murtabak",
        testo: "A pancake stuffed with meat and egg, of Indian Muslim origin. Found in the places of Tanah Rata and Brinchang."
      }
    ],
    attenzioni: [
      "On weekends and Malaysian school holidays the winding roads jam: come on a weekday.",
      "Evenings are cool, and cold higher up: bring something warm.",
      "For those prone to car sickness: the road up is full of hairpin bends.",
      "Choose a Mossy Forest tour that reaches the real part and not just the boardwalk near the car park."
    ],
    faq: [
      {
        domanda: "How many days do you need in the Cameron Highlands?",
        risposta: "Two days: one for the Mossy Forest, plantations and markets, one for a trail and some rest. A third lets you go down to Ipoh at leisure.",
      },
      {
        domanda: "Is it better to stay in Tanah Rata or Brinchang?",
        risposta: "Tanah Rata for buses, trails and restaurants; Brinchang to be closer to the Mossy Forest and the night market.",
      },
      {
        domanda: "How much is the Mossy Forest?",
        risposta: "Operators report about RM30 for foreign adults up to the end of the boardwalk; the part beyond requires a forestry permit. It is open from 8am to 5pm.",
      },
      {
        domanda: "When is the BOH Sungei Palas plantation open?",
        risposta: "From 8.30am to 4.30pm, closed on Mondays except some holidays. Entry is free; you pay for tea and cakes.",
      },
      {
        domanda: "Is it cold in the Cameron Highlands?",
        risposta: "Cool by day, and in the evening it often drops below 15 degrees. You need a sweater or light jacket all year.",
      },
      {
        domanda: "Do you need a tour or can you go independently?",
        risposta: "Public transport is sparse: take a half-day tour, a taxi for the day or rent a car. The trails near Tanah Rata can be walked.",
      },
    ],
    gite: [
      {
        nome: "Ipoh",
        distanza: "about 90 km, 2 hours by car or bus",
        come: "By bus from Tanah Rata or by car on the Simpang Pulai road.",
        testo: "The city of limestone cave temples, an old town with murals and white coffee. A good stop on the way down from the highlands.",
      },
      {
        nome: "Lata Iskandar Waterfall",
        distanza: "about 30 km, 40 minutes by car",
        come: "On the old road towards Tapah, by car or as a bus stop.",
        testo: "A waterfall tumbling over rocks beside the mountain road, with stalls of fruit and Orang Asli products.",
      },
      {
        nome: "Kellie's Castle",
        distanza: "about 80 km, 1.5-2 hours by car",
        come: "By car towards Batu Gajah, near Ipoh.",
        testo: "The unfinished mansion of an early-20th-century Scottish planter, left half-built after his death. Red-brick ruins among the plantations.",
      },
    ],
    esperienzeSlugs: ['piantagioni-te-cameron'],
    tripSlugs: ['malesia-singapore'],
    imageAlt: 'The forest-covered hills of the Cameron Highlands seen from a viewpoint',
    immagine: '/images/malesia/cameron-highlands.jpg',
  },
  {
    slug: 'taman-negara',
    paeseSlug: 'malesia',
    ordine: 5,
    nome: 'Taman Negara',
    tipologia: ['natura', 'giungla', 'trekking'],
    giorniConsigliati: '2-3 days',
    visitataPersonalmente: true,
    introduzione:
      "An ancient rainforest, in the heart of the Malay peninsula. You get there by boat along the river, and that already says a lot about what to expect.",
    percheAndarci:
      "It's real jungle, reachable from Kuala Lumpur, and the canopy walkway suspended between the trees is one of the few ways to see a rainforest from above instead of from below, where you see almost nothing.",
    cosaVedere: [
      'The canopy walkway, suspended among the treetops',
      'Bukit Teresek, the scenic climb above the forest canopy',
      'The Lata Berkoh rapids, reached by boat upriver',
      'An Orang Asli village, the indigenous communities of the peninsula, with a blowpipe demonstration',
      "The Gua Telinga caves, crawled through, for those who aren't afraid of tight spaces",
    ],
    cosaFare: [
      "Walk the canopy walkway early in the morning (there's a dedicated experience page)",
      'Guided night walk in the forest, the moment when animals are really seen',
      'Longboat trip up the river to the rapids',
      'Multi-day trek to the hides, the observation posts where you sleep waiting for wildlife',
    ],
    doveDormire:
      "Kuala Tahan, the village on the opposite bank from the park entrance, has the budget accommodations and the floating restaurants; inside the park there is the official resort, pricier but with the advantage of already being on the right side of the river in the morning.",
    doveMangiare:
      "At Kuala Tahan you eat in the floating restaurants moored on the river, serving simple Malay food at low prices with the current passing under the tables. Inside the park the offer is limited and expensive. For long treks you bring everything from outside: water included, because along the trails there's nothing.",
    comeArrivare: "From Kuala Lumpur you leave early in the morning by bus to Jerantut, about three and a half hours, then a short minivan ride to Kuala Tembeling jetty and the longboat on the Tembeling River, two to three hours upstream to Kuala Tahan. Many agencies in the capital sell the combined bus-and-boat package, which coordinates the times. When the river is low the boats do not run and you arrive by minivan on the road to Kuala Tahan.",
    comeSpostarsi: "On foot in the park and by boat on the river: there are no roads. To cross from Kuala Tahan to the entrance there are frequent, cheap small boats.",
    periodoMigliore:
      'the driest window is mid-year. At the end of the year the rains are heavy and some activities are suspended; the river level affects boat trips upriver.',
    costi: "Park entry permit of a few ringgit, bought at the headquarters and often included in packages; canopy walkway, night walk and boat trips are paid separately. Budget: about €30-40 a day with a guesthouse in Kuala Tahan and dinners at the floating restaurants. Mid-range: €60-90 with a chalet, night walk and a boat trip. High: over €130 with the resort inside the park and a private guide.",
    erroriDaEvitare: [
      "Expecting to see tigers, elephants or tapirs: they're there, but sightings are extremely rare and anyone who arrives with that idea goes back disappointed. Here you hear more than you see",
      'Going without leech socks in the wet season: land leeches are numerous and come from below',
      'Doing the canopy walkway in the middle of the day, when there is a line on the walkways and you pass one at a time',
      "Underestimating the night walk: it's the moment when the forest comes alive, and almost everyone skips it out of tiredness",
    ],
    miaEsperienza:
      "Taman Negara has to be approached with the right expectations, because it's the stop that disappoints anyone who arrives thinking of a documentary. The rainforest is extremely dense and to the side you see only a few meters: you hear cicadas, distant gibbons, birds, but of big animals you see almost nothing. What makes it memorable are the longboat crossing to get there, two and a half hours against the current between two walls of green, and the canopy walkway, the only way to look at the forest from above and grasp its layered structure. It should be done at opening, because later you pass one at a time with a line behind you. The night walk is the part almost everyone skips, and it's the one that's worth it: with a flashlight you see spiders, snakes, eyes reflecting in the dark, and the forest that is silent by day becomes very loud. One last practical thing: the leeches are there and climb up from your feet, and the dedicated socks are not an excess of zeal.",
    luoghi: [
      {
        nome: "Canopy walkway",
        testo: "A walkway suspended among the treetops. It's the only way to look at the forest from above and understand its layered structure.",
        come: "On foot from Kuala Tahan village, along a forest trail. The permit is bought at the visitor centre; people cross a few at a time.",
        quando: "At opening: later you go with a queue behind you.",
        tempo: "2-3 hours",
        consiglio: "Go at opening to have the walkway almost empty.",
        orari: "Saturday to Thursday 9:30-15:00, last ticket at 14:00; closed on Fridays for maintenance and in bad weather. Closed since September 2024; local operators report that the new Seberang Ara walkway opened on 22 June 2026, but there is no official announcement yet: ask at the headquarters. Children under 7 are not admitted.",
        lat: 4.3928,
        lng: 102.4106,
      },
      {
        nome: "Bukit Teresek",
        testo: "A steep climb above the forest canopy, with steps and roots. From the top you see the green expanse and the river.",
        come: "On foot from Kuala Tahan, on the same trail as the canopy walkway, with one more stretch.",
        quando: "Early in the morning, for the cool.",
        tempo: "2 hours",
        consiglio: "Bring water and high socks against leeches.",
        lat: 4.3999,
        lng: 102.4079,
      },
      {
        nome: "Lata Berkoh",
        testo: "Rapids upstream of the village, reached by going up the river in a longboat. The boat ride, against the current between two walls of forest, is already part of the visit.",
        come: "By longboat from the village, at times agreed with operators. The river level decides whether you can go.",
        quando: "In the morning. In the rainy season the trips stop.",
        tempo: "half a day",
        consiglio: "Ask several operators whether the trip is confirmed before booking.",
        lat: 4.4433,
        lng: 102.3849,
      },
      {
        nome: "Night walk",
        testo: "A night walk with a guide and flashlight in the forest: spiders, insects, snakes and frogs, and with luck a mammal. It is when the forest comes alive.",
        come: "With a park guide or authorized operator, from the village.",
        quando: "After sunset, for a couple of hours.",
        tempo: "2 hours",
        consiglio: "It is the part almost everyone skips out of tiredness and it is the one worth doing.",
        lat: 4.3853,
        lng: 102.4002,
      },
      {
        nome: "Orang Asli village and Gua Telinga",
        testo: "The indigenous communities of the peninsula still live in the area; a visit with a blowpipe demonstration is the most common form. Gua Telinga is a cave you crawl through, with bats.",
        come: "With authorized operators, by boat. The cave visit requires not minding tight spaces.",
        quando: "In the morning.",
        tempo: "half a day",
        consiglio: "Choose an operator who brings money to the community and does not stage a show.",
        lat: 4.3745,
        lng: 102.3875,
      },
      {
        nome: "Kuala Tahan and the floating restaurants",
        testo: "The village of a few streets on the bank opposite the park entrance, with guesthouses, small shops and the offices where activities are booked. In the evening you eat at the floating restaurants moored on the river, with the current running under the tables.",
        come: "You arrive by boat from Kuala Tembeling or by minivan from Jerantut; to enter the park you cross the river on the shuttle boats.",
        quando: "On the evening you arrive, to buy the permit and book the night walk.",
        tempo: "Base for the whole stay",
        lat: 4.3823,
        lng: 102.4017,
        consiglio: "The ATM in the village is unreliable: arrive with cash for all your days.",
      },
      {
        nome: "The Tembeling River by longboat",
        testo: "The trip upstream from Kuala Tembeling to Kuala Tahan, two to three hours against the current in a long, narrow boat between two walls of forest. It is the best part of arriving and worth it on its own.",
        come: "Minibus from Kuala Lumpur or Jerantut to Kuala Tembeling jetty, then the boat; many agencies sell the combined package.",
        quando: "Late-morning departure; services depend on the river level and have been reduced in recent years.",
        tempo: "2-3 hours",
        lat: 4.0746,
        lng: 102.323,
        consiglio: "Check that the boat is running before booking: when the water is low you can only arrive by road.",
      },
      {
        nome: "Bumbun Tabing",
        testo: "One of the park's observation hides, a hut on stilts overlooking a clearing where animals come to drink and lick salt. You can stop to watch for a few hours or, with a permit, spend the night.",
        come: "On foot from Kuala Tahan, about an hour and a half through the forest beyond the canopy walkway.",
        quando: "At dawn or dusk, in silence.",
        tempo: "Half a day or one night",
        lat: 4.4088,
        lng: 102.4038,
        consiglio: "Sightings are not guaranteed: bring patience, a torch and something to eat.",
      },
      {
        nome: "Gunung Tahan",
        testo: "The highest peak in Peninsular Malaysia, 2,187 metres, in the heart of the park. From Kuala Tahan it is reached on a multi-day trek across rivers and ridges, only with a licensed guide.",
        come: "Organised trek with a guide and permit, starting from Kuala Tahan or Merapoh.",
        quando: "In the drier season, mid-year; at the end of the year the route closes for the rains.",
        tempo: "7-9 days from Kuala Tahan",
        lat: 4.633,
        lng: 102.235,
      },
    ],
    programmi: [
      {
        titolo: "2 days",
        tappe: [
          "Day 1: arrive by boat from Kuala Tembeling (about 2.5 hours on the river), permit at the headquarters, night walk",
          "Day 2: canopy walkway at opening time, Bukit Teresek, lunch in the village, leave in the afternoon",
        ],
      },
      {
        titolo: "3 days",
        tappe: [
          "Days 1-2: as above",
          "Day 3: boat to Lata Berkoh and a swim in the rapids",
          "Afternoon: Orang Asli village and Gua Telinga",
          "Evening: Bumbun Tabing at dusk",
        ],
      },
      {
        titolo: "4 days",
        tappe: [
          "Days 1-3: as above",
          "Day 4: a night in a hide or a trek towards Kuala Trenggan, back by boat",
          "Minivan to the Cameron Highlands or Kuala Lumpur",
        ],
      },
    ],
    zone: [
      {
        nome: "Kuala Tahan (village side)",
        perChi: "those who want a cheap bed and restaurants nearby",
        testo: "Guesthouses and chalets on the river opposite the park, with floating restaurants. Noisy and simple.",
      },
      {
        nome: "Inside the park",
        perChi: "those who want to stay inside the park",
        testo: "Resort with chalets, close to the trails and already on the right side of the river in the morning. More expensive, with little choice of food.",
      },
      {
        nome: "Hides and inner lodges",
        perChi: "wildlife seekers",
        testo: "Observation hides and lodges further upstream, reached on foot or by boat, for those who want to sleep in the forest. You need a permit, a sleeping bag and supplies.",
      },
    ],
    sapori: [
      {
        nome: "Grilled river fish",
        testo: "Tembeling fish grilled over charcoal, served in the floating restaurants of Kuala Tahan."
      },
      {
        nome: "Nasi campur",
        testo: "Rice with many small dishes of your choice, pointed out at the counter. A simple, cheap meal."
      },
      {
        nome: "Teh tarik",
        testo: "Tea with condensed milk «pulled» from one glass to another. Ordered everywhere."
      },
      {
        nome: "Mee goreng",
        testo: "Stir-fried noodles with vegetables and egg. The dish that is almost always available."
      }
    ],
    attenzioni: [
      "Leeches are numerous in the wet season: proper socks, and check your legs at the end of the day.",
      "Do not expect to see tigers or elephants: sightings are extremely rare.",
      "Almost no ATMs in the village: bring cash from Kuala Lumpur or Jerantut.",
      "In the rainy season, at the end of the year, the rivers rise and some activities are suspended: ask locally."
    ],
    gite: [
      {
        nome: "Kuala Trenggan and Bumbun Kumbang",
        distanza: "about 9 km upstream, half an hour by boat",
        come: "Boat from Kuala Tahan one way and back on foot along the river trail, or the other way round.",
        testo: "A lodge deep in the forest and one of the park's most remote hides. The trail back is long and humid, but far less busy than those around the headquarters.",
      },
      {
        nome: "Kuala Keniam",
        distanza: "about 1-1.5 hours upstream by boat",
        come: "Boat hired in Kuala Tahan with a guide.",
        testo: "The deepest area reachable in a day, with limestone caves and trails where you meet hardly anyone. Arrange it the day before with the village operators.",
      },
    ],
    faq: [
      {
        domanda: "Is the canopy walkway open?",
        risposta: "It has been closed since September 2024. Local operators report that the new walkway opened on 22 June 2026, but the park hasn't confirmed it officially: ask at the headquarters before planning the day. When open, it runs Saturday to Thursday from 9:30 to 15:00, is closed on Fridays and is suspended in bad weather.",
      },
      {
        domanda: "How do I get to Taman Negara from Kuala Lumpur?",
        risposta: "Bus to Jerantut, minivan to Kuala Tembeling and longboat up the river to Kuala Tahan. Many agencies sell the combined package; when the river is low you arrive by road only.",
      },
      {
        domanda: "How many days do I need?",
        risposta: "Two days are enough for the canopy walkway, Bukit Teresek and the night walk. With three you add the Lata Berkoh rapids or a night in a hide.",
      },
      {
        domanda: "Will I see animals?",
        risposta: "Few, especially by day. The guided night walk is when you see most: insects, spiders, snakes, frogs and sometimes a mammal.",
      },
      {
        domanda: "Are leeches a problem?",
        risposta: "In the wet season and after rain they are almost guaranteed. They transmit no known diseases: leech socks and checking your legs at the end of the day are enough.",
      },
      {
        domanda: "Are there ATMs in Kuala Tahan?",
        risposta: "Do not count on it. Better to withdraw in Kuala Lumpur or Jerantut and bring cash for the whole stay.",
      },
    ],
    esperienzeSlugs: ['canopy-walkway-taman-negara'],
    tripSlugs: ['malesia-singapore'],
    imageAlt: 'The Taman Negara rainforest seen from Teresek hill, with mountains on the horizon',
    immagine: '/images/malesia/taman-negara.jpg',
  },
  {
    slug: 'langkawi',
    paeseSlug: 'malesia',
    ordine: 6,
    nome: 'Langkawi',
    tipologia: ['mare', 'isole', 'natura'],
    giorniConsigliati: '3 days',
    visitataPersonalmente: true,
    introduzione:
      "An archipelago of many islands in the north of the Strait of Malacca, next to the Thai border: beaches, mangroves, a UNESCO geopark of limestone formations and a very steep cable car that climbs a ridge with a curved suspension bridge.",
    percheAndarci:
      "It's a west-coast island reachable without complications, it works even in the season when the Perhentians close, and the boat ride through the mangroves shows a Malaysia different from the one of the beaches.",
    cosaVedere: [
      'The Sky Bridge, the curved pedestrian bridge suspended above the forest, reached by the Machinchang cable car',
      'The Kilim mangrove geopark, with the limestone formations and caves',
      'The well-equipped Pantai Cenang beach and the quieter ones in the north',
    ],
    cosaFare: [
      'Boat ride in the Kilim mangroves, with sea eagles and limestone caves',
      'Cable car and Sky Bridge, better in the morning before the haze arrives',
      'Island hopping among the nearby islands',
    ],
    doveDormire:
      'Pantai Cenang for services, restaurants and evening life; the north coast around Datai and Tanjung Rhu for resorts and real quiet; Kuah for low prices and proximity to the port, but without a decent beach.',
    doveMangiare:
      "The island lives on tourism and prices reflect it, but a few meters from the beach is enough to get back to Malaysian standards: the night market stalls are the best and cheapest option. Grilled fish and fish curries are the natural cuisine of the place.",
    comeArrivare:
      "Langkawi airport (LGK) is 10 minutes from Pantai Cenang, with flights from Kuala Lumpur in about an hour, from Penang and from Singapore. Ferries arrive at Kuah jetty from Kuala Perlis (about 1 hour 15) and Kuala Kedah (about 1 hour 45), linked to west coast trains and buses; other ferries come from Penang and, in the dry season, from Satun and Koh Lipe in Thailand.",
    comeSpostarsi:
      "A rental car or scooter is the right way: the island is big, public transport almost nonexistent and taxis expensive compared with the rest of the country. Driving is easy and the roads are good.",
    periodoMigliore:
      'the dry season on the west coast, around the start of the year, with the calmest sea. In the middle months rains are more frequent and haze from Indonesian fires can arrive.',
    costi:
      "Cable car and SkyBridge about RM80-90 for non-Malaysians, mangrove boat trip to share, Underwater World about RM60; Telaga Tujuh and the beaches free; cheap scooter hire. Daily budget per person in a double room: €30-45 with a Cenang guesthouse and night markets, €70-110 in a resort with a rental car, from €250 in north coast resorts.",
    erroriDaEvitare: [
      "Expecting postcard Thai waters: Langkawi's sea is often cloudy because we're at the mouth of river systems, and anyone looking for turquoise is disappointed",
      'Going up the cable car in the early afternoon, when haze covers the view and the line is long',
      "Renting a scooter without an international license and without a helmet: there are checks",
      "Treating the mangrove tour as a regular boat trip: guides who feed the eagles to attract them are a questionable practice, and you should ask in advance whether the operator does it",
    ],
    miaEsperienza:
      "Langkawi is Malaysia's easy island and should be taken for that: you arrive by plane, rent a scooter and get around freely. On the sea you need to lower your expectations. The water is often greenish and cloudy, because we're in the strait and the rivers dump into it: anyone looking for the turquoise of the postcards is looking at the wrong coast of Malaysia. Surprisingly, what gives the stop its meaning is the non-beach part: the tour through the Kilim mangroves, with the limestone walls closing over the boat, the bat caves and the crabs on the mud, is more interesting than any beach on the island. The Sky Bridge deserves the climb as long as you do it early: around noon the haze eats everything and the line remains. And there's the practical detail nobody anticipates: Langkawi is a free port, so alcohol costs a third of what it does in the rest of the country, and you notice right away how the evening atmosphere changes compared with the rest of Malaysia.",
    luoghi: [
      {
        nome: "Langkawi Sky Bridge and cable car",
        testo: "The cable car climbs towards the top of Gunung Mat Cincang. From there you go down to the curved pedestrian bridge, hanging over the void at 660 metres above sea level, with views over sea, islands and forest.",
        come: "From the base station take the cable car to the top station, then the SkyGlide inclined lift or a path takes you to the bridge.",
        quando: "In the morning, when haze is lower and queues shorter.",
        tempo: "3 hours",
        costo: "cable car and SkyBridge about RM80-90 for non-Malaysians (about €16-18, reseller prices 2026)",
        orari: "SkyCab usually 9.30am-6pm; on some Wednesdays it opens only from noon for maintenance. When the cable car is closed, so are SkyBridge and SkyGlide (November-December 2026).",
        url: "https://www.panoramalangkawi.com/",
        lat: 6.37136,
        lng: 99.6716,
        consiglio: "Go up at opening: around midday haze covers the view.",
      },
      {
        nome: "Telaga Tujuh (Seven Wells)",
        testo: "A series of natural rock pools at the top of a waterfall of about 90 metres, in the forest above Oriental Village. Cool water for a swim after the climb.",
        come: "About 1.5 km north of Oriental Village, the cable car base: by scooter or car to the car park, then on foot.",
        quando: "Early morning.",
        tempo: "1 hour and a half",
        costo: "free",
        lat: 6.38178,
        lng: 99.67288,
        consiglio: "Pair it with the cable car on the same morning. Wear proper shoes: wet rocks are slippery.",
      },
      {
        nome: "Kilim mangroves",
        testo: "Part of the Langkawi UNESCO Global Geopark: limestone walls, bat caves, monkeys and crabs in the mud. Visited by boat.",
        come: "By boat with operators, from the Kilim jetty. The tour lasts a few hours.",
        quando: "In the morning.",
        tempo: "half a day",
        lat: 6.405,
        lng: 99.85843,
        consiglio: "Ask in advance whether the operator feeds the eagles: it is a questionable practice.",
      },
      {
        nome: "Pantai Cenang",
        testo: "A well-equipped beach, with bars, restaurants and shops. Often murky sea, but a lovely sunset.",
        come: "By scooter or taxi from the airport, which is close by.",
        quando: "Sunset.",
        tempo: "2 hours",
        costo: "free",
        lat: 6.29576,
        lng: 99.72239,
        consiglio: "Anyone seeking turquoise sea should go to the Perhentians: here it is beach life.",
      },
      {
        nome: "Tanjung Rhu",
        testo: "The island's finest beach, on the north coast: pale sand, casuarinas and limestone islets offshore, with water often clearer than at Cenang. At low tide you can walk out to an islet.",
        come: "By car or scooter, about 40 minutes from Cenang.",
        quando: "At sunset, or at low tide to reach the islet.",
        tempo: "half a day",
        costo: "free",
        lat: 6.45851,
        lng: 99.82543,
      },
      {
        nome: "Dataran Lang",
        testo: "The square on Kuah harbour with the 12-metre reddish-brown eagle, symbol of the island: according to legend the name Langkawi comes from helang, eagle, and kawi, reddish brown.",
        come: "On foot from the Kuah ferry jetty.",
        quando: "At sunset, or when arriving by ferry.",
        tempo: "30 minutes",
        costo: "free",
        lat: 6.30846,
        lng: 99.85196,
      },
      {
        nome: "Underwater World",
        testo: "The big aquarium at Pantai Cenang, with a tunnel under the shark tank, penguins and a section on mangroves and rainforest. Useful with children or on rainy afternoons.",
        come: "On foot on Pantai Cenang's main road.",
        quando: "In the hot hours or when it rains.",
        tempo: "2 hours",
        costo: "about RM60 for non-Malaysians (about €12, reseller prices 2026)",
        orari: "Usually 10am-6pm, longer on holidays.",
        lat: 6.28772,
        lng: 99.72859,
      },
      {
        nome: "Pulau Dayang Bunting",
        testo: "The archipelago's second island, in the geopark, with the Lake of the Pregnant Maiden, a freshwater lake among limestone walls separated from the sea by a thin ridge. You can swim, among fish and monkeys on the shore.",
        come: "On island-hopping boat trips from Pantai Cenang or Kuah, which also stop at Pulau Beras Basah and the eagle point.",
        quando: "In the morning, with a calm sea.",
        tempo: "half a day with the island tour",
        lat: 6.23222,
        lng: 99.79972,
        consiglio: "Keep bags and food closed: the monkeys on the jetty steal.",
      },
      {
        nome: "Gunung Raya",
        testo: "Langkawi's highest mountain, about 880 metres, with a road climbing through the forest to a viewing tower. From the top you see the whole archipelago and, in clear air, the Thai coast.",
        come: "By car or scooter, steep paved road to the top.",
        quando: "Early morning: along the road you see hornbills and monkeys.",
        tempo: "2 hours",
        lat: 6.36882,
        lng: 99.81831,
        consiglio: "With low cloud you see nothing: choose a clear day.",
      },
      {
        nome: "Mahsuri's Tomb",
        testo: "The mausoleum of Mahsuri, the woman unjustly executed in the 18th century who, according to legend, cursed the island for seven generations. Around it is a small traditional Malay village with wooden houses.",
        come: "About 12 km from Cenang, by car or scooter.",
        quando: "By day.",
        tempo: "1 hour",
        lat: 6.33874,
        lng: 99.78399,
      },
      {
        nome: "Durian Perangin Waterfall",
        testo: "A stepped waterfall in the forest in the north of the island, with pools for swimming, less visited than Telaga Tujuh. You climb a stairway through the woods.",
        come: "By car or scooter, about 15 km north of Kuah.",
        quando: "After rain, when there is more water; in the dry season it can be almost dry.",
        tempo: "1-2 hours",
        costo: "free",
        lat: 6.40171,
        lng: 99.82054,
      },
      {
        nome: "Laman Padi",
        testo: "A small rice museum with demonstration paddies at Pantai Cenang, showing how rice is grown on Langkawi's plain, with a restaurant overlooking the fields.",
        come: "On Pantai Cenang's main road, on foot.",
        quando: "At sunset, with light on the paddies.",
        tempo: "1 hour",
        lat: 6.29858,
        lng: 99.72239,
      },
      {
        nome: "Pantai Kok",
        testo: "A bay on the west coast below the cable car mountains, with greener, calmer water, resorts and the Telaga yacht club. It is the beach to pair with the cable car and Telaga Tujuh.",
        come: "By car or scooter, about 15 minutes from Cenang.",
        quando: "Afternoon, after the cable car.",
        tempo: "2 hours",
        costo: "free",
        lat: 6.36639,
        lng: 99.67778,
      },
      {
        nome: "The night market",
        testo: "Every evening a pasar malam is held in a different village on the island, with stalls of satay, grilled fish, murtabak and Malay sweets. The Pantai Cenang one is among the handiest for those staying on the beach.",
        come: "On foot or by scooter; day and place change: ask at your hotel.",
        quando: "From late afternoon until about 10pm.",
        tempo: "1-2 hours",
        lat: 6.29914,
        lng: 99.72753,
        consiglio: "It is where you eat best for the least money.",
      },
    ],
    programmi: [
      {
        titolo: "1 day",
        tappe: [
          "Cable car and SkyBridge at opening time",
          "Telaga Tujuh and Pantai Kok",
          "Afternoon at Laman Padi",
          "Sunset at Pantai Cenang and the night market",
        ],
      },
      {
        titolo: "2 days",
        tappe: [
          "Day 1: the day above",
          "Day 2: Kilim mangroves in the morning",
          "Afternoon at Tanjung Rhu",
          "Dinner in Kuah and Dataran Lang at sunset",
        ],
      },
      {
        titolo: "3 days",
        tappe: [
          "Days 1-2: as above",
          "Day 3: island hopping with Dayang Bunting in the morning",
          "Afternoon: Gunung Raya or Durian Perangin",
          "Mahsuri's Tomb on the way back",
        ],
      },
    ],
    zone: [
      {
        nome: "Pantai Cenang",
        perChi: "anyone who wants beach, bars and dining out",
        testo: "The liveliest area, with plenty of choice. Noisy and crowded.",
        fascia: "€40-150",
      },
      {
        nome: "Pantai Tengah",
        perChi: "anyone looking for some calm",
        testo: "Next to Cenang, quieter, with resorts and guesthouses.",
        fascia: "€50-200",
      },
      {
        nome: "Kuah",
        perChi: "anyone arriving by ferry or wanting to save",
        testo: "The main town, with the port and the lowest prices, but far from the beaches.",
        fascia: "€25-60",
      },
      {
        nome: "Tanjung Rhu and Datai",
        perChi: "those seeking resorts and quiet",
        testo: "The big resorts of the north coast, between forest and pale beaches, far from everything: you need a car or taxi for every outing.",
        fascia: "€200-600",
      },
    ],
    sapori: [
      {
        nome: "Grilled fish",
        testo: "Fresh fish grilled over charcoal with sambal, in the seaside restaurants."
      },
      {
        nome: "Langkawi laksa",
        testo: "Noodles in a spicy fish broth. Found at street stalls."
      },
      {
        nome: "Duty-free goods",
        testo: "Langkawi is a duty-free island: chocolate, alcohol and perfume cost less than on the mainland."
      },
      {
        nome: "Nasi lemak",
        testo: "Coconut rice with fried anchovies, egg and sambal. The national breakfast."
      }
    ],
    attenzioni: [
      "Often murky sea: anyone seeking turquoise water is disappointed, better to focus on mangroves and excursions.",
      "Scooters: international licence and helmet, checks exist.",
      "Eagles and monkeys in the mangroves: do not feed them and ask the operator whether they do.",
      "In the dry months haze from fires in Indonesia can arrive: check the news."
    ],
    faq: [
      {
        domanda: "How many days do you need in Langkawi?",
        risposta: "Three days: one for the cable car and the west coast, one for the Kilim mangroves and Tanjung Rhu, one for island hopping and some beach time.",
      },
      {
        domanda: "Is the sea in Langkawi nice?",
        risposta: "It is often greenish and murky, because of the rivers draining into the Strait of Malacca. The best beaches are Tanjung Rhu and those in the north; for turquoise water go to the Perhentians or Koh Lipe.",
      },
      {
        domanda: "Do you need to rent a car in Langkawi?",
        risposta: "Yes, or a scooter: the island is large and public transport barely exists. Roads are good; you need an international driving permit.",
      },
      {
        domanda: "What time does the cable car open?",
        risposta: "Usually at 9.30am, until 6pm; on some Wednesdays it opens from noon for maintenance. The updated calendar is on Panorama Langkawi's official site.",
      },
      {
        domanda: "When should you go to Langkawi?",
        risposta: "November to April, with a calmer sea and less rain. From May to October it rains more often and haze from Indonesian fires can arrive.",
      },
      {
        domanda: "Is Langkawi really duty free?",
        risposta: "Yes: alcohol, chocolate and tobacco cost less than on the mainland. When leaving the island there are limits on the quantities you can take.",
      },
    ],
    gite: [
      {
        nome: "Island hopping",
        distanza: "half a day by boat",
        come: "With operators in Pantai Cenang or Kuah, in a group or private boat.",
        testo: "Pulau Dayang Bunting with its lake, Pulau Beras Basah for a swim and the eagle point. Ask whether the operator feeds the eagles and choose one that doesn't.",
      },
      {
        nome: "Koh Lipe",
        distanza: "about 1.5 hours by ferry",
        come: "Fast ferry from Pantai Cenang or Kuah in the dry season; you cross the Thai border with your passport.",
        testo: "The Thai island with the clear sea that Langkawi lacks. Go for at least a night, not as a day trip.",
      },
      {
        nome: "Penang",
        distanza: "about 3 hours by ferry",
        come: "Ferry from Kuah to George Town, or a 30-minute flight.",
        testo: "George Town, with its UNESCO historic centre and street food: the natural next stop.",
      },
    ],
    esperienzeSlugs: [],
    tripSlugs: ['malesia-singapore'],
    imageAlt: 'The Langkawi Sky Bridge suspended between the forest-covered mountains',
    immagine: '/images/malesia/langkawi.jpg',
  },
  {
    slug: 'perhentian',
    paeseSlug: 'malesia',
    ordine: 7,
    nome: 'Perhentian Islands',
    tipologia: ['mare', 'isole', 'diving'],
    giorniConsigliati: '3-4 days',
    visitataPersonalmente: true,
    introduzione:
      "Two islands on the east coast, in the South China Sea: white sand, truly turquoise water, turtles you meet snorkeling from the shore and no roads, because there are no vehicles. They close almost entirely when the northeast monsoon arrives, around the turn of the year.",
    percheAndarci:
      "They're the answer to the question of where the beautiful sea in Malaysia is (on the east coast, not the west), and development is still low: you sleep in chalets, eat on the beach and in the evening electricity in some places runs on a generator.",
    cosaVedere: [
      'Perhentian Besar, the bigger one, quieter and with the best beaches',
      'Perhentian Kecil, the small one, with Long Beach and the evening life',
      'The reefs reachable by snorkeling',
      'The coves accessible only by sea',
    ],
    cosaFare: [
      'Snorkeling with turtles, which here you see starting from the beach with no boat or guide',
      'Course or dives: the Perhentians are an inexpensive place to get certified',
      'Boat tour around the two islands with stops at snorkeling spots',
      'Walk the jungle trail between the beaches, the only land connection',
    ],
    doveDormire:
      'Besar for families and anyone looking for calm, Kecil and Long Beach for the more social pace and low prices. Accommodations are simple: wooden chalets, air conditioning not always, and in some places electricity runs on a schedule.',
    doveMangiare:
      "You eat in the chalets' restaurants and at the evening beach barbecues, where the fish is displayed on ice and grilled on the spot: it's the typical dinner and costs little. The offer is limited and repetitive (nasi goreng, mie goreng, fish, curry) and has to be accepted as part of the package. Worth knowing: we're in a conservative state, alcohol is hard to find and expensive, and some places don't serve it at all.",
    comeArrivare: "Fly to Kota Bharu and then about an hour by taxi to Kuala Besut, or take the overnight bus from Kuala Lumpur to Kuala Besut. From the jetty speedboats reach the islands in about half an hour and drop passengers straight onto the beach or the pier of their lodging: tell them where you are staying when you board. The crossing is fast but bumpy, and anyone prone to seasickness will feel it. The marine park fee is paid at the jetty.",
    comeSpostarsi: "Only on foot and by water taxi: there are no roads or vehicles on the islands. Transfers between beaches are by boat, for a few ringgit.",
    periodoMigliore:
      'the months outside the monsoon, in the middle of the year. **Around the turn of the year the islands close almost completely** because of the northeast monsoon: the places shut and the ferries stop. It is a real closure, more than a low season.',
    costi: "Marine park fee 30 RM for foreigners (about €6), return speedboat from Kuala Besut, water taxis between beaches for a few ringgit, cheap diving. Budget: about €30-45 a day with a simple chalet and beach barbecues. Mid-range: €70-110 with an air-conditioned room and a snorkelling trip. High: over €150 with the Besar resorts and diving.",
    erroriDaEvitare: [
      "Planning them during the northeast monsoon: they're closed, and it's the mistake that sinks whole itineraries",
      'Counting on card payments: on the islands you function almost only on cash and ATMs are very few and often empty: withdraw on the mainland',
      'Expecting resorts and services: here you sleep in chalets and the power can go on a schedule',
      "Underestimating Terengganu's social code: it's a conservative state, and away from the beaches covered clothing is the expected norm",
    ],
    miaEsperienza:
      "The Perhentians are worth reorganizing a Malaysia itinerary for: it's the only coast where the sea is the one in the photographs, turquoise and transparent, and you just need to enter the water from the beach to run into a turtle grazing on the bottom without a care. It's also a place deliberately left behind: wooden chalets, a fan instead of air conditioning, scheduled electricity, no working ATM and dinners that repeat after three days. Anyone who knows it in advance enjoys it, anyone expecting a resort doesn't. The thing to put on the agenda before anything else is the calendar: from November to February the northeast monsoon closes the islands, the ferries stop and the places shut. More than low season, it's closed: it's the mistake that blows up more Malaysian itineraries than any other. We were there in August 2025 and stayed on the big island, Perhentian Besar. My advice: book your accommodation well in advance, because the nice places go fast. Abdul's Chalet, on the west coast of Besar, needs booking months and months ahead: we tried in March for August and it was already full.",
    luoghi: [
      {
        nome: "Perhentian Besar",
        testo: "The big island, quieter, with the best beaches and fewer evening venues. The place for sea and silence.",
        come: "By speedboat from the Kuala Besut jetty.",
        quando: "Outside the monsoon months. During the northeast monsoon almost all resorts and ferries stop.",
        tempo: "at least 2 nights",
        costo: "Marine park conservation fee: RM30 for foreign adults, RM15 for children aged 6-12 and over-60s (Department of Fisheries rates, checked December 2026), paid at the Kuala Besut jetty.",
        consiglio: "Book your accommodation months ahead: the nice places go fast. Abdul's Chalet, on the west coast, is already full in March for August in high season.",
        lat: 5.9029,
        lng: 102.7557,
      },
      {
        nome: "Perhentian Kecil and Long Beach",
        testo: "The small island, with the liveliest beach (Long Beach), bars on the sand and evening life. On the other side, Coral Bay, quieter.",
        come: "Speedboat from Kuala Besut; between beaches by water taxi.",
        quando: "Outside the monsoon months.",
        tempo: "at least 2 nights",
        consiglio: "Anyone seeking quiet should go to Coral Bay or Besar.",
        lat: 5.9187,
        lng: 102.7221,
      },
      {
        nome: "Snorkeling on the reef",
        testo: "Snorkeling spots where you can meet blacktip reef sharks and turtles. In some spots you enter directly from the beach.",
        come: "By boat with snorkeling operators, half a day.",
        quando: "In the morning, with the clearest water.",
        tempo: "half a day",
        consiglio: "Do not touch or chase turtles: watch without approaching.",
        lat: 5.9046,
        lng: 102.7412,
      },
      {
        nome: "Sea-only coves",
        testo: "Coves reachable only by boat or short trails, with transparent water and very few people.",
        come: "By water taxi from Kecil, or on foot through the forest on a marked trail.",
        quando: "In the morning.",
        tempo: "half a day",
        consiglio: "Bring cash for the water taxi: ATMs on the islands are very few.",
        lat: 5.9158,
        lng: 102.7197,
      },
      {
        nome: "Coral Bay (Teluk Aur)",
        testo: "The bay on the west side of Perhentian Kecil, smaller and quieter than Long Beach, with calm water and sunsets over the sea. A ten-minute forest trail links it to Long Beach.",
        come: "Water taxi from Kuala Besut or the other beaches; on foot from Long Beach.",
        quando: "At sunset.",
        tempo: "Half a day",
        lat: 5.9134,
        lng: 102.717,
        consiglio: "The trail between the two bays is dark at night: bring a torch.",
      },
      {
        nome: "Adam and Eve Beach",
        testo: "A small beach on the north side of Perhentian Kecil, with no facilities, reached on foot from Long Beach by a forest trail or by boat. Sand, rocks and clear water.",
        come: "On foot from Long Beach, about half an hour on the trail, or by water taxi.",
        quando: "In the morning, before the tour boats arrive.",
        tempo: "2-3 hours",
        lat: 5.9342,
        lng: 102.7187,
        consiglio: "There is nothing to buy: bring water and food.",
      },
      {
        nome: "Romantic Beach",
        testo: "A tiny cove on the west side of Kecil, just north of Coral Bay, enclosed by rocks. It is one of the stops on snorkelling trips and early in the morning it is almost always empty.",
        come: "Water taxi, or on foot from Coral Bay along the coast.",
        quando: "In the morning.",
        tempo: "1-2 hours",
        lat: 5.923,
        lng: 102.7171,
      },
      {
        nome: "Petani Beach",
        testo: "A secluded beach on the south side of Perhentian Kecil, with few places to stay and shallow, clear water in front. Those seeking quiet on Kecil come here.",
        come: "Water taxi from Kuala Besut or Long Beach.",
        quando: "Morning and early afternoon.",
        tempo: "Half a day",
        lat: 5.8951,
        lng: 102.7217,
      },
      {
        nome: "Kampung Pasir Hantu",
        testo: "The islands' only fishing village, on the south side of Kecil facing Besar. A mosque, a school, stilt houses and a few shops: it is the place to see how people who live here all year round get by.",
        come: "Water taxi from any beach, or on foot from Petani.",
        quando: "By day, avoiding Friday prayer times.",
        tempo: "1 hour",
        lat: 5.8976,
        lng: 102.7295,
        consiglio: "Here you dress modestly, as on the mainland.",
      },
      {
        nome: "Tiga Ruang",
        testo: "The north-east coast of Perhentian Besar, with a beach and a reef for snorkelling straight from the shore. It is one of the spots where you most often meet turtles grazing on the seagrass.",
        come: "Water taxi from the Besar beaches or on snorkelling trips.",
        quando: "In the morning, when the water is stillest.",
        tempo: "2-3 hours",
        lat: 5.9112,
        lng: 102.7532,
        consiglio: "Watch the turtles without touching or chasing them.",
      },
      {
        nome: "Kuala Besut jetty",
        testo: "The mainland town where speedboats leave for the islands, about half an hour across the sea. Here you pay the marine park fee, withdraw cash and, if arriving from Kota Bharu, park the car.",
        come: "Taxi from Kota Bharu (about an hour) or overnight bus from Kuala Lumpur.",
        quando: "Boats leave from morning to early afternoon; the last one is early.",
        tempo: "1-hour stop",
        costo: "Marine park conservation fee 30 RM for foreigners (about €6)",
        lat: 5.8307,
        lng: 102.5582,
        consiglio: "Withdraw cash here: on the islands ATMs are very few and often empty.",
      },
    ],
    programmi: [
      {
        titolo: "3 days",
        tappe: [
          "Day 1: arrival, chalet, beach and sunset at Coral Bay",
          "Day 2: snorkelling trip on the reef with stops at Tiga Ruang and Romantic Beach",
          "Day 3: trail to Adam and Eve, Pasir Hantu village and back by boat",
        ],
      },
      {
        titolo: "4 days",
        tappe: [
          "Days 1-3: as above",
          "Day 4: a dive or a free day on a Besar beach",
        ],
      },
      {
        titolo: "5 days with a dive course",
        tappe: [
          "Days 1-3: Open Water course with morning dives",
          "Free afternoons between Long Beach and Coral Bay",
          "Days 4-5: snorkelling at Besar, last dive and back to Kuala Besut",
        ],
      },
    ],
    zone: [
      {
        nome: "Long Beach (Kecil)",
        perChi: "those who want nightlife and convenience",
        testo: "Simple chalets, bars, restaurants, diving. Noisier.",
      },
      {
        nome: "Coral Bay (Kecil)",
        perChi: "those who want sunsets and some calm",
        testo: "On the west side of Kecil, with beach bars and few people.",
      },
      {
        nome: "Perhentian Besar",
        perChi: "those who want the best sea and silence",
        testo: "A few resorts and chalets, some restaurants. Electricity at set hours.",
      },
      {
        nome: "Kuala Besut",
        perChi: "those arriving late or leaving at dawn",
        testo: "Simple hotels near the jetty for the night before or after the islands, when the boats have stopped running.",
      },
    ],
    sapori: [
      {
        nome: "Grilled fish",
        testo: "Catch of the day grilled over charcoal with rice and vegetables, in small beachside restaurants."
      },
      {
        nome: "Nasi goreng",
        testo: "Fried rice with egg and vegetables. Almost always available."
      },
      {
        nome: "Roti canai",
        testo: "Flat bread served with curry. A basic breakfast."
      },
      {
        nome: "Fresh fruit and coconut water",
        testo: "Coconut and tropical fruit, sold on the beach."
      }
    ],
    attenzioni: [
      "During the northeast monsoon, around the turn of the year, almost all resorts and ferries close: check dates before booking.",
      "Cash: few ATMs and often empty, withdraw on the mainland.",
      "Terengganu is a conservative state: away from the beaches, dress in covered clothing.",
      "Electricity at set hours and no air conditioning in many chalets."
    ],
    gite: [
      {
        nome: "Pulau Redang",
        distanza: "about 1 hour by boat",
        come: "Boat trip organised by operators on Kecil and Besar, with snorkelling stops.",
        testo: "The largest island in the marine park, with turquoise water and extensive reefs. A day trip covers the main beach and one or two snorkelling spots.",
      },
      {
        nome: "Pulau Lang Tengah",
        distanza: "about 45 minutes by boat",
        come: "Private boat or organised trip from the Perhentians.",
        testo: "A small island with few resorts, near-empty beaches and a turtle conservation project.",
      },
      {
        nome: "Kota Bharu",
        distanza: "about 1 hour by car from Kuala Besut",
        come: "Taxi or car on the way to or from the islands.",
        testo: "The capital of Kelantan, with the Siti Khadijah central market, run mostly by women, and a Malay cuisine different from the west coast's.",
      },
    ],
    faq: [
      {
        domanda: "When can I go to the Perhentians?",
        risposta: "From March to October, with the best sea from May to September. From late October-November until February-March the north-east monsoon closes almost all lodgings and stops the boats.",
      },
      {
        domanda: "Kecil or Besar?",
        risposta: "Kecil for nightlife and low prices, especially Long Beach; Besar for quieter beaches, families and resorts. Water taxis link the two islands in a few minutes.",
      },
      {
        domanda: "How do I get there?",
        risposta: "Fly to Kota Bharu and take a taxi for about an hour, or bus or minivan to Kuala Besut; then 30-45 minutes by speedboat, about RM35-40 each way. The RM30 marine park fee (RM15 for children and over-60s) is paid at the jetty.",
      },
      {
        domanda: "Will I see turtles?",
        risposta: "Often, yes, even snorkelling from the shore, especially on the Besar side. Watch them without touching or chasing them.",
      },
      {
        domanda: "Are there ATMs on the islands?",
        risposta: "Very few and often empty. Withdraw in Kuala Besut or Kota Bharu and bring cash for the whole stay.",
      },
      {
        domanda: "Can I drink alcohol?",
        risposta: "Little of it, and expensive: Terengganu is a conservative state and many places do not serve it. Away from the beaches, modest dress is also expected.",
      },
    ],
    esperienzeSlugs: [],
    tripSlugs: ['malesia-singapore'],
    imageAlt: 'A white sand beach and turquoise sea at the foot of the jungle on Perhentian Kecil',
    immagine: '/images/malesia/perhentian.jpg',
  },
]
