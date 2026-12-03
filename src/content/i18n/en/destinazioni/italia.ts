import type { Destinazione } from '@/lib/types'

export const destinazioniItalia: Destinazione[] = [
  {
    slug: 'dolomiti',
    paeseSlug: 'italia',
    ordine: 1,
    nome: "The Dolomites in Summer",
    tipologia: ['montagna', 'trekking', 'natura'],
    giorniConsigliati: "4-5 days for one valley, 7-10 for a full Alta Via",
    visitataPersonalmente: true,
    introduzione:
      "They've been a UNESCO World Heritage Site since 2009 for a reason almost nobody knows: they're a geological archive. They were coral reefs in a tropical sea two hundred and fifty million years ago, later lifted up and split apart, and the vertical walls still preserve the layering. It's nine separate systems spread over three provinces, and choosing which one to do is the most important decision of the trip.",
    percheAndarci:
      "Vertical dolomite walls, valley-floor meadows and a network of huts with kitchens and beds so dense that you won't find the combination anywhere else in the world. You walk for days without a tent or food, sleep at three thousand meters and eat canederli.",
    cosaVedere: [
      "The Tre Cime di Lavaredo, with the loop trail around their base: **the road to Rifugio Auronzo is a toll road and from 2026 requires mandatory online booking**",
      "Lago di Braies, the starting point of Alta Via 1: **car access is capped in summer, with mandatory booking between 9 am and 4 pm**",
      "Seceda, with its grassy ridge that suddenly breaks into vertical walls, and the Alpe di Siusi, the largest high-alpine plateau in Europe",
      "The Sella Group, the table-shaped massif that the four passes circle around",
      "The Marmolada, the Queen of the Dolomites, with what's left of its glacier",
      "Lago di Sorapis and Lago di Carezza, with that milky turquoise water that comes from glacial flour",
      "The Cinque Torri and the open-air World War I museum, with its restored trenches",
    ],
    cosaFare: [
      "Alta Via 1, from Braies to Belluno, the best multi-day trek in the Alps (see the dedicated experience page)",
      "The Tre Cime loop, the most famous hike and the most crowded (see the dedicated experience page)",
      "A via ferrata: they were born in the Dolomites, which have the densest network in the world (see the dedicated experience page)",
      "Sleeping in a hut at least one night, even if you're not doing a long trek: it changes your relationship with the mountains",
      "Seeing the enrosadira, the pink that the walls take on at sunset and sunrise because of the dolomite",
    ],
    doveDormire:
      "The choice of valley matters more than the place you stay, which is the point of the comparison below. In general you should try the **huts** at least once, and for summer you book them from January: shared dorms, dinner at 7 pm, quiet from 10 pm, sleeping-bag liner required, almost always cash only. In the valley floors the **agriturismo farmhouses (masi)** of South Tyrol offer value for money that hotels can't match, but you need to book them months ahead for July and August.",
    doveMangiare:
      "In the huts the food is precise and repetitive, and after three days you love it: canederli in broth, goulash, polenta with melted cheese and mushrooms, Kaiserschmarrn for dessert, and barley soup, the high-altitude dish par excellence. In the valleys South Tyrol has a cuisine of its own, neither Italian nor Austrian: speck, Schlutzkrapfen (rye ravioli with spinach), strudel, and the autumn Törggelen in the farmhouses, when the new wine comes out. To drink, Lagrein and Schiava in South Tyrol, Teroldego in Trentino.",
    comeArrivare:
      "A car is the most practical option, and for some valleys the only sensible one. By train you reach Bolzano, Bressanone or Calalzo and continue on valley buses, good in South Tyrol and much less so in Veneto. The useful airports are Venice, Verona, Innsbruck and Treviso, 2-3 hours by car from the valleys. Without a car, the Cortina Express and ATVO buses from Venice reach Cortina in about 2 hours 15 minutes, €10-30 depending on the date.",
    comeSpostarsi:
      "By car, with the warning that **in summer the parking lots at the best-known spots are full by 8 am** and several roads are capped. The South Tyrol buses, included in the local cards offered by many lodgings, work well and let you leave the car parked; in the Veneto coverage is worse. Summer cable cars save hundreds of meters of elevation gain and should be factored into the budget.",
    periodoMigliore:
      "**From late June to mid-September**, when the huts are open; before and after, most of the network is closed and some high trails still have snow. July and August are the busiest and most expensive months. **September is the best month**: fewer people, clear air, beautiful colors and huts open until the end of the month. In June, the leftover snowfields on the high passes are a serious variable.",
    costi:
      "Half board in a hut is roughly €60-80 per person, with discounts for CAI members and for members of affiliated alpine clubs: the membership pays for itself in three nights. **The Tre Cime toll is around €40 per car** (valid for 12 hours, with mandatory booking), cable cars €15-30 per ride, via ferrata kit rental €15-25 a day. Rough daily budget per person, sharing a double: **budget €90-120** (huts and farm stays, lunches at alpine huts), **mid-range €160-220** (valley hotels and one cable car a day), **high from €300** (spa hotels in Cortina or Val Gardena).",
    erroriDaEvitare: [
      "Showing up at the Tre Cime or Braies without a reservation: from 2026 the Tre Cime road requires mandatory online booking and Braies caps car access between 9 am and 4 pm in high season. If you arrive without one, you turn back",
      "Booking huts in June for August: spots sell out from January-February, and private rooms even earlier",
      "Starting late: summer afternoon thunderstorms are regular and violent, and the alpine rule is to be at the hut before 2 pm",
      "Going up high without cash: in many huts cards don't work because there's no signal",
      "Underestimating the elevation gain: in the Dolomites the numbers are low in kilometers and high in meters, and an \"easy trail\" can mean eight hundred meters of climbing",
      "Doing a ferrata without approved gear and without knowing what you're doing: it's the most frequent cause of mountain rescue call-outs, which in Italy you pay for",
    ],
    confronti: [
      {
        titolo: "Which area of the Dolomites to choose",
        introduzione:
          "The Dolomites aren't one place but nine mountain systems over three provinces, with different languages, prices, crowds and character. Those who choose at random almost always end up at the two or three most photographed spots, which are also the most congested. Here's how they break down.",
        opzioni: [
          {
            nome: "Val Gardena and Alpe di Siusi",
            sintesi: "The tourist heart of South Tyrol, with Seceda, the Sassolungo and the largest high-alpine plateau in Europe. Ladin, German and Italian in the same valley.",
            costo: "high end: together with Cortina, it's the most expensive area of the Dolomites",
            durata: "4-5 days",
            pro: [
              "The highest density of iconic views of all: Seceda, Alpe di Siusi, Sassolungo within a few kilometers",
              "Plenty of summer lifts, which put high altitudes within reach even for those who don't walk much",
              "Excellent services, efficient valley buses and top-level lodgings",
              "Great for families and for anyone who doesn't want a demanding trek",
            ],
            contro: [
              "Extremely crowded in July and August: the Seceda and Ortisei parking lots fill up very early",
              "Heavily built up: the valley floor is a row of hotels and has nothing alpine left",
              "High-season prices are staggering",
            ],
            perChi: "First-timers, families, anyone who wants the photos they've seen.",
          },
          {
            nome: "Cortina and the Ampezzo Dolomites",
            sintesi: "The Veneto side, with the Tre Cime, Cinque Torri, Lago di Sorapis and the Tofane. 2026 Olympic venue together with Milan.",
            costo: "high end, with Cortina's prices setting the tone for the whole valley",
            durata: "4-6 days",
            pro: [
              "The Tre Cime, which remain the symbol of the Dolomites",
              "The open-air World War I museum at the Cinque Torri, with restored trenches: besides the scenery, there's history",
              "Easy access to Misurina, Sorapis and Passo Giau",
            ],
            contro: [
              "The toll and mandatory booking for the Tre Cime, with real queues in the middle of the day",
              "Cortina is expensive and in high season has a social scene that has little to do with the mountains",
              "The construction and works tied to the Olympics have changed the valley: it's worth checking what's open beforehand",
            ],
            perChi: "Anyone who wants the Tre Cime and the World War I history, and accepts the crowds.",
          },
          {
            nome: "Val Badia and Alta Badia",
            sintesi: "The Ladin heart, around the Sella Group and the Odle, with the Fanes-Sennes-Braies Nature Park behind it.",
            costo: "medium-high, a notch below Gardena",
            durata: "4-6 days",
            pro: [
              "Ladin culture is still alive, with its own language and place names",
              "A perfect base for the four-passes loop and for the Sella group",
              "The Fanes-Sennes Park, one of the most beautiful and least-trodden plateaus in the Dolomites",
              "Very high-level cooking for the size of the valley",
            ],
            contro: ["Less \"iconic\" in photographs: a plus for some, not for others", "In high season the passes are stormed by motorcycles and cyclists"],
            perChi: "Anyone coming back a second time who wants to really hike without giving up services.",
          },
          {
            nome: "Val di Fassa and Pale di San Martino",
            sintesi: "Trentino: Catinaccio, Marmolada, and farther south the Pale plateau, a desert of rock at two thousand six hundred meters.",
            costo: "medium, quite a bit lower than South Tyrol",
            durata: "4-6 days",
            pro: [
              "More affordable prices for the same scenery",
              "The Pale di San Martino plateau looks like nothing else in the Dolomites: it feels like the moon",
              "Fewer crowds than the South Tyrol hubs",
              "The Catinaccio at sunset is where the enrosadira is at its best",
            ],
            contro: ["Services and public transport less polished than in South Tyrol", "San Martino di Castrozza is far from the other Dolomite hubs"],
            perChi: "Anyone who wants the Dolomites while spending less and with fewer people around.",
          },
          {
            nome: "Friulian and Belluno Dolomites",
            sintesi: "The part almost nobody does: the Friulian Dolomites, declared \"wilderness\", and the Dolomiti Bellunesi National Park.",
            costo: "low: it's the cheapest area of the whole system",
            durata: "3-5 days",
            pro: [
              "You walk for entire days meeting very few people",
              "Prices from another era compared to South Tyrol",
              "Small, family-run huts, without impossible bookings",
            ],
            contro: [
              "Trails less maintained and marked, with stretches that call for more experience",
              "Few lifts: here you climb with your legs",
              "Minimal services and almost no public transport",
            ],
            perChi: "Anyone who has already done the classic Dolomites and can't stand the line on the trail anymore.",
          },
        ],
        raccomandazione:
          "First time: Val Gardena or Alta Badia, in **September** rather than August, a choice that changes the trip more than any other. Second time: Val di Fassa or Pale di San Martino, to spend less and see more. If the main problem is the line on the trail, the Friulian Dolomites without a second thought, knowing that there you need to be able to navigate on your own.",
      },
      {
        titolo: "Hut or valley floor: how to sleep in the Dolomites",
        introduzione:
          "It's the choice that decides the kind of trip, and almost always it's made out of habit rather than with a criterion. Sleeping up high is less comfortable, and it changes the whole trip.",
        opzioni: [
          {
            nome: "Mountain hut",
            sintesi: "Shared dorms or small rooms at two to three thousand meters, half board, dinner at a fixed time, quiet from 10 pm.",
            costo: "half board roughly €60-80, with CAI member discounts that make the membership worthwhile in three nights",
            durata: "from one night to a whole Alta Via",
            pro: [
              "You're already up high at dawn and sunset",
              "It makes multi-day treks possible without a tent or food: it's the alpine model, and nowhere else has such a dense network",
              "Dinner together with the other hikers is half the experience",
              "Significant discounts for members of alpine clubs",
            ],
            contro: [
              "You have to book from January-February for the summer; private rooms much earlier",
              "Sleeping-bag liner required, coin-operated or no showers, noisy dorms",
              "Often **cash only**, because there's no signal",
              "Nothing negotiable: dinner at 7 pm, lights out at 10 pm",
            ],
            perChi: "Anyone who hikes. Even those who don't plan a long trek should spend at least one night.",
          },
          {
            nome: "Farmhouse or valley agriturismo",
            sintesi: "The farm lodgings of South Tyrol and Trentino, often still working farms, with rooms and breakfast made from their own produce.",
            costo: "affordable compared with hotels, but you need to book months ahead",
            durata: "fixed base for 4-7 days of day hikes",
            pro: [
              "The best value for money in Italian mountain lodging",
              "Breakfasts with farm products that no hotel can match",
              "A comfortable base for different outings every day, without moving your luggage",
              "Many places include the valley public transport card",
            ],
            contro: [
              "You miss dawn and sunset up high, which are the best moments",
              "You need a car or bus every morning, with parking lots filling early",
              "Booking months ahead for July and August",
            ],
            perChi: "Day hikers, people traveling with kids, anyone who wants a fixed base.",
          },
          {
            nome: "Hotel in a tourist town",
            sintesi: "Ortisei, Cortina, Canazei, Corvara: full services, spa, half board.",
            costo: "from high to very high, with peaks in August",
            durata: "the classic week",
            pro: ["Total comfort and high-level services", "Great with families or when the weather is awful", "Close to the lifts and buses"],
            contro: ["The touristy valley floor has lost almost all its alpine character", "High prices for what you see, compared with the other two options", "You live the mountains by the clock, between nine and five"],
            perChi: "Anyone looking for a vacation more than a hike, and anyone with specific comfort needs.",
          },
        ],
        raccomandazione:
          "The formula that works best is a mix: a base in a valley farmhouse for four or five days of outings, with **at least one or two nights in a hut** in between. It costs just a bit more, and the nights up high are the ones you remember. Anyone doing an Alta Via lives in huts and that's it, and books in January.",
      },
    ],
    miaEsperienza:
      "In the Dolomites, comparisons with the rest of the world stop working, and it's not local pride: vertical walls, high meadows and a network of huts with kitchens and beds this dense are something I haven't found together anywhere else. You walk eight hours with a thirty-liter pack and in the evening you eat polenta and melted cheese at two thousand five hundred meters while the wall turns pink. The enrosadira sounds like a brochure gimmick, but it's a real phenomenon tied to the composition of the dolomite: the first time you see a wall light up like that, you understand why these mountains were given a name of their own. That said, let's be clear that in July and August some spots have become impossible. The Tre Cime loop in the middle of August is a single-file line, the parking lots fill up at dawn, and in 2026 they had to make booking mandatory on the road. Giving up isn't necessary: just go in September, when the huts are still open and there's a third of the people, or move twenty kilometers toward the valleys nobody photographs.",
    luoghi: [
      {
        "nome": "Tre Cime di Lavaredo",
        "testo": "Three dolomite towers rising from a plateau of scree: the symbol of the Dolomites. The loop around their base passes the Auronzo, Lavaredo and Locatelli huts, with the north face right overhead.",
        "come": "From Cortina or Dobbiaco, drive to Auronzo or Misurina, then take the toll road up to the Rifugio Auronzo (2,320 m), where the loop starts. A shuttle also runs from Misurina.",
        "quando": "From late spring to autumn, while the road is open: dates are on the booking portal. Arrive at opening time or late in the afternoon: in the middle of the day in July and August the trail is one continuous line.",
        "tempo": "3-4 hours for the full loop (about 10 km)",
        "costo": "€40 per car, 2026; online booking is compulsory and the ticket is valid for 12 hours from the chosen time. The shuttle from Misurina to the Rifugio Auronzo costs €10 per person per day",
        "lat": 46.6122,
        "lng": 12.2961,
        "consiglio": "I did the loop in August and it felt like walking in single file: in September you walk with a third of the people. If you start early, go clockwise and climb to the Locatelli in the low morning light."
      },
      {
        "nome": "Lago di Braies",
        "testo": "One of the most photographed alpine lakes in South Tyrol, emerald green, at the foot of the Croda del Becco. The path around the lake is easy and flat. The Alta Via 1 also starts here.",
        "come": "From Dobbiaco take the Braies valley road to the car park by the lake. In summer car access is limited and needs a booking in the middle of the day: dates and times on the Braies municipality website. Buses and shuttles also run from Dobbiaco and Villabassa.",
        "quando": "June to October. At dawn or late in the afternoon you have the lake without the crowds; at midday in summer it is packed.",
        "tempo": "1 hour around the lake, 3-4 hours with the path up to the Forcella del Lago",
        "orari": "From 1 July to 15 September 2026, between 9am and 4pm, cars can enter the valley only with an online booking or a permit; before 9am and after 4pm access is free, and from 16 September the restrictions end.",
        "lat": 46.69409,
        "lng": 12.08546,
        "consiglio": "Sleeping in the valley and going to the lake at dawn or in the evening gives a different experience. Skip the rowing boat at midday: the queue is long and the lake is full."
      },
      {
        "nome": "Seceda",
        "testo": "A grassy ridge at about 2,500 metres that suddenly breaks into vertical walls: the view on every Val Gardena postcard. From the top you see the Odle peaks and, on the other side, all the Dolomites.",
        "come": "From Ortisei the cable car climbs to Furnes and then to Seceda (2,500 m). From the summit you can walk down toward Santa Cristina past the Rifugio Firenze.",
        "quando": "June to October, with the lifts running in summer. Take the first ride of the morning: clouds usually build by late morning.",
        "tempo": "half a day; a full day with the walk down",
        "costo": "€74 return from Ortisei, €49 one way (summer 2026)",
        "lat": 46.60059,
        "lng": 11.72579,
        "url": "https://www.seceda.it/it/estate",
        "consiglio": "The walk down to Santa Cristina is tough on the legs but leaves the crowd at the cable car arrival behind. Bring a jacket: it is windy at the top even in August."
      },
      {
        "nome": "Alpe di Siusi (Seiser Alm)",
        "testo": "Europe's largest high alpine plateau, with high meadows, mountain huts and the Sassolungo and Sciliar behind. It is one of the easiest places in the Dolomites: wide paths, little climbing, great for families and long walks.",
        "come": "From Siusi allo Sciliar or from Ortisei take the cable car to Compaccio or Mont Seuc. On the plateau private cars are banned for most of the day: you get around on foot, by bus or by bike.",
        "quando": "June to October. In late September the larches turn yellow.",
        "tempo": "a full day",
        "lat": 46.54111,
        "lng": 11.64472,
        "consiglio": "The cable cars bring you straight to altitude: you can walk on the flat for hours and come down on the last ride. Check the time of the last descent."
      },
      {
        "nome": "Cinque Torri",
        "testo": "A group of five rock towers near Cortina, where in the First World War soldiers fought a few metres from the enemy. Today it is an open-air museum with restored trenches, tunnels and positions you can walk through.",
        "come": "From the Falzarego Pass or Bai de Dones, take the chairlift up to the Rifugio Scoiattoli, then walk among the towers and the museum. Cortina is a short drive away.",
        "quando": "Late June to mid October, with the lifts running.",
        "tempo": "3-4 hours including the open-air museum",
        "orari": "Chairlift open from 6 June to 11 October 2026, first ride at 9am, last ride up and last ride down at 5pm.",
        "lat": 46.50925,
        "lng": 12.05397,
        "url": "https://www.5torri.it",
        "consiglio": "It is one of the few easy hikes with history built into the landscape: knowing the First World War story first makes the towers far more interesting."
      },
      {
        "nome": "Lago di Sorapis",
        "testo": "A horseshoe-shaped mountain lake, milky turquoise from glacial flour, beneath the walls of Sorapis. The trail crosses ledges protected with cables.",
        "come": "Trail 215, the busiest one, starts from the Tre Croci Pass, a few kilometres from Cortina. The final stretch has exposed passages with safety cables; hiking boots are needed. Swimming and camping at the lake are banned.",
        "quando": "Late June to September. Earlier, shaded stretches still hold snow.",
        "tempo": "5-6 hours round trip",
        "costo": "free trail, no ticket",
        "lat": 46.52056,
        "lng": 12.2235,
        "consiglio": "Start early: the trail is narrow and in high season there is a queue right on the cables. The lake is the best point at the end, so aim to be there while there is still good light."
      },
      {
        "nome": "Pale di San Martino",
        "testo": "The Trentino group that looks like the moon: a high rock plateau, without trees or meadows, ringed by spires. For the quality of its scenery it is one of the least crowded places in the Dolomites.",
        "come": "From San Martino di Castrozza the Colverde gondola and the Rosetta cable car lead to the Rifugio Rosetta, on the plateau. Above the village is Passo Rolle, with the view of the Cimon della Pala and the Baita Segantini: from 15 June to 15 September the road to the hut is closed to cars, so you walk up or take the shuttle. On the north side, from Paneveggio, you enter the Val Venegia. From the Val di Fassa, Passo Rolle is about 40 minutes by car.",
        "quando": "Late June to late September: in summer 2026 Colverde and Rosetta are open from 20 June to 27 September. The weather changes fast: leave early in the morning.",
        "tempo": "a full day",
        "costo": "Colverde plus Rosetta €34 round trip (summer 2026); Passo Rolle-Baita Segantini shuttle €5",
        "url": "https://www.sanmartino.com",
        "lat": 46.26744,
        "lng": 11.83902,
        "consiglio": "There are no landmarks on the plateau and in fog it is easy to get lost: carry a map or a downloaded GPS track."
      },
      {
        "nome": "Marmolada and Lago di Fedaia",
        "testo": "The highest peak in the Dolomites (3,343 m) with its glacier, which shrinks every year. In July 2022 part of the glacier collapsed, killing eleven people: today climbing to the summit requires a guide and attention to the weather.",
        "come": "From Passo Fedaia or Malga Ciapela, take the cable car to Punta Rocca. The Fedaia lake, below, can be walked around in an hour.",
        "quando": "June to September; glacier conditions need checking each season.",
        "tempo": "half a day with the cable car; the lake loop takes an hour",
        "lat": 46.45971,
        "lng": 11.8691,
        "consiglio": "Anyone who wants the glacier should go with a mountain guide and check conditions before leaving. For a light outing, Lake Fedaia is enough."
      },
      {
        "nome": "Lago di Carezza",
        "testo": "A small lake at about 1,500 metres below the spires of the Latemar, its water shifting between green and blue with the light. It is one of the most photographed lakes in South Tyrol and takes little time to see.",
        "come": "In Val d'Ega, on the main road between Bolzano and the Costalunga Pass. From the paid car park an underpass leads to the shore. The banks are fenced off for protection: you walk round the lake on a loop path.",
        "quando": "Early morning, when the water is still and the Latemar is reflected. May to October; the level is higher in early summer.",
        "tempo": "30-45 minutes",
        "lat": 46.40929,
        "lng": 11.5751,
        "consiglio": "It combines well with the Costalunga Pass and Val di Fassa on the same day."
      },
      {
        "nome": "Passo Giau",
        "testo": "A 2,236-metre pass between Cortina and Selva di Cadore, with the Ra Gusela wall right above the road and Cinque Torri, Tofane and Marmolada opposite. At sunset it is one of the finest viewpoints you can reach by car.",
        "come": "By car or motorbike from Pocol (Cortina) or Selva di Cadore, on a road of hairpin bends. Trails lead from the pass to Rifugio Nuvolau and the Cinque Torri.",
        "quando": "At sunset or early morning. The road is open in summer; in winter it can close for snow.",
        "tempo": "1 hour for the view, half a day with a hike",
        "costo": "no toll",
        "lat": 46.48417,
        "lng": 12.05167,
        "consiglio": "Summer weekends bring a lot of motorbikes: weekdays and the edges of the day are quieter."
      },
      {
        "nome": "Lagazuoi",
        "testo": "A summit at about 2,750 metres above the Falzarego Pass, with a panoramic hut and tunnels dug into the rock during the First World War. From the terrace you see the Tofane, Marmolada and Civetta.",
        "come": "From the Falzarego Pass the cable car climbs to Piccolo Lagazuoi in a few minutes. Experienced walkers can descend on foot through the war tunnels, with a helmet and headtorch.",
        "quando": "In summer, when the cable car runs. Visibility is better in the morning; you can sleep at the hut for sunrise and sunset.",
        "tempo": "half a day",
        "lat": 46.52775,
        "lng": 12.008,
        "url": "https://www.lagazuoi.it",
        "consiglio": "The tunnels are dark, steep and slippery: bring a helmet, headtorch and hiking boots."
      },
      {
        "nome": "Sass Pordoi and the Sella Group",
        "testo": "The cable car from the Pordoi Pass reaches almost 3,000 metres on the rocky Sella plateau, known as the Terrace of the Dolomites. From there a trail leads to Piz Boè, the highest peak of the group.",
        "come": "From the Pordoi Pass, between Canazei and Arabba, by cable car. Piz Boè needs mountain boots and a steady step.",
        "quando": "Morning, before the clouds rise. The cable car runs in summer.",
        "tempo": "half a day; a full day with Piz Boè",
        "lat": 46.50061,
        "lng": 11.80641,
        "consiglio": "It is cold on the Sella even in August: bring a jacket and layers."
      },
      {
        "nome": "Lago di Misurina",
        "testo": "A lake at about 1,750 metres on the road to the Tre Cime, with the Sorapis reflected in the water. A flat path runs all the way round, and shuttles to Rifugio Auronzo leave from here.",
        "come": "By car from Cortina or Auronzo. Parking on the shore; the loop is on foot.",
        "quando": "Sunrise or late afternoon. Open all year, frozen in winter.",
        "tempo": "1 hour",
        "costo": "free",
        "lat": 46.58194,
        "lng": 12.25389,
        "consiglio": "If the Tre Cime toll road is full, you can leave the car here and take the shuttle up."
      }
    ],
    programmi: [
      {
        "titolo": "1 day",
        "tappe": [
          "Take the first cable car from Ortisei up to Seceda and walk the ridge to Cima Pana.",
          "Walk down toward the Rifugio Firenze and have lunch with canederli and barley soup.",
          "In the afternoon continue to Santa Cristina and take the bus back to Ortisei.",
          "Dinner in Ortisei with speck, Schlutzkrapfen and a glass of Lagrein."
        ]
      },
      {
        "titolo": "2 days",
        "tappe": [
          "Day 1, Val Gardena: first cable car to Seceda, walk down via Rifugio Firenze to Santa Cristina, evening in Ortisei.",
          "Day 2, Alpe di Siusi or Sass Pordoi: gondola up to the plateau and a walk between the alpine huts, or the Pordoi cable car onto the Sella; on the way back, a stop at Lago di Carezza."
        ]
      },
      {
        "titolo": "3 days",
        "tappe": [
          "Day 1, Alpe di Siusi: take the cable car from Siusi, walk across the plateau all day to a hut for lunch, come back on the last ride.",
          "Day 2, Seceda and Val Gardena: start when the cable car opens, walk to the Rifugio Firenze and descend to Santa Cristina in the afternoon.",
          "Day 3, Passo Gardena and the Sella: take the cable car from the pass and do a short loop on the Sella plateau; dinner in a mountain hut in the evening."
        ]
      },
      {
        "titolo": "5 days",
        "tappe": [
          "Day 1: arrive in Cortina or Dobbiaco, afternoon at Lago di Braies for the lake loop.",
          "Day 2: Tre Cime di Lavaredo, with the toll booked in advance, starting at opening time.",
          "Day 3: Cinque Torri and the First World War museum, then Passo Falzarego.",
          "Day 4: Lago di Sorapis from Passo Tre Croci, starting early.",
          "Day 5: Alpe di Siusi or Seceda, heading down into Val Gardena on the way home."
        ]
      }
    ],
    zone: [
      {
        "nome": "Val Gardena (Ortisei, Santa Cristina, Selva)",
        "perChi": "first trip, families, anyone who wants services",
        "testo": "The best-equipped hub: many lifts, valley buses, excellent restaurants. In high season it is expensive and crowded, and the valley floor is built up. The cable cars take you straight to Seceda and the Alpe di Siusi.",
        "fascia": "€180-350"
      },
      {
        "nome": "Val Badia and Alta Badia (Corvara, La Villa, San Cassiano)",
        "perChi": "return visitors who want to really hike",
        "testo": "Living Ladin culture, great food, a base for the Sella and the Fanes-Sennes-Braies Park. A notch cheaper than Gardena. The passes are full of motorbikes and bicycles in summer.",
        "fascia": "€160-320"
      },
      {
        "nome": "Cortina d'Ampezzo and Misurina",
        "perChi": "Tre Cime, Cinque Torri, Sorapis, First World War history",
        "testo": "Close to the best-known places, but expensive and with the glamour of a high-society resort. After the 2026 Olympics it is worth checking what is open and which building sites are still active. Misurina is smaller, on the lake, and closer to the Tre Cime.",
        "fascia": "€200-400"
      },
      {
        "nome": "Val di Fassa and San Martino di Castrozza",
        "perChi": "anyone who wants to spend less",
        "testo": "Lower prices than South Tyrol for the same views, with Catinaccio, Marmolada and the Pale. Services and public transport are less polished, with longer distances between the hubs.",
        "fascia": "€120-220"
      }
    ],
    sapori: [
      {
        "nome": "Canederli",
        "testo": "Dumplings of stale bread with speck, served in broth or dry with melted butter. The dish eaten in every hut, often made that same morning."
      },
      {
        "nome": "Schlutzkrapfen",
        "testo": "Rye-dough ravioli filled with spinach and ricotta, dressed with butter and Parmesan. Typical of South Tyrol, found in all the alpine huts and valley trattorias."
      },
      {
        "nome": "Polenta, cheese and mushrooms",
        "testo": "Polenta with melted cheese and mushrooms or with sausage: the mountain-hut lunch on the Veneto and Trentino side."
      },
      {
        "nome": "Kaiserschmarrn",
        "testo": "A sweet pancake torn into pieces, with icing sugar and cranberry compote. The high-altitude dessert after a long day."
      },
      {
        "nome": "Barley soup",
        "testo": "A thick broth of barley, vegetables and speck: the hut dish to recover from the effort."
      },
      {
        "nome": "Strudel",
        "testo": "The apple and raisin dessert of South Tyrol, best warm with vanilla sauce. Every hut has its own."
      }
    ],
    attenzioni: [
      "Book car access to the Tre Cime and to Braies online before you leave: without a booking the road or car park may be closed and you will be turned back. Check dates and times on the operator's website.",
      "Afternoon thunderstorms are frequent in summer: be at the hut or in the valley before 3 pm. Check the South Tyrol or Veneto weather bulletin the evening before and in the morning.",
      "Huts: book well ahead for July and August, bring cash and a sleeping-bag liner, which many huts require.",
      "In some regions mountain rescue is paid for; take insurance that covers trekking and helicopter rescue.",
      "On via ferrata use a complete approved kit (helmet, harness, energy absorber) and do not go alone without experience.",
      "Parking: at the best-known spots in summer the spaces are gone early in the morning. Many pass roads have time limits or motorbike bans on certain days: read the signs."
    ],
    gite: [
      {
        "nome": "Val di Funes and Santa Maddalena",
        "distanza": "35 km from Ortisei, about 45 minutes by car",
        "come": "By car via Chiusa; paid parking above Santa Maddalena.",
        "testo": "The little church of San Giovanni in Ranui in front of the Odle peaks is one of the best-known images of South Tyrol. The valley is quiet, with easy trails to the huts of the Puez-Odle park."
      },
      {
        "nome": "Bolzano and the Ötzi Museum",
        "distanza": "35 km from Ortisei, about 45 minutes by car",
        "come": "By car or by valley bus to Bolzano station.",
        "testo": "The capital of South Tyrol, with its arcades, the Piazza delle Erbe market and the Archaeological Museum that holds the Iceman. A good option for a rainy day."
      },
      {
        "nome": "Bressanone (Brixen)",
        "distanza": "30 km from Val di Funes, about 40 minutes by car",
        "come": "By car or by train on the Brenner line.",
        "testo": "A bishop's town with a cathedral, a frescoed cloister and a compact arcaded centre. Half a day is enough."
      }
    ],
    faq: [
      {
        "domanda": "How many days do you need for the Dolomites?",
        "risposta": "For one valley, 4-5 days with a hike each day. A full Alta Via takes 7-10. On a weekend it is best to stay in one area, such as Val Gardena."
      },
      {
        "domanda": "Do you need to book for the Tre Cime di Lavaredo?",
        "risposta": "Yes, to drive up to Rifugio Auronzo: from 2026 the toll road requires an online booking with a time slot, €40 per car. Otherwise take the shuttle from Misurina."
      },
      {
        "domanda": "How do you get into Lago di Braies in summer?",
        "risposta": "From 1 July to 15 September 2026, between 9am and 4pm, cars pass only with an online booking. Outside those hours access is free; buses and shuttles also run from Dobbiaco."
      },
      {
        "domanda": "When is the best time to visit the Dolomites?",
        "risposta": "From late June to mid-September, when huts and lifts are open. September is quieter with clearer air; July and August are the busiest and most expensive months."
      },
      {
        "domanda": "Val Gardena or Cortina as a base?",
        "risposta": "Val Gardena is handier for Seceda, Alpe di Siusi and the Sella, with good buses. Cortina is better for the Tre Cime, Cinque Torri, Sorapis and Lagazuoi. Both are expensive in high season."
      },
      {
        "domanda": "Can you visit the Dolomites without a car?",
        "risposta": "In South Tyrol, yes: valley buses and cable cars cover almost everything. On the Veneto side it is harder, but Cortina is reachable by bus from Venice and shuttles run from there to the passes."
      }
    ],
    esperienzeSlugs: ['alta-via-1', 'tre-cime-lavaredo', 'via-ferrata-dolomiti'],
    tripSlugs: ['dolomiti-roadtrip'],
    imageAlt: 'The spires of the Pale di San Martino rising out of the clouds above the meadows of Passo Rolle, Dolomites',
    immagine: '/images/italia/pale-san-martino-passo-rolle-riccardo.jpg',
  },
  {
    slug: 'sciare-in-italia',
    paeseSlug: 'italia',
    ordine: 2,
    nome: "Skiing in Italy",
    tipologia: ['sci', 'montagna', 'inverno'],
    giorniConsigliati: "5-7 days for a ski week, 2-3 for a long weekend",
    visitataPersonalmente: true,
    introduzione:
      "Italy has one of the biggest ski offerings in the world. Dolomiti Superski alone brings together twelve ski areas and over twelve hundred kilometers of slopes on a single lift pass, and across the Alps there are international links with France and Switzerland, skiable glaciers and very high-altitude resorts. The real question is which ski area fits your way of skiing, and how much you're willing to spend.",
    percheAndarci:
      "In Italy the balance of size, quality of services and price holds up against France, Switzerland and Austria. And here, unlike almost everywhere else in the Alps, you eat well up on the mountain: the hut halfway down the slope is a restaurant.",
    cosaVedere: [
      "The Sellaronda, the ski circuit around the Sella Group: four passes, four valleys, one full day on skis",
      "The Marmolada, with the run that comes down from the glacier and the view over the whole range",
      "The Matterhorn from Breuil-Cervinia, with the international link to Zermatt",
      "Mont Blanc from Courmayeur, with the Skyway and the off-piste Vallée Blanche on the French side",
      "The Milky Way (Via Lattea), which links Sestriere, Sauze d'Oulx, Sansicario and Montgenèvre in France",
      "Livigno, a duty-free zone at 1,800 meters, with the most reliable snow in the Italian Alps",
    ],
    cosaFare: [
      "The Sellaronda circuit in a day, clockwise or counterclockwise (see the dedicated experience page)",
      "Dawn skiing, when ski areas open the lifts before regular hours for first tracks on the groomed snow",
      "Ski touring or snowshoeing, for those who want the winter mountains without lifts (see the dedicated experience page)",
      "Lunch in a mountain hut, which in Italy is one of the reasons to ski",
      "Night skiing, where the lit slopes stay open late",
    ],
    doveDormire:
      "The opposite rule from summer applies: in winter **being on the slopes matters**, because half an hour of shuttle in ski boots twice a day wears you down. Ski-in/ski-out setups cost more, but are often the better choice. The ski week on half board remains the most convenient format, and packages that include lift pass and rental save quite a lot compared with buying everything separately.",
    doveMangiare:
      "This is where Italy beats everyone on the snow: slope-side huts are real restaurants. You eat canederli, polenta, goulash and casunziei in the Dolomites, polenta concia and fonduta in Aosta Valley, pizzoccheri in Valtellina, and you drink well. The bill is higher than in the valley, but nowhere near those in France and Switzerland. In high season the best huts should be booked, even for lunch.",
    comeArrivare:
      "By car, with **chains or winter tires required by law** on much of the mountain road network in winter, with dates that vary from region to region. Train connections reach the main valley towns (Bolzano, Aosta, Tirano, Oulx) and continue by bus. The most useful airports are Verona, Venice, Milan, Turin and Innsbruck, with organized transfers to the major resorts.",
    comeSpostarsi:
      "Inside the big ski areas, skis are the means of transport: you cross entire valleys without touching the car. Valley ski buses are generally included in the guest card and solve the last mile.",
    periodoMigliore:
      "The season runs from early December to mid-April, but the periods are very different. **Christmas and New Year** have the highest prices of the year and the most crowded slopes. **January after Epiphany** is the best time for value: good snow, few people, low prices. **February** is the month with the most reliable snow but coincides with school ski weeks. **March** is the best month for good skiers: long days, sun, snow still good up high and prices falling. In April you only ski at high altitude and on glaciers.",
    costi:
      "The lift pass is the main expense and varies a lot. In Dolomiti Superski the 2026/27 adult day pass costs €89 in high season and 80 in regular season, the pre-sale season pass 990; in Cervinia 64, in the Vialattea from 54, in Livigno from 66. Then there's rental (€25-45 a day for a full set), lessons and lunch on the mountain. **Prices drop considerably if you book lift pass and accommodation as a package and outside peak periods.** Budget: about €150-180 a day per person with a shared apartment, lift pass and rental. Mid-range: €250-300 with a half-board hotel and lunch in a mountain hut. High: over €450 with a ski-in/ski-out hotel and a private instructor.",
    erroriDaEvitare: [
      "Booking at Christmas or New Year without knowing they're the two most expensive weeks of the year, with differences of even forty percent compared with January",
      "Choosing the ski area by reputation instead of altitude: below 1,800 meters, with the winters of recent years, natural snow is no longer guaranteed and you ski on man-made snow",
      "Buying lift pass and rental separately when a package exists: the difference adds up",
      "Hitting the road without chains or winter tires: in Italy it's a legal requirement, and you risk a fine",
      "Underestimating insurance: in Italy **rescue on the slopes and in the mountains is paid for**, and in several regions a helicopter call-out costs thousands of euros. Many lift passes include basic coverage: check what it covers",
      "Going off-piste without a beacon, shovel, probe and someone who knows how to use them: without them, the sport becomes a risk",
    ],
    confronti: [
      {
        titolo: "Which ski area to choose in Italy",
        introduzione:
          "The choice is almost always made out of habit or word of mouth, and almost always without considering the two criteria that matter: **altitude** (which today decides whether there will be snow) and the **kind of skiing** you're after. Here are the major Italian ski areas compared on those grounds.",
        opzioni: [
          {
            nome: "Dolomiti Superski",
            sintesi: "The largest ski consortium in the world by area served by a single lift pass: twelve ski areas, over 1,200 km of slopes, from the Sellaronda to the Marmolada to Cortina.",
            costo: "daily pass around €89 in high season, seasonal pass around €990",
            durata: "a week isn't enough to see it all",
            pro: [
              "A size with no comparison: you ski for days without ever repeating a run",
              "The Sellaronda, a complete loop around a massif in a single day, doesn't exist anywhere else",
              "Mountain huts far better than in France and Switzerland",
              "Slope grooming and snowmaking among the best in Europe",
              "Scenery: you ski inside a UNESCO site",
            ],
            contro: [
              "The most expensive lift pass in Italy",
              "Slopes mostly easy and intermediate: if you want serious pitches you'll find less than the size would lead you to hope",
              "Average altitudes not very high compared with France: in lean seasons you depend a lot on artificial snow",
              "Sellaronda crowded in peak weeks",
            ],
            perChi: "Those who ski for the pleasure of touring, those who count scenery and lunch among the reasons for the day, families and intermediate levels.",
          },
          {
            nome: "Cervinia-Zermatt (Aosta Valley)",
            sintesi: "The highest ski area in the Italian Alps, with an international ski link to Swiss Zermatt and summer skiing on the Plateau Rosà glacier.",
            costo: "high, with a significant surcharge for the international pass to Zermatt",
            durata: "5-7 days",
            pro: [
              "Very high altitude: it's the Italian ski area with the most guaranteed snow, and you can ski until late spring",
              "The link to Zermatt lets you ski in two countries on the same day, under the Matterhorn from both sides",
              "Very long, wide runs, perfect for racking up kilometers",
              "Summer skiing on the glacier",
            ],
            contro: [
              "The town of Cervinia has no character at all: it's a resort built for skiing, with no historic center",
              "Exposed to wind and fog up high, with frequent lift closures on bad days",
              "The surcharge for Zermatt is steep",
              "Few difficult runs in proportion",
            ],
            perChi: "Those who want guaranteed snow and long runs, and those who go at the end of the season when everywhere else you ski on rotten snow.",
          },
          {
            nome: "Livigno",
            sintesi: "A duty-free zone in Alta Valtellina with a minimum altitude of 1,800 meters, favorable exposure and a strong vocation for snowparks and freestyle. 2026 Olympic venue for freestyle and snowboard events.",
            costo: "medium, with the advantage of tax exemption on equipment, fuel and alcohol",
            durata: "5-7 days",
            pro: [
              "High starting altitude and dry climate: among the Italian resorts with the most reliable snow",
              "Duty-free zone: equipment, fuel and sundries cost quite a lot less",
              "The snowpark is among the best in Europe, and the Olympic facilities have raised the bar even further",
              "Great for cross-country skiing too, with very extensive loops",
            ],
            contro: [
              "Getting there takes a while: the road goes over high passes or through the tunnel, and in case of snow travel times stretch considerably",
              "The town is long and spread out, and you need shuttles",
              "The ski area is smaller than the Dolomite ones",
              "Very intense dry cold in January",
            ],
            perChi: "Freestylers, snowboarders, those looking for guaranteed snow without Dolomite prices, those who also cross-country ski.",
          },
          {
            nome: "Via Lattea (Piedmont)",
            sintesi: "Sestriere, Sauze d'Oulx, Sansicario, Claviere and French Montgenèvre: four hundred kilometers of slopes on a single lift pass, an hour and a half from Turin.",
            costo: "much lower than Dolomiti Superski for the same size",
            durata: "4-6 days",
            pro: [
              "The best kilometers-to-price ratio in the Italian Alps",
              "The link to France is included in the full lift pass",
              "Very convenient from Turin and the northwest: it can even be done in a day",
              "Olympic-level technical runs at Sestriere, a legacy of the 2006 Games",
            ],
            contro: [
              "Less reliable snow than the higher Alpine ski areas, with heavy dependence on man-made snow",
              "The resorts are ugly to look at, products of the building boom of the Sixties and Seventies",
              "Services and huts not on the Dolomite level",
              "Connections between sectors are sometimes slow",
            ],
            perChi: "Those who want lots of kilometers while spending little, those who live in the northwest, intermediate and advanced skiers.",
          },
          {
            nome: "Monterosa Ski (Aosta Valley and Piedmont)",
            sintesi: "Champoluc, Gressoney and Alagna linked together beneath the Monte Rosa massif. It's the Italian benchmark for off-piste.",
            costo: "medium",
            durata: "5-7 days",
            pro: [
              "The best freeride in Italy: Alagna is one of the best-known freeride destinations in Europe",
              "Three Walser valleys with a strong cultural and architectural identity, which purpose-built resorts lack",
              "High altitudes and north-facing slopes that hold the snow well",
              "Less crowded than the big names",
            ],
            contro: [
              "A ski area designed for expert skiers: beginners have little here",
              "Off-piste here is serious and requires self-rescue gear and a guide",
              "Links between the valleys are cut off in strong wind",
              "Fewer services and less nightlife",
            ],
            perChi: "Freeriders, expert skiers, those who want the mountains more than the ski resort.",
          },
          {
            nome: "Apennines: Roccaraso, Campo Felice, Abetone, Monte Amiata",
            sintesi: "The Apennine resorts, from the large Roccaraso-Rivisondoli ski area in Abruzzo to the Tuscan and Emilian hubs.",
            costo: "the lowest of all, often half the Alps",
            durata: "weekend",
            pro: [
              "Lift pass, lodging and dining prices far from Alpine ones",
              "Convenient for anyone living in central-southern Italy: you ski a few hours from Rome and Naples",
              "Roccaraso has serious size, the largest in the Apennines",
              "A more family-friendly, less social atmosphere",
            ],
            contro: [
              "Low altitudes: snow cover is the critical variable and in recent winters it has often wavered",
              "Short and increasingly uncertain seasons",
              "Less extensive and less varied runs",
              "Heavy crowding on weekends, because it's the catchment area for the whole center-south",
            ],
            perChi: "Those who live in the center-south, those who ski only a few days a year, families on a tight budget.",
          },
        ],
        raccomandazione:
          "The most useful criterion today is **altitude**, because it decides whether there will be snow: above two thousand meters at the start you ski with reasonable certainty, below eighteen hundred you depend on the snow cannon. For a classic ski week with family or intermediate level, **Dolomiti Superski**, accepting the price and going in January after Epiphany or in March. For guaranteed snow and late-season skiing, **Cervinia**. For off-piste, **Monterosa**. For lots of kilometers at a low price, **Via Lattea**. For freestyle and guaranteed snow without Dolomite prices, **Livigno**. The Apennines make sense for those who live in the center-south and ski only a few days, knowing the season has become a gamble.",
      },
      {
        titolo: "When to go: the five seasons of the ski week",
        introduzione:
          "In the same resort, in the same ski area, the same apartment can cost double depending on the week. Knowing the calendar is the most effective way to save on snow.",
        opzioni: [
          {
            nome: "December up to the Immaculate Conception",
            sintesi: "The season opener, with December 8 as the first big weekend.",
            costo: "low outside the long weekend, high during it",
            durata: "weekend or a few days",
            pro: ["Low prices on weekdays", "Fresh slopes and few people", "The feel of early season"],
            contro: ["Uncertain snow cover: often only part of the ski area is open", "Very short days", "The Immaculate Conception long weekend already has high-season prices"],
            perChi: "Those who want to ski early and accept that it's half open.",
          },
          {
            nome: "Christmas and New Year",
            sintesi: "The two most expensive weeks of the year, by far.",
            costo: "the highest of the year, with differences of even 40% compared with January",
            durata: "week",
            pro: ["Events and nightlife at their peak", "All lifts open", "If you're traveling with family, it coincides with school vacations"],
            contro: ["Sky-high prices on everything", "Crowded slopes and lift lines", "Must be booked months ahead"],
            perChi: "Those with no calendar alternatives, and those looking for atmosphere more than skiing.",
          },
          {
            nome: "January after Epiphany",
            sintesi: "The best window for value across the whole season.",
            costo: "the lowest of high season, often with aggressive deals",
            durata: "week",
            pro: [
              "Prices plunge right after January 6",
              "Snow generally excellent and ski areas fully open",
              "Empty slopes on weekdays",
            ],
            contro: ["Intense cold, with harsh days up high", "Days still short", "Less nightlife"],
            perChi: "Anyone who can choose their dates. It's the right answer in most cases.",
          },
          {
            nome: "February",
            sintesi: "The month with statistically the most reliable snow, but it coincides with school ski weeks.",
            costo: "high, with peaks in school vacation weeks",
            durata: "week",
            pro: ["Snow at its best", "Lengthening days", "Ski areas at peak efficiency"],
            contro: ["Crowding in school vacation weeks, which change by region", "High prices", "Lift lines in the middle of the day"],
            perChi: "Those who put snow quality above everything, avoiding the school weeks of their own region and neighboring ones.",
          },
          {
            nome: "March and early April",
            sintesi: "The spring skiing season: sun, long days, falling prices.",
            costo: "going down, with strong deals at the end of the season",
            durata: "week or weekend",
            pro: [
              "Long, bright days: you ski from nine to five",
              "Quite a bit lower prices",
              "Lunches on the hut terraces, which are half the pleasure",
              "Few people after the school weeks",
            ],
            contro: [
              "The snow transforms: hard in the morning, mushy in the afternoon, and at low altitudes it can disappear",
              "Some lifts close earlier",
              "You need high altitude to have guarantees",
            ],
            perChi: "Those who ski well and can handle transformed snow, and those who count the sun among the reasons to go to the mountains.",
          },
        ],
        raccomandazione:
          "**January after Epiphany** if you can choose freely: same slopes, same ski area, forty percent less and no lines. **March at high altitude** if you ski well and want the sun. Christmas and New Year only if the calendar leaves no alternatives, and in that case booking months ahead.",
      },
    ],
    miaEsperienza:
      "Italian skiing stands out from French or Swiss skiing for the lunch, more than for the length of the runs. In France you ski hard and eat in a self-service; in the Dolomites you do four hours in the morning, sit down in a hut at two thousand four hundred meters and eat canederli and strudel in front of a pink wall. Those who ski to rack up kilometers consider it wasted time, those who go to be in the mountains consider it the point. The Sellaronda, the circuit around the Sella Group, is both the most beautiful and the most overrated thing. The idea is gorgeous (four passes, four valleys, an entire massif circled on skis in a day), but in peak weeks it's a continuous line, with the last lifts closing very early and the real risk of ending up on the wrong side. It should be done in January, starting at nine. In recent years, though, altitude has changed things: below eighteen hundred meters natural snow is no longer a guarantee, and choosing the resort by reputation instead of elevation is the quickest way to find a white tongue in the middle of the grass.",
    luoghi: [
      {
        "nome": "Sellaronda",
        "testo": "The ski circuit around the Sella massif: four passes (Gardena, Sella, Pordoi, Campolongo) and four valleys (Val Gardena, Val di Fassa, Arabba, Alta Badia). The circuit, about 40 km, alternates pistes and lifts, mostly easy and intermediate runs, with views over the Dolomites all the way round.",
        "come": "Start from any village around the Sella (Selva, Canazei, Arabba, Corvara) with a Dolomiti Superski pass. The clockwise direction is marked with orange signs, the anticlockwise one with green signs.",
        "quando": "In season, December to mid April. Start early and reach the last lift before closing: anyone who arrives late has to take a taxi back.",
        "tempo": "a full day: 4-5 hours on skis plus breaks",
        "costo": "Dolomiti Superski lift pass 2026/27: adult day pass €89 in high season and €80 in regular season; 6 days €453 or €407",
        "orari": "Season from 28 November 2026; high season 20 December to 9 January and 31 January to 20 March 2027. Lifts run during the day, with different hours for each lift: check them on the official app",
        "url": "https://www.dolomitisuperski.com/",
        "lat": 46.5,
        "lng": 11.8333,
        "consiglio": "Check the last-lift times for each pass the same morning and carry something to eat in your pocket."
      },
      {
        "nome": "Alta Badia and Gran Risa",
        "testo": "The Ladin Val Badia has wide, well-groomed pistes and some of the best food in the Alps. The Gran Risa, at La Villa, is the World Cup giant slalom run: long and steep.",
        "come": "Stay in Corvara, La Villa or San Cassiano and take the lifts straight from the village. The Dolomiti Superski pass also reaches the Sellaronda.",
        "quando": "December to April. January and March are the best months for snow and prices.",
        "tempo": "2-3 days to explore the area",
        "costo": "Dolomiti Superski lift pass 2026/27: adult day pass €89 in high season and €80 in regular season; 6 days €453 or €407",
        "orari": "Season from 28 November 2026; high season 20 December to 9 January and 31 January to 20 March 2027. Lifts run during the day, with different hours for each lift: check them on the official app",
        "url": "https://www.dolomitisuperski.com/",
        "lat": 46.5496,
        "lng": 11.874,
        "consiglio": "Have lunch in a mountain hut and book in high season: the best ones run out of tables early."
      },
      {
        "nome": "Cortina d'Ampezzo",
        "testo": "The 2026 Olympic resort, with three main areas: Tofane, Faloria-Cristallo and Cinque Torri-Lagazuoi. Runs from intermediate to the most demanding, with the Tofane walls as a backdrop. The Lagazuoi area also has the First World War ski tour.",
        "come": "Stay in Cortina and take the gondola or shuttle to the lift base; valley ski buses link the three areas.",
        "quando": "December to April. In the weeks after Epiphany and in late February prices drop.",
        "tempo": "3-4 days",
        "costo": "Dolomiti Superski lift pass 2026/27: adult day pass €89 in high season and €80 in regular season; 6 days €453 or €407",
        "orari": "Season from 28 November 2026; high season 20 December to 9 January and 31 January to 20 March 2027. Lifts run during the day, with different hours for each lift: check them on the official app",
        "url": "https://www.dolomitisuperski.com/",
        "lat": 46.5333,
        "lng": 12.1333,
        "consiglio": "After the 2026 Olympics some lifts and runs were changed: check the updated map before planning your days."
      },
      {
        "nome": "Cervinia and Zermatt",
        "testo": "A high-altitude ski area: from Breuil-Cervinia (about 2,050 m) you climb to the Plateau Rosà (about 3,480 m) and can ski on the glacier even in summer. With the international pass you cross into Switzerland and ski down to Zermatt, under the Matterhorn.",
        "come": "From Aosta drive or take the bus to Breuil-Cervinia. The lifts start from the village. For Zermatt you need the extended pass.",
        "quando": "November to May for snow at altitude; the link to Zermatt depends on the weather and wind.",
        "tempo": "3-5 days; the Cervinia-Zermatt trip takes a full day",
        "costo": "Cervinia lift pass 2026/27 on the Italian side: €64 a day with a single rate all season, €338 for 6 days. With Zermatt (Matterhorn Ski Paradise) €88 a day",
        "orari": "Season on the Italian side from 24 October 2026 to 2 May 2027; the link with Zermatt depends on wind and weather",
        "url": "https://www.cervinia.it/",
        "lat": 45.9344,
        "lng": 7.6311,
        "consiglio": "Check the last lift for coming back from Switzerland: if you miss the last ride, you go back by taxi or train at high cost."
      },
      {
        "nome": "Courmayeur and Skyway Monte Bianco",
        "testo": "Courmayeur lies at the foot of Mont Blanc. The Skyway cable car climbs to Punta Helbronner (3,466 m), where you see the massif up close. The pistes are shorter than in the big ski areas, but there are famous off-piste routes, such as the Vallée Blanche, to be done only with a guide.",
        "come": "Courmayeur is reached by car or bus from Aosta. The Skyway starts at Pontal d'Entrèves, a few minutes from the centre.",
        "quando": "December-April. For the Skyway choose clear days: with clouds there is no view.",
        "tempo": "2-3 days; the Skyway takes half a day",
        "costo": "Adult day pass about €75 (2026/27); Skyway return ticket to Punta Helbronner about €55 per person",
        "url": "https://www.montebianco.com/",
        "lat": 45.8159,
        "lng": 6.9561,
        "consiglio": "Anyone who wants the Vallée Blanche must book a mountain guide in advance and check crevasse conditions."
      },
      {
        "nome": "Via Lattea (Sestriere and Sauze d'Oulx)",
        "testo": "A large Piedmont ski area linking Sestriere, Sauze d'Oulx, Sansicario, Cesana and Claviere, with a crossing into France at Montgenèvre. Sestriere hosted the 2006 Olympics. The runs are varied and the feel is less luxurious than in the Dolomites.",
        "come": "From Turin by car up the Susa valley. There is also a train to Oulx, then a bus to Sauze or Sestriere.",
        "quando": "December to April. Altitudes are lower than Cervinia: snow is less certain at the start and end of the season.",
        "tempo": "3-5 days",
        "costo": "Vialattea lift pass 2026/27: day pass €54, €62 in peak season (24 December-6 January) at the ticket office; 6 days from €273.50 to €325.50",
        "url": "https://www.vialattea.it/",
        "lat": 44.9582,
        "lng": 6.8788,
        "consiglio": "For anyone coming from Turin it is the most convenient choice for a weekend: you can do it without two long nights on the road."
      },
      {
        "nome": "Livigno",
        "testo": "A duty-free zone in Valtellina, at 1,816 m, with some of the most reliable snow in the Italian Alps. Wide, quiet pistes, good for beginners and families, and a big snowpark. Fuel, alcohol and perfume cost less here.",
        "come": "From Milan by car, via Bormio and the Eira Pass, or from Switzerland through the Munt la Schera tunnel. Check winter road conditions.",
        "quando": "Late November to April.",
        "tempo": "3-5 days",
        "costo": "Lift pass 2026/27: day pass €66, €74.50 in high season, €51.50 in promo periods; 6 days from €331 to €374.50",
        "orari": "Promo rate from 28 November to 18 December 2026 and from 10 April to 2 May 2027; high season 26 December to 8 January and 31 January to 29 March 2027",
        "url": "https://www.livigno.eu/",
        "lat": 46.5382,
        "lng": 10.136,
        "consiglio": "There are customs checks on leaving, with limits on quantities of alcohol, tobacco and fuel: find out before shopping."
      },
      {
        "nome": "Marmolada",
        "testo": "A long run descends from the glacier, from Punta Rocca to Malga Ciapela, with a huge vertical drop. It is a high-altitude run, open depending on snow conditions.",
        "come": "From Malga Ciapela, in the Alto Agordino, a cable car in three sections goes up to Punta Rocca. From there you ski down the run. The lifts are part of Dolomiti Superski.",
        "quando": "December to April, often with good snow in spring. The lifts depend on the weather.",
        "tempo": "half a day for the descent",
        "costo": "Dolomiti Superski lift pass 2026/27: adult day pass €89 in high season and €80 in regular season; 6 days €453 or €407",
        "orari": "Season from 28 November 2026; high season 20 December to 9 January and 31 January to 20 March 2027. Lifts run during the day, with different hours for each lift: check them on the official app",
        "url": "https://www.dolomitisuperski.com/",
        "lat": 46.4275,
        "lng": 11.9131,
        "consiglio": "The descent is long: check conditions and the last ride, and carry some liquids."
      },
      {
        "nome": "Madonna di Campiglio",
        "testo": "Trentino's best-known resort, below the Brenta Dolomites, linked on skis with Pinzolo and Folgarida-Marilleva. The Canalone Miramonti is the night run of the 3Tre, the World Cup slalom. The village is elegant and expensive, with shops and nightlife.",
        "come": "By car from Trento in about an hour and a half, or by regional bus from Trento. The lifts start from the village.",
        "quando": "December to April; January after Epiphany and March are cheaper.",
        "tempo": "3-5 days",
        "costo": "Skiarea Campiglio lift pass 2026/27: day pass €75 in regular season, €87 in high season, €89 in peak season; 6 days from about €376 to €445",
        "orari": "Peak season 5-8 December 2026, 28 December-6 January and 7-20 February 2027; on Sundays 3- to 6-day passes cost €10 more",
        "lat": 46.2319,
        "lng": 10.8261,
        "consiglio": "To spend less, stay in Pinzolo, down in the valley, and take the gondola up into the ski area."
      },
      {
        "nome": "Val Gardena and Seceda",
        "testo": "Selva, Santa Cristina and Ortisei lie on the Sellaronda and have runs for every level. The Saslong is the World Cup downhill; from the Seceda, above Ortisei, the Odle peaks are close up.",
        "come": "Train to Bolzano and bus 350 up the valley, or by car from the A22 (Chiusa exit). The valley ski bus links the three villages.",
        "quando": "December to April. Take the Seceda cable car on a clear day.",
        "tempo": "2-4 days",
        "costo": "Dolomiti Superski lift pass 2026/27: adult day pass €89 in high season and €80 in regular season; 6 days €453 or €407",
        "orari": "Season from 28 November 2026; high season 20 December to 9 January and 31 January to 20 March 2027. Lifts run during the day, with different hours for each lift: check them on the official app",
        "url": "https://www.dolomitisuperski.com/",
        "lat": 46.5558,
        "lng": 11.7606
      },
      {
        "nome": "Monterosa Ski (Champoluc, Gressoney, Alagna)",
        "testo": "Three valleys below Monte Rosa linked on skis. Champoluc and Gressoney have wide runs and Walser villages; Alagna is one of Europe's best-known freeride spots.",
        "come": "Champoluc and Gressoney from the A5 motorway (Verrès and Pont-Saint-Martin exits); Alagna from Valsesia. Valley buses leave from Verrès and Pont-Saint-Martin stations.",
        "quando": "December to April. Off-piste only with a guide and after reading the avalanche bulletin.",
        "tempo": "3-5 days",
        "costo": "Dynamic pricing: the day pass changes with the date and with how early it is bought online",
        "url": "https://www.monterosaski.eu/",
        "lat": 45.8333,
        "lng": 7.7333
      },
      {
        "nome": "Bormio",
        "testo": "A historic town in upper Valtellina with the Stelvio run, one of the toughest downhills on the World Cup circuit and venue of the men's alpine races at the 2026 Games. After skiing there are the thermal baths.",
        "come": "Train from Milan to Tirano and bus to Bormio, or by car along the SS38. The gondola leaves from the town.",
        "quando": "December to April.",
        "tempo": "3-5 days",
        "costo": "Multi-day passes at dynamic prices, with discounts of up to 25% when bought online in advance",
        "lat": 46.4667,
        "lng": 10.3667,
        "consiglio": "Livigno is about an hour away: the two ski areas can be combined in the same week."
      },
      {
        "nome": "Plan de Corones (Kronplatz)",
        "testo": "A mountain with a broad, rounded summit above Brunico, with runs coming down every side. At the top is Lumen, the museum of mountain photography. It is part of Dolomiti Superski.",
        "come": "Val Pusteria train to Brunico or Perca, where the station is next to the gondola. By car from the A22, Bressanone exit.",
        "quando": "December to April.",
        "tempo": "2-3 days",
        "costo": "Dolomiti Superski lift pass 2026/27: adult day pass €89 in high season and €80 in regular season; 6 days €453 or €407",
        "orari": "Season from 28 November 2026; high season 20 December to 9 January and 31 January to 20 March 2027. Lifts run during the day, with different hours for each lift: check them on the official app",
        "url": "https://www.kronplatz.com/",
        "lat": 46.7381,
        "lng": 11.96
      },
      {
        "nome": "Roccaraso and Alto Sangro",
        "testo": "The largest ski area in the Apennines, in Abruzzo, between Roccaraso, Rivisondoli and Pescocostanzo. It is the snow for people living in Rome and Naples: prices far below the Alps, but seasons that are less and less certain.",
        "come": "By car from Rome or Naples in about two and a half hours. The Aremogna lifts are a few kilometres from the town.",
        "quando": "January and February, on weekdays: weekends are very crowded. Check the snow report before leaving.",
        "tempo": "a weekend",
        "lat": 41.8466,
        "lng": 14.0785
      }
    ],
    programmi: [
      {
        "titolo": "1 day",
        "tappe": [
          "Early in the morning be at the cable car in Corvara or Selva, with a Dolomiti Superski pass and a map in your pocket.",
          "Do the Sellaronda clockwise or anticlockwise, stopping for a quick lunch in a hut around midday.",
          "Check the last-lift times for each pass and be back before closing."
        ]
      },
      {
        "titolo": "3 days",
        "tappe": [
          "Day 1, Alta Badia: wide, easy pistes to warm up, lunch in a hut, Gran Risa in the afternoon.",
          "Day 2, Sellaronda in a day, starting early.",
          "Day 3, Val Gardena or Cortina for a change of scene, back the same day or evening."
        ]
      },
      {
        "titolo": "7 days",
        "tappe": [
          "Day 1: warm-up day nearby, free afternoon and no hurry.",
          "Day 2: Sellaronda in a day.",
          "Day 3: Marmolada with the descent from the glacier.",
          "Day 4: Cortina and Lagazuoi, with the First World War tour.",
          "Day 5: free day, or a lesson or cross-country skiing.",
          "Day 6: Alta Badia and Gran Risa.",
          "Day 7: last run in the morning, travel back in the afternoon."
        ]
      }
    ],
    zone: [
      {
        "nome": "Corvara and Alta Badia",
        "perChi": "anyone who wants the Sellaronda from the doorstep",
        "testo": "Lifts right by the villages, excellent huts, Ladin culture. Ski-in/ski-out is common, prices are high in high season. It is quiet in the evening."
      },
      {
        "nome": "Selva di Val Gardena",
        "perChi": "anyone who wants evening life and services",
        "testo": "A lively village with shops and bars, and the Sellaronda within walking reach. More crowded than Alta Badia and more expensive. Passo Gardena is just above."
      },
      {
        "nome": "Breuil-Cervinia",
        "perChi": "skiers who want guaranteed snow",
        "testo": "High altitude and wide pistes, link to Zermatt. The village is built for skiing and has little charm. Wind and fog can close the high lifts."
      },
      {
        "nome": "Livigno",
        "perChi": "families, beginners, anyone who wants to save on some purchases",
        "testo": "Reliable snow, easy pistes and lower prices on goods thanks to the duty-free zone. Far from the other big resorts: you arrive only by car or on long bus journeys."
      }
    ],
    sapori: [
      {
        "nome": "Canederli and casunziei",
        "testo": "Canederli across the Dolomites; casunziei are the half-moon ravioli of Cortina, filled with beetroot and dressed with butter and poppy seeds."
      },
      {
        "nome": "Polenta concia and Aosta Valley fondue",
        "testo": "In the Aosta Valley, polenta with melted cheese and fondue with fontina, often with toasted bread. Eaten in the huts and restaurants of Courmayeur and Cervinia."
      },
      {
        "nome": "Pizzoccheri",
        "testo": "Buckwheat tagliatelle with cabbage, potatoes and Casera cheese. Typical of Valtellina and Livigno."
      },
      {
        "nome": "Goulash and barley soup",
        "testo": "Hot hut dishes in South Tyrol, perfect to recover in the middle of a day on skis."
      },
      {
        "nome": "Vin brulé",
        "testo": "Hot red wine with spices and citrus. Drunk in the trackside huts to warm up, but alcohol and skiing do not mix."
      },
      {
        "nome": "Kaiserschmarrn",
        "testo": "A sweet pancake torn into pieces with cranberry jam, the dessert of many South Tyrol huts."
      }
    ],
    attenzioni: [
      "By law anyone doing ski touring, off-piste or snowshoeing in snowy terrain outside groomed pistes must carry an avalanche transceiver, shovel and probe. A helmet is compulsory for under-18s and third-party liability insurance is compulsory for all skiers.",
      "On many mountain roads snow chains on board or winter tyres are required, normally from 15 October to 15 April. Check the order for the specific road: dates vary.",
      "Rescue on and off the piste in Italy may be charged, and a helicopter is very expensive. Check what your ski pass covers and take out insurance.",
      "At Christmas, New Year and in February weeks prices rise sharply and the pistes are very crowded. Book early or choose January after Epiphany or March.",
      "In lower resorts natural snow is not guaranteed: check webcams and the snow report before booking.",
      "At Cervinia wind and fog often close the high lifts: keep a plan B at lower altitude. At Livigno there are customs checks on leaving."
    ],
    gite: [
      {
        "nome": "Bolzano and the Ötzi Museum",
        "distanza": "about 40 km from Val Gardena",
        "come": "Bus 350 from Ortisei or by car",
        "testo": "A rest day for the legs: the South Tyrol Museum of Archaeology with the Similaun mummy, the arcades and, in December, the Christmas market."
      },
      {
        "nome": "Lake Braies in winter",
        "distanza": "about 35 km from Cortina",
        "come": "By car via Dobbiaco",
        "testo": "The frozen lake below the Croda del Becco, with a walk around the shore. After fresh snow, snowshoes make the walk easier."
      },
      {
        "nome": "Bormio thermal baths",
        "distanza": "about 40 km from Livigno",
        "come": "By car or regular bus",
        "testo": "Outdoor pools with naturally hot water and views of snowy peaks: the easiest way to recover mid-week."
      },
      {
        "nome": "Roman Aosta",
        "distanza": "about 35 km from Courmayeur, 50 from Cervinia",
        "come": "Bus or car along the valley",
        "testo": "The Roman theatre, the Arch of Augustus and the collegiate church of Sant'Orso in half a day, useful when wind closes the high lifts."
      }
    ],
    faq: [
      {
        "domanda": "How much is a Dolomites lift pass in 2026/27?",
        "risposta": "The Dolomiti Superski adult day pass costs €89 in high season and €80 in regular season; the 6-day pass €453 or €407. Buying it together with accommodation, as a package, lowers the cost."
      },
      {
        "domanda": "When is the best time for a ski week?",
        "risposta": "January after Epiphany: usually good snow, empty slopes and prices up to 40% lower than at Christmas. March is excellent at altitude for those who want sun and long days."
      },
      {
        "domanda": "Where is snow most reliable in Italy?",
        "risposta": "In ski areas starting above 1,800-2,000 metres: Cervinia, which reaches about 3,480 metres, Livigno and the high parts of the Dolomites. Below that you often ski on artificial snow."
      },
      {
        "domanda": "Do I need insurance to ski in Italy?",
        "risposta": "Yes: since 2022 third-party liability insurance has been compulsory for skiing on pistes. Mountain rescue is also charged, and a helicopter can cost thousands of euros: check what the policy sold with the lift pass covers."
      },
      {
        "domanda": "Is the Sellaronda suitable for an intermediate skier?",
        "risposta": "Yes, the runs are almost all blue and red. What tires you is the length: start at nine, in whichever direction you prefer (green signs anticlockwise, orange clockwise: I've done both), and check the wind and the times of the last lifts."
      },
      {
        "domanda": "Can I reach the slopes without a car?",
        "risposta": "Yes. For Val Gardena, train to Bolzano and bus 350; for Val di Fassa there is the FlySki Shuttle from Verona, Venice, Treviso, Bergamo and Milan airports at weekends from 19 December 2026 to 29 March 2027, about €50 each way."
      }
    ],
    esperienzeSlugs: ['sellaronda', 'scialpinismo-ciaspole'],
    tripSlugs: ['settimana-bianca'],
    imageAlt: "Snowy slopes with ski lifts above Madonna di Campiglio and the peaks of the Alps in the background",
    immagine: '/images/italia/sciare-in-italia.jpg',
  },
  {
    slug: 'roma',
    paeseSlug: 'italia',
    ordine: 3,
    nome: "Rome",
    tipologia: ['città d\'arte', 'archeologia', 'gastronomia'],
    giorniConsigliati: "4-5 days, and it's not enough",
    visitataPersonalmente: true,
    introduzione:
      "Three thousand years of layers in a historic center that is entirely a UNESCO site and contains a sovereign state. It's the only city in the world where you dig for a subway, find an imperial barracks, and the whole thing is treated as a logistical problem rather than a discovery.",
    percheAndarci:
      "No other place has so many layers stacked on top of each other. And unlike nearly every other great European art city, Rome is still lived in at its center: in the rioni (neighborhoods) people buy bread, argue and live.",
    cosaVedere: [
      "The Colosseum, the Roman Forum and the Palatine, with the single ticket: **named tickets since 2023, with ID required at the entrance**",
      "The Vatican Museums and the Sistine Chapel, plus St. Peter's with the dome",
      "The Pantheon, which has had an entrance ticket since 2023, and the largest unreinforced concrete dome ever built",
      "Trajan's Forum, the Markets and the Domus Aurea, with guided visits in very limited numbers",
      "Trastevere, the Ghetto and Monti: the rioni where Rome is still a place where people live",
      "The Galleria Borghese, booking required with entries every two hours",
      "The Appian Way and the aqueducts, the Rome almost nobody puts on the itinerary",
    ],
    cosaFare: [
      "Underground Rome: Basilica of San Clemente, Case Romane del Celio, Domus Aurea (see the dedicated experience page)",
      "Walking the Appian Way on Sunday, when it's closed to traffic (see the dedicated experience page)",
      "Aperitivo and dinner in the neighborhoods instead of around the monuments: that's where you eat well",
      "Walking into ten or so random churches: in Rome, Caravaggio's painting is free and often there's nobody there",
    ],
    doveDormire:
      "Monti and Trastevere to stay in a lively neighborhood, Prati for the lowest prices and the convenience of Metro line A to the Vatican, Testaccio for good food and staying out of the crush. Better to avoid the areas right around Termini Station at night and the Trevi Fountain area, which is impassable by day.",
    doveMangiare:
      "Roman cuisine is four pastas (cacio e pepe, gricia, amatriciana, carbonara) plus the quinto quarto (offal), which few people try and which explains the city better than the pastas do: coda alla vaccinara, tripe, coratella. Eat in a trattoria in Testaccio or Pigneto, not in the center. Carciofo alla giudia (Jewish-style artichoke) in the Ghetto in season (late winter to spring), thin, crispy Roman pizza, supplì as a snack. **The most important rule: don't eat at any place with photos of the dishes outside or with someone inviting you in.**",
    comeArrivare:
      'Fly into Fiumicino (FCO), with the Leonardo Express reaching Termini in 32 minutes, or into Ciampino (CIA) for low-cost flights. By train, high-speed service connects Rome to Milan in three hours and to Naples in a little over an hour. The Leonardo Express costs €14 and runs every 15 minutes until about 23:30; white taxis from the official rank charge a fixed €55 inside the Aurelian Walls. From Ciampino the bus to Termini costs about €6 and takes 40 minutes; the fixed taxi fare is about €40.',
    comeSpostarsi:
      "The metro has three lines (few for a city this size, for archaeological reasons: every dig finds something), buses are slow and irregular, trams are useful on a few routes. **The historic center is done on foot**, and it's the only sensible way: distances are shorter than they seem and almost everything is within two kilometers.",
    periodoMigliore:
      "**From October to March**, without a doubt. April, May and September are beautiful and full of people; July and August are hard, with temperatures above 38 degrees and heat waves that make visiting tiring and for some risky. In August, on the other hand, many Romans are away and the city changes face, but many trattorias are closed.",
    costi:
      'Single ticket for Colosseum-Forum-Palatine, named and timed; Vatican Museums that you have to book, even if it\'s not formally required; Galleria Borghese with entries capped every two hours. Churches are almost all free, and they contain a huge part of what you come to see. Rough daily budget per person, sharing a double: low €70-90, mid €130-180, high over €250.',
    erroriDaEvitare: [
      "Buying the Colosseum ticket on the spot or from street sellers: it's **named**, you need an original ID (not a copy), and from 2026 changing the name is even more restricted. Buy only through the official channel, weeks ahead for the best time slots",
      "Not booking the Galleria Borghese: entries are capped in two-hour slots and sell out",
      "Eating within three hundred meters of a famous monument",
      "Planning the Vatican and the Colosseum on the same day: they're two heavy half-days and sit at opposite ends of the center",
      "Assuming you can enter St. Peter's in shorts: the dress code is checked at the entrance",
      "Going in July or August without organizing your days around the heat, with museums in the middle hours",
    ],
    miaEsperienza:
      "Rome is visited badly precisely because people think they know it. The trap is the Colosseum-Trevi-Vatican triangle, done in two days with your tongue hanging out, standing in line, eating badly. Two things stayed with me that cost nothing. The first is the churches: San Luigi dei Francesi has three Caravaggios, you walk in for free, and in the middle of a Tuesday morning in November there was almost nobody. You put a euro in the coin box for the light and stay ten minutes in front of the Calling of St. Matthew. The second is the Appian Way on a Sunday, closed to traffic: you walk on original Roman paving stones among the tombs and the pines, with the aqueducts in the distance, and for kilometers there are only cyclists and families. It's half an hour from the Colosseum, yet almost none of the millions of people who photograph the Colosseum go. For eating there's just one rule: move away. In Testaccio, Pigneto or San Lorenzo you eat a well-made cacio e pepe for fifteen euros, five hundred meters from a place where the same dish costs double and is frozen.",
    luoghi: [
      {
        "nome": "Colosseum, Roman Forum and Palatine",
        "testo": "The Flavian Amphitheatre, opened in AD 80, held tens of thousands of spectators. The same ticket covers the Roman Forum, the political heart of the ancient city, and the Palatine, the hill of the imperial palaces.",
        "come": "Metro B to Colosseo. Every ticket type is in your name and you show ID at the entrance. The standard ticket is valid 24 hours, with one entry to the Colosseum (without the arena) and one to the Forum and Palatine; the Full Experience tickets (arena, underground, attic) are valid for two consecutive days.",
        "quando": "Closed on 25 December and 1 January. From 25 October 2026 to 28 February 2027 it opens at 8:30 and closes at 16:30, last entry 15:30; summer hours are longer, on the official site. First slot of the morning or the last hours to avoid queues; in summer the Forum is very hot with no shade.",
        "tempo": "half a day, 3-4 hours for everything",
        "costo": "prices on the official channel; free entry on the first Sunday of the month, 25 April, 2 June and 4 November",
        "orari": "Daily from 8:30; closes between 16:30 in winter and 19:15 in summer, last entry one hour before. Closed 25 December and 1 January.",
        "lat": 41.8902,
        "lng": 12.4922,
        "url": "https://colosseo.it/",
        "consiglio": "Buy only through the official channel and well in advance for the best slots. Visit the Forum and Palatine first if it is hot, and the Colosseum interior in the cooler hours."
      },
      {
        "nome": "Vatican Museums and Sistine Chapel",
        "testo": "Kilometres of halls with ancient and Renaissance collections: the Gallery of Maps, the Raphael Rooms and, at the end, the Sistine Chapel with Michelangelo's frescoes. The route is long and one-way, with constant crowds.",
        "come": "Metro A to Ottaviano or Cipro, then on foot. Better to book online on the official site to skip the ticket-office queue.",
        "quando": "Monday to Saturday 8am-8pm, last entry at 6pm. Closed on Sundays, except the last Sunday of the month (9am-2pm, last entry 12:30pm), when entry is free and the crowds are huge. Also closed on some religious holidays: see the calendar on the website. First slot in the morning or late afternoon.",
        "tempo": "3-4 hours",
        "costo": "€20 full price, €25 with online booking on the official website (2026)",
        "orari": "Monday-Saturday 8-20, last entry 18:00. Closed Sundays except the last one of the month (9-14, free).",
        "lat": 41.9065,
        "lng": 12.4536,
        "url": "https://www.museivaticani.va/",
        "consiglio": "In the Sistine the silence and the ban on photography are enforced by staff. Decide beforehand what to see: nobody manages to see it all."
      },
      {
        "nome": "St Peter's Basilica and dome",
        "testo": "One of the largest churches in the world, with Michelangelo's Pietà, Bernini's baldachin and the dome Michelangelo designed. From the dome you see all of Rome.",
        "come": "Metro A to Ottaviano and walk. You go through security checks; entry to the basilica is free, the climb to the dome is paid. Shoulders and knees must be covered.",
        "quando": "Every day, but closed during papal ceremonies; on Wednesday morning there is the general audience and the area is very crowded. Early in the morning.",
        "tempo": "1-2 hours, plus 1 hour for the dome",
        "costo": "basilica free; dome ticketed, with a supplement for the lift",
        "orari": "Daily from early morning to late afternoon; closed or restricted during papal celebrations.",
        "lat": 41.9022,
        "lng": 12.4539,
        "url": "https://www.basilicasanpietro.va/",
        "consiglio": "The dress code is enforced: in shorts or with bare shoulders you do not get in. Keep a light scarf in your bag."
      },
      {
        "nome": "Pantheon",
        "testo": "The temple of all the gods, rebuilt under Hadrian in the 2nd century AD. The unreinforced concrete dome is still the largest of its kind in the world, with the oculus open at the centre letting in light and also rain. Raphael and the first kings of Italy are buried inside.",
        "come": "In the centre, between Piazza Navona and the Trevi Fountain, on foot. Since 2023 entry is paid, with tickets online or on site. During religious services access is limited.",
        "quando": "Every day 9:00-19:00, last entry 18:30; on the first Sunday of the month entry is free. Early morning or evening for fewer people; in the rain the oculus creates a special atmosphere.",
        "tempo": "30-45 minutes",
        "costo": "€7 (from 1 July 2026); free on the first Sunday of the month",
        "orari": "Daily 9-19, last entry 18:30.",
        "lat": 41.8986,
        "lng": 12.4769,
        "consiglio": "Check the rules and ticket price in advance. The square outside is crowded and full of tourist restaurants: do not have lunch there."
      },
      {
        "nome": "Galleria Borghese",
        "testo": "Cardinal Scipione Borghese's collection in a villa inside the park: Bernini (Apollo and Daphne, the Rape of Proserpina), Caravaggio, Titian and Canova. It is one of the finest collections in Rome, with few visitors at a time.",
        "come": "Inside Villa Borghese, on foot from Piazza di Spagna or Piazzale Flaminio. Booking is compulsory, with two-hour entry slots.",
        "quando": "Closed on Mondays. Slots sell out days or weeks ahead in high season.",
        "tempo": "2 hours (the visit has a fixed length)",
        "costo": "about €18: €16 ticket plus €2 compulsory booking fee (2026)",
        "orari": "Tuesday-Sunday 9-19, entry in two-hour slots. Closed Mondays.",
        "lat": 41.9142,
        "lng": 12.4922,
        "url": "https://galleriaborghese.cultura.gov.it/",
        "consiglio": "Arrive a little early for ticket collection and the cloakroom. The park around is lovely for a walk afterwards."
      },
      {
        "nome": "Appian Way (Appia Antica)",
        "testo": "The queen of Roman roads, built in 312 BC. You find original paving stones, tombs, villas and aqueducts, and the catacombs of San Callisto and San Sebastiano below the road. The Appian Way Park is one of the few large green areas near the centre.",
        "come": "From the centre by bus 118 (Circo Massimo or Colosseum stop) or bus 660 (from Arco di Travertino on metro line A), then on foot; or rent a bike. On Sundays and holidays the Appia is closed to motor vehicles from Porta San Sebastiano onwards, 9:00-16:00 in winter time and 9:00-18:00 in summer time.",
        "quando": "Sunday, the best day because it is closed to cars. The catacombs have different closing days: check them on their websites before going.",
        "tempo": "half a day",
        "costo": "the road is free; catacombs and park sites are ticketed",
        "orari": "Closed to cars on Sundays and holidays from 9 to 16 (winter time) or 18 (summer time).",
        "lat": 41.856,
        "lng": 12.515,
        "url": "https://www.parcoappiaantica.it/",
        "consiglio": "The Appian Way on Sunday is not far from the Colosseum and almost nobody goes. You walk on original paving stones among tombs and pines, with the aqueducts in the distance. Bring water: there are few places to refuel along the road."
      },
      {
        "nome": "Basilica of San Clemente",
        "testo": "A 12th-century church built on top of a 4th-century basilica, itself above Roman buildings and a 2nd-century Mithraeum. Going down you cross a thousand years of the city's history across three levels.",
        "come": "A few minutes on foot from the Colosseum, on via Labicana. The upper basilica can be visited freely, the underground levels with a ticket.",
        "quando": "Hours include a break in the middle of the day; check the website. The underground rooms are damp and cool even in summer.",
        "tempo": "1 hour",
        "costo": "basilica free; underground levels ticketed",
        "lat": 41.8893,
        "lng": 12.4975,
        "url": "https://www.basilicasanclemente.com/",
        "consiglio": "It is the simplest way to understand what underground Rome means, and it is a couple of steps from the Colosseum. It pairs well with the Case Romane del Celio."
      },
      {
        "nome": "San Luigi dei Francesi",
        "testo": "The French national church in Rome, near Piazza Navona. In the Contarelli Chapel are three Caravaggio paintings on St Matthew: the Calling, the Martyrdom and the Inspiration.",
        "come": "On foot from Piazza Navona or the Pantheon, a few minutes away. Entry is free.",
        "quando": "Every day with split hours. Mid-morning on a weekday there are few people.",
        "tempo": "20-30 minutes",
        "costo": "free entry",
        "lat": 41.8996,
        "lng": 12.4746,
        "consiglio": "I went mid-morning on a Tuesday in November: you can stay ten minutes in front of the Calling of St Matthew practically alone. Bring coins."
      },
      {
        "nome": "Trastevere and the Jewish Ghetto",
        "testo": "Two neighbourhoods where Rome is still lived in. Trastevere has alleys, osterias and the basilica of Santa Maria in Trastevere with its golden mosaics. The Jewish Ghetto, near the Portico d'Ottavia, is the place for carciofo alla giudia.",
        "come": "On foot from the centre across the Tiber via Tiber Island, or by tram 8 (from Piazza Venezia, via Largo Argentina).",
        "quando": "Morning for the alleys; evening for dinner. Trastevere on Saturday night is very crowded.",
        "tempo": "half a day",
        "costo": "free to walk; Santa Maria in Trastevere free entry",
        "lat": 41.8894,
        "lng": 12.47,
        "consiglio": "To eat well, move away from restaurants with waiters inviting you in. In Testaccio, Pigneto or San Lorenzo you get a well-made cacio e pepe, often for a fraction of the price near the monuments."
      },
      {
        "nome": "Castel Sant'Angelo",
        "testo": "Built as Hadrian's mausoleum, it became a fortress, a prison and a refuge for the popes, linked to the Vatican by the Passetto di Borgo. From the Angel terrace you look down on St Peter's and the Tiber.",
        "come": "On foot from the Vatican along Via della Conciliazione, or from Piazza Navona across Ponte Sant'Angelo. You climb the Roman spiral ramp up to the terraces.",
        "quando": "Late afternoon, for sunset over St Peter's dome.",
        "tempo": "1.5-2 hours",
        "costo": "about €18 (from 1 July 2026)",
        "orari": "Tuesday-Sunday 9-19:30. Closed Mondays, 1 May and 25 December.",
        "lat": 41.9031,
        "lng": 12.4663,
        "consiglio": "It pairs well with a morning at the Vatican: leave the Museums, have lunch in Borgo and come here in the afternoon."
      },
      {
        "nome": "Trevi Fountain",
        "testo": "Nicola Salvi's Baroque fountain, completed in 1762, set against Palazzo Poli in a tiny square. It is the backdrop of La Dolce Vita and of millions of coins tossed over the shoulder.",
        "come": "On foot from the Spanish Steps or the Pantheon, ten minutes. Since 2026 the area by the basin is ticketed with controlled access; the square itself stays free.",
        "quando": "Before 8 in the morning or after 22: during the day the square is packed solid.",
        "tempo": "15-20 minutes",
        "costo": "€2 (2026) to go down to the basin; the view from the square is free",
        "lat": 41.9009,
        "lng": 12.4833,
        "consiglio": "Do not step into the fountain or sit on its edge: the police fine people."
      },
      {
        "nome": "Piazza Navona",
        "testo": "The square keeps the shape of Domitian's stadium, on which it is built. In the middle stands Bernini's Fountain of the Four Rivers, facing Borromini's façade of Sant'Agnese in Agone.",
        "come": "Five minutes' walk from the Pantheon; buses to Corso Rinascimento or Largo Argentina.",
        "quando": "Early morning or after dinner; in December there is the Befana Christmas market.",
        "tempo": "30 minutes",
        "costo": "free",
        "lat": 41.8992,
        "lng": 12.4731,
        "consiglio": "The remains of the stadium can be seen beneath the square on the Piazza di Tor Sanguigna side, even from outside."
      },
      {
        "nome": "Spanish Steps and Trinità dei Monti",
        "testo": "The 18th-century staircase climbs from Bernini's Barcaccia fountain to the church of Trinità dei Monti. Around it are Via Condotti and the fashion streets; from the top you can walk to the Pincio.",
        "come": "Metro A to Spagna, which comes out right by the square.",
        "quando": "Early morning for empty steps; in spring the azaleas are out.",
        "tempo": "30-45 minutes",
        "costo": "free",
        "lat": 41.9058,
        "lng": 12.4823,
        "consiglio": "Sitting on the steps is banned and fined."
      },
      {
        "nome": "Capitoline Museums",
        "testo": "The world's oldest public museum, on the Campidoglio square designed by Michelangelo. It holds the She-Wolf, the original equestrian Marcus Aurelius, Caravaggio and, from the Tabularium, the best view over the Forum.",
        "come": "On foot from Piazza Venezia up the Cordonata ramp. Tickets online or at the desk.",
        "quando": "In the afternoon after the Colosseum: at sunset the Tabularium looks over the Forum in the best light.",
        "tempo": "2-3 hours",
        "orari": "Daily 9:30-19:30, last entry one hour before. Closed 1 January, 1 May and 25 December.",
        "lat": 41.893,
        "lng": 12.4828,
        "url": "https://www.museicapitolini.org/"
      },
      {
        "nome": "Baths of Caracalla",
        "testo": "These 3rd-century baths, with walls over thirty metres high and mosaics still on the floor, give the true scale of Roman architecture. In summer they host the Rome Opera's open-air season.",
        "come": "Metro B to Circo Massimo and a ten-minute walk; about twenty minutes from the Colosseum on foot.",
        "quando": "Morning, when it is quiet; summer evenings for the opera.",
        "tempo": "1-1.5 hours",
        "orari": "Tuesday to Sunday from 9, closing time varies by season. Closed Mondays.",
        "lat": 41.879,
        "lng": 12.4925,
        "consiglio": "One of Rome's big sites with the fewest crowds: combine it with the Circus Maximus and the Aventine's Orange Garden."
      },
      {
        "nome": "Santa Maria Maggiore",
        "testo": "One of the four papal basilicas, with 5th-century mosaics in the nave and a gilded coffered ceiling. Pope Francis has been buried here since 2025, and his tomb draws many visitors.",
        "come": "Ten minutes' walk from Termini, or metro A/B to Termini or Cavour. Free entry after the security check; shoulders and knees covered.",
        "quando": "In the morning, before groups arrive at the tomb.",
        "tempo": "30-45 minutes",
        "costo": "free entry",
        "lat": 41.8976,
        "lng": 12.4984
      }
    ],
    programmi: [
      {
        "titolo": "1 day",
        "tappe": [
          "Morning: Colosseum, Roman Forum and Palatine with a named ticket booked for the first slot.",
          "Lunch in Monti, away from the monuments.",
          "Afternoon: Pantheon, San Luigi dei Francesi and Piazza Navona.",
          "Trevi Fountain after dinner, when the square empties.",
          "Dinner in Trastevere or the Ghetto."
        ]
      },
      {
        "titolo": "2 days",
        "tappe": [
          "Day 1: Colosseum, Forum and Palatine in the morning; San Clemente and lunch in Monti; Capitoline Museums at sunset.",
          "Day 2: Vatican Museums at the first slot and St Peter's; lunch in Borgo or Prati; Castel Sant'Angelo; Pantheon, San Luigi dei Francesi, Piazza Navona and Trevi in the evening."
        ]
      },
      {
        "titolo": "3 days",
        "tappe": [
          "Day 1: Colosseum, Forum and Palatine, San Clemente, Capitoline Museums.",
          "Day 2: Vatican Museums and St Peter's, Castel Sant'Angelo, Piazza Navona and the Pantheon.",
          "Day 3: Galleria Borghese in the morning, Spanish Steps and Trevi; in the afternoon the Appian Way (best on Sunday) or the Baths of Caracalla and Trastevere."
        ]
      }
    ],
    zone: [
      {
        "nome": "Monti",
        "perChi": "anyone who wants a lively neighbourhood close to the Colosseum and Termini",
        "testo": "Alleys, workshops and bars on foot from the Colosseum. A bit noisy in the evening, with few big hotels and many apartments. Convenient for metro and trains.",
        "fascia": "€130-250"
      },
      {
        "nome": "Trastevere",
        "perChi": "anyone who wants evening life",
        "testo": "Lanes, osterie and music. Crowded and noisy at weekends; the restaurants on the main streets are touristy. The centre is a walk across the Tiber.",
        "fascia": "€120-220"
      },
      {
        "nome": "Prati",
        "perChi": "anyone who wants to spend less and see the Vatican",
        "testo": "A residential district with lower prices and metro A for St Peter's and Termini. Not very charming, but quiet and convenient.",
        "fascia": "€100-180"
      },
      {
        "nome": "Testaccio",
        "perChi": "anyone who wants to eat well and stay out of the crowds",
        "testo": "A working-class district with historic trattorias and the market. A bit off the beaten track from the centre and the monuments, but well connected by metro B.",
        "fascia": "€90-160"
      }
    ],
    gite: [
      {
        "nome": "Tivoli: Villa d'Este and Hadrian's Villa",
        "distanza": "30 km, about 1 hour",
        "come": "Regional train from Tiburtina or Cotral bus from Ponte Mammolo (metro B); a local bus links the two villas.",
        "testo": "The Renaissance fountains of Villa d'Este and Emperor Hadrian's vast residence, both UNESCO sites. Together they fill a full day."
      },
      {
        "nome": "Ostia Antica",
        "distanza": "25 km, about 40 minutes",
        "come": "Roma-Lido train from Piramide (metro B) to Ostia Antica, on a standard city ticket.",
        "testo": "Ancient Rome's port: streets, houses, baths, a theatre and shops with the guilds' mosaics. A Pompeii with fewer crowds, half an hour from the centre."
      },
      {
        "nome": "Orvieto",
        "distanza": "1-1h20 by train",
        "come": "Regional or Intercity train from Termini, then the funicular from the station up the cliff.",
        "testo": "A tufa town on a cliff, with a cathedral whose façade is covered in mosaics and Signorelli's frescoes inside. Below lies a second town of caves and wells."
      },
      {
        "nome": "Castelli Romani and Frascati",
        "distanza": "20 km, 30 minutes by train",
        "come": "Regional train from Termini to Frascati; for Castel Gandolfo and Nemi a car is better.",
        "testo": "Hill towns on volcanic slopes with Frascati white wine, rustic fraschette taverns and the lakes of Albano and Nemi. It is where Romans go on Sundays."
      }
    ],
    sapori: [
      {
        "nome": "The four Roman pastas",
        "testo": "Cacio e pepe, gricia, amatriciana and carbonara: few ingredients and a lot of technique. Eat them in a trattoria, better in Testaccio, Pigneto or San Lorenzo than in the centre."
      },
      {
        "nome": "Carciofo alla giudia",
        "testo": "Roman artichoke fried whole, crisp outside and tender inside. Eaten in the Ghetto, in season, from late winter to spring."
      },
      {
        "nome": "Coda alla vaccinara",
        "testo": "Oxtail stewed with celery and tomato, one of the dishes of the quinto quarto. Found in traditional trattorias, especially in Testaccio."
      },
      {
        "nome": "Supplì",
        "testo": "A fried rice croquette with ragù and a heart of stringy mozzarella. Bought to take away in friggitorie and pizza-by-the-slice shops."
      },
      {
        "nome": "Roman pizza",
        "testo": "Thin and crisp, unlike the Neapolitan one. Eaten in a pizzeria in the evening, or by the slice at the counter as a snack."
      },
      {
        "nome": "Maritozzo",
        "testo": "A soft sweet bun with whipped cream, typical of the Roman breakfast. Found in cafes and pastry shops."
      }
    ],
    attenzioni: [
      "The Colosseum ticket is named and you need ID at the entrance. Buy only on the official website: street sellers and many unofficial sites charge extra.",
      "Pickpockets work on metro A and B, on buses to St Peter's, at Termini and near monuments. Keep bags closed and in front, phone in an inside pocket.",
      "Avoid restaurants with photos of dishes outside or with someone inviting you in. Check the cover charge and extras on the bill before ordering.",
      "Taxis: take only white licensed ones, with a fixed fare from Fiumicino airport to the centre inside the Aurelian Walls. Refuse anyone offering a negotiated price at arrivals.",
      "Fake centurions and people who put bracelets or roses in your hand ask for money afterwards: say no firmly. Do not enter the fountains, there is a fine.",
      "A tourist tax is charged per night, to be paid at the accommodation; the amount depends on the category. The historic centre has a ZTL with cameras: if you arrive by car, ask your hotel how to avoid a fine."
    ],
    faq: [
      {
        "domanda": "How many days do you need in Rome?",
        "risposta": "Three days cover the Colosseum, the Vatican and the historic centre without rushing. With four or five you can add the Borghese, the Appian Way and a trip to Tivoli or Ostia."
      },
      {
        "domanda": "Do you need to book the Colosseum?",
        "risposta": "Yes, in practice: the ticket is named and timed, and the best slots sell out weeks ahead. Buy only on the official site and bring ID to the entrance."
      },
      {
        "domanda": "Can you do the Vatican and the Colosseum on the same day?",
        "risposta": "You can, but it is not advisable: they are two tiring half-days at opposite ends of the centre. Better to give each its own morning."
      },
      {
        "domanda": "Where should you stay in Rome the first time?",
        "risposta": "Monti to be within walking distance of the Colosseum, Trastevere for evenings, Prati to spend less and be near the Vatican. A double ranges from about €90 in Testaccio to over €200 in Monti in high season."
      },
      {
        "domanda": "When are Rome's museums free?",
        "risposta": "The first Sunday of the month for the Colosseum, the Pantheon and state museums; the last Sunday of the month for the Vatican Museums. They are the days with the longest queues of the year."
      },
      {
        "domanda": "How do you get from Fiumicino to central Rome?",
        "risposta": "The Leonardo Express reaches Termini in 32 minutes for €14. Licensed white taxis charge a fixed €55 to the centre inside the Aurelian Walls."
      }
    ],
    esperienzeSlugs: ['roma-sotterranea', 'appia-antica'],
    tripSlugs: ['roma-4-giorni', 'grandi-citta-italia'],
    imageAlt: "The Colosseum seen from the Roman Forum among the remains of columns and cypresses, Rome",
    immagine: '/images/italia/roma.jpg',
  },
  {
    slug: 'firenze',
    paeseSlug: 'italia',
    ordine: 4,
    nome: "Florence",
    tipologia: ['città d\'arte', 'rinascimento', 'gastronomia'],
    giorniConsigliati: "3 days, plus one or two for the surrounding Tuscany",
    visitataPersonalmente: true,
    introduzione:
      "The Renaissance was born here, all within a historic center you can cross on foot in twenty minutes. For the same reason it's also one of the most saturated cities in Europe: in the same half square kilometer you have Brunelleschi's dome, the Uffizi, the David and the Ponte Vecchio.",
    percheAndarci:
      "No place in the world has so many works per square meter. And Brunelleschi's dome, built without centering using a technique nobody has ever managed to replicate exactly, is still today an engineering problem before it is a monument.",
    cosaVedere: [
      "Brunelleschi's dome, climbing the 463 steps up to the lantern: **the climb requires mandatory booking with a time slot**",
      "The Uffizi, which you have to book",
      "The Galleria dell'Accademia for the David, and the Museo dell'Opera del Duomo, which almost everyone skips and is the best in the city",
      "Palazzo Pitti and the Boboli Gardens, on the other bank",
      "The Brancacci Chapel and the Medici Chapels, less crowded and just as important",
      "San Miniato al Monte, the Romanesque church on the hill, with the monks' Gregorian chant in the afternoon",
      "The Oltrarno, with its artisan workshops, the part of the city disappearing fastest",
    ],
    cosaFare: [
      "Climbing the dome by booking the first morning slot (see the dedicated experience page)",
      "Spending an afternoon in the Oltrarno among the restoration, gilding and leather workshops",
      "Going up to San Miniato at sunset instead of Piazzale Michelangelo, which is a hundred meters away and has ten times the people",
      "Eating in a trattoria in the Oltrarno or Sant'Ambrogio instead of in the central quadrilateral",
    ],
    doveDormire:
      "The Oltrarno to stay in a still-lively neighborhood five minutes' walk from the center, Sant'Ambrogio for the prices and the market, San Frediano for the evening. The quadrilateral between the Duomo and the Signoria is very convenient and expensive, and in the evening there are no residents.",
    doveMangiare:
      "Tuscan cuisine is humble and ingredient-driven: ribollita, pappa al pomodoro, panzanella in summer, and the bistecca alla fiorentina, a precise cut, at least three fingers thick, cooked rare with no discussion and served by the kilo. Try the lampredotto sandwiches at the stands, the most Florentine thing there is, and the chicken-liver crostini. The Sant'Ambrogio market is the one the residents use; the central San Lorenzo one, on the upper floor, has become a food court.",
    comeArrivare:
      'High-speed rail: Firenze Santa Maria Novella is in the center, fifteen minutes\' walk from the Duomo, and connects to Milan in an hour and forty and Rome in an hour and a half. Florence\'s airport is small; Pisa and Bologna are the alternatives with train connections. From Peretola airport the T2 tram reaches Santa Maria Novella in about 20 minutes for about €2; taxis have a fixed daytime fare to the centre of about €28. From Pisa, the Pisa Mover plus a regional train gets you to Florence in just over an hour.',
    comeSpostarsi:
      "Everything on foot: the historic center is small, which is both its virtue and the cause of its congestion. The tram serves the outskirts and the airport. **A car in the center is useless and the ZTL (limited traffic zone) fines it**, with cameras that penalize those who don't know.",
    periodoMigliore:
      "November, January and February are the months when the city becomes livable again and museums can be visited without endless lines. April-June and September-October are the most beautiful and the most crowded. July and August are scorching and saturated.",
    costi:
      'The Uffizi and the Accademia have higher rates in high season; the combined ticket for the Duomo complex covers the dome, baptistery, bell tower, crypt and museum and is the only way up. **On the first Sunday of the month state museums are free**, and so there are huge lines. Rough daily budget per person, sharing a double: low €70-90, mid €120-170, high over €250.',
    erroriDaEvitare: [
      "Showing up at the Uffizi or the Accademia without a reservation: lines can run to hours, and in high season you risk not getting in",
      "Not booking the dome climb, which has capped time slots and sells out days ahead",
      "Skipping the Museo dell'Opera del Duomo because it's \"just an annex museum\": it holds the original doors of the Baptistery and the Bandini Pietà, and it's the best in the city",
      "Driving into the center: the ZTL is active and fines arrive at your home months later",
      "Going to Piazzale Michelangelo at sunset instead of San Miniato, which is a hundred meters higher, has the same view and a tenth of the people",
      "Ordering a \"bistecca fiorentina\" well done or under two hundred and fifty grams: it doesn't exist, and anyone serving it that way is serving something else",
    ],
    miaEsperienza:
      "Florence has a problem of scale that the guidebooks don't mention: everything you come to see fits in half a square kilometer, and from April to October the center is a dense crowd moving slowly along three axes. So the city should be done backwards: early in the morning, or in November. The dome climb booked for the first slot, at eight thirty, is a different experience from doing it at noon: you climb a narrow staircase between the two shells, pass a few centimeters from the frescoes of the Last Judgment, and at the top there's air. Almost nobody goes to the Museo dell'Opera del Duomo, which is worth as much as the Uffizi: inside are the original doors of the Baptistery (the ones in the square are copies) and Michelangelo's last Pietà, the one he wanted to destroy. There are four people. For sunset everyone goes to Piazzale Michelangelo, which is a parking lot with vendors; a hundred meters higher is San Miniato al Monte, a Romanesque church from the year 1000 with a marble-inlaid façade, the same view and, in the afternoon, monks singing Gregorian chant in the crypt.",
    luoghi: [
      {
        "nome": "Duomo and Brunelleschi's dome",
        "testo": "The cathedral of Santa Maria del Fiore with the largest masonry dome ever built, finished in 1436 without centering. Climbing the 463 steps you walk between the two shells, a few centimetres from the Last Judgement frescoes, up to the lantern with a view over the whole city.",
        "come": "Right in the centre, walkable from the station. The dome climb is by time slot and must be booked online on the Opera del Duomo's official site. Entry to the cathedral is free, with a queue at security.",
        "quando": "First slot in the morning, to climb with few people. The stairs are narrow and there are no lifts: not suitable for anyone claustrophobic or afraid of heights.",
        "tempo": "1.5 hours for the dome, plus the cathedral",
        "costo": "cathedral free; Brunelleschi Pass about €30 (2026), valid three days for dome, Baptistery, bell tower, Opera museum and crypt",
        "lat": 43.7731,
        "lng": 11.256,
        "url": "https://www.duomo.firenze.it/",
        "consiglio": "I climbed the dome in the first slot, at half past eight: it is a different experience from midday. You pass close to the frescoes and at the top there is air."
      },
      {
        "nome": "Museo dell'Opera del Duomo",
        "testo": "The museum of the Duomo complex, which many skip and is among the best in the city. Inside are the original Baptistery doors (the ones in the square are copies), Michelangelo's Bandini Pietà, Donatello's Magdalene and the models of the dome.",
        "come": "Two steps from the Duomo, behind it. The combined Duomo complex ticket includes dome, baptistery, bell tower, crypt and museum.",
        "quando": "Every day; check hours on the website. Early morning it is almost empty.",
        "tempo": "1.5-2 hours",
        "costo": "included in the Duomo complex passes",
        "lat": 43.7733,
        "lng": 11.2577,
        "url": "https://www.duomo.firenze.it/",
        "consiglio": "I would not skip it: inside are the Baptistery doors and Michelangelo's last Pietà, the one he wanted to destroy. When I went there were four people."
      },
      {
        "nome": "Uffizi Gallery",
        "testo": "One of Italy's most important painting museums: Botticelli's Birth of Venus and Primavera, Giotto's Ognissanti Madonna, Leonardo, Raphael, Michelangelo, Caravaggio. The route follows the history of painting from the Middle Ages to the 18th century.",
        "come": "On foot from Piazza della Signoria. Entry is by booking: the queue without a ticket is long even in low season. The visit is linear and there is no shortcut: choose the rooms beforehand.",
        "quando": "Tuesday to Sunday 8:15-18:30, last entry 17:30; closed on Mondays, 1 January and 25 December. First slot in the morning or late afternoon.",
        "tempo": "3 hours",
        "costo": "€25 on the day, €29 booked in advance (2026)",
        "orari": "Tuesday-Sunday 8:15-18:30. Closed Mondays.",
        "lat": 43.7678,
        "lng": 11.2553,
        "url": "https://www.uffizi.it/",
        "consiglio": "Book weeks ahead in high season. Three hours are enough for the main rooms: try to concentrate on Botticelli, Leonardo and Caravaggio."
      },
      {
        "nome": "Galleria dell'Accademia",
        "testo": "Michelangelo's David, over five metres tall, at the end of a gallery with the unfinished Prisoners. The rest of the museum is small and takes an hour.",
        "come": "On foot from the Duomo, on via Ricasoli. Booking recommended.",
        "quando": "Closed on Mondays; hours and free days on the official site. The first morning slot is best.",
        "tempo": "1-1.5 hours",
        "costo": "about €20 plus booking (2026)",
        "orari": "Tuesday-Sunday 8:15-18:50. Closed Mondays.",
        "lat": 43.7768,
        "lng": 11.2586,
        "url": "https://www.galleriaaccademiafirenze.it/",
        "consiglio": "The David is best seen up close, walking around it: the Prisoners in the gallery help you understand how Michelangelo worked. Book in advance."
      },
      {
        "nome": "Palazzo Pitti and Boboli Gardens",
        "testo": "The residence of the Medici, then the Lorraine and the Savoy, on the other bank of the Arno. Inside are the Palatine Gallery with Raphael and Titian, the royal apartments and several museums. Behind, the Boboli Garden is an Italian-style park with a view over the city.",
        "come": "On foot from the Ponte Vecchio. The museums and the garden have separate or combined tickets: check the website.",
        "quando": "Closed on Mondays. In summer the garden is hot and shadeless in many places: go early in the morning.",
        "tempo": "half a day",
        "costo": "Pitti Palace €16 on the day, €19 booked ahead; Pitti and Boboli €22 (2026)",
        "orari": "Palazzo Pitti Tuesday-Sunday 8:15-18:30, closed Mondays. Boboli from 8:15 to dusk, closed the first and last Monday of the month.",
        "lat": 43.7651,
        "lng": 11.25,
        "url": "https://www.uffizi.it/palazzo-pitti",
        "consiglio": "The Boboli Garden is the right place to rest after the crowds of the centre. Bring water."
      },
      {
        "nome": "Brancacci Chapel",
        "testo": "The fresco cycle by Masaccio and Masolino in the Carmine church, which marks the start of Renaissance painting. Masaccio's Expulsion from Eden is one of the most powerful images of the 15th century.",
        "come": "In the Oltrarno, on piazza del Carmine, walkable from the centre. Limited numbers and booking recommended.",
        "quando": "Check hours and closing days on the Florence civic museums website before going.",
        "tempo": "45 minutes",
        "lat": 43.768,
        "lng": 11.244,
        "url": "https://museicivicifiorentini.comune.fi.it/",
        "consiglio": "It is less crowded than the big museums and just as important. Before going in, read a couple of lines on Masaccio: the visit is far more interesting."
      },
      {
        "nome": "San Miniato al Monte",
        "testo": "The 11th-century Romanesque church on the hill south of the Arno, with a facade inlaid with white and green marble and a floor with zodiac motifs. The Olivetan monks sing Gregorian chant in the afternoon.",
        "come": "On foot from the Ponte Vecchio, via Porta San Niccolò and the steps, or by bus. Just above Piazzale Michelangelo.",
        "quando": "Every day. Late afternoon, for sunset and the monks' chant. Check service times on the website.",
        "tempo": "1 hour",
        "costo": "free entry",
        "lat": 43.7595,
        "lng": 11.265,
        "url": "https://www.sanminiatoalmonte.it/",
        "consiglio": "Just above Piazzale Michelangelo, which at that hour is a car park with vendors, there is the same view with fewer people. In the crypt the monks sing Gregorian chant in the afternoon."
      },
      {
        "nome": "Oltrarno: Santo Spirito and the workshops",
        "testo": "The south bank of the Arno is the part of the city where restoration, gilding, lute-making and leather workshops still exist. Piazza Santo Spirito is the heart of the district, with Brunelleschi's basilica.",
        "come": "On foot over the Ponte Vecchio or the Ponte alla Carraia. No tickets are needed: you walk and step into the workshops.",
        "quando": "Weekday afternoons, when the workshops are open. On Sundays many are closed.",
        "tempo": "half a day",
        "costo": "free to walk; Santo Spirito basilica free or by donation",
        "lat": 43.7672,
        "lng": 11.2479,
        "consiglio": "Always ask permission before photographing inside workshops. For dinner, the trattorias of the Oltrarno are better and cheaper than those around the Duomo."
      },
      {
        "nome": "Piazza della Signoria and Palazzo Vecchio",
        "testo": "The city's political square, with the copy of David, Ammannati's Neptune and the Loggia dei Lanzi full of open-air statues. Palazzo Vecchio, still the town hall, has the Hall of the Five Hundred and a tower that looks at the dome at eye level.",
        "come": "Five minutes' walk from the Duomo along Via dei Calzaiuoli. Museum and tower have separate or combined tickets.",
        "quando": "The square in the evening, after the groups have gone; the tower in good weather, as it closes in rain.",
        "tempo": "1.5-2 hours with the museum",
        "costo": "square and Loggia dei Lanzi free; museum and tower ticketed",
        "lat": 43.7694,
        "lng": 11.2562
      },
      {
        "nome": "Ponte Vecchio",
        "testo": "The only Florentine bridge spared by the Germans in 1944, with goldsmiths' shops hanging over the Arno. Above it runs the Vasari Corridor, which linked Palazzo Vecchio to Palazzo Pitti.",
        "come": "On foot from the Uffizi; the best view of the bridge is from Ponte Santa Trinita, the next one west.",
        "quando": "At dawn or sunset; during the day it is a corridor of crowds.",
        "tempo": "15-20 minutes",
        "costo": "free",
        "lat": 43.768,
        "lng": 11.2531
      },
      {
        "nome": "Bargello Museum",
        "testo": "The former palace of the podestà, later a prison, is now the museum of sculpture: Donatello's David, Michelangelo's Bacchus, bronzes by Cellini and Giambologna. Its medieval courtyard is among the finest in the city.",
        "come": "On Via del Proconsolo, three minutes from the Signoria. Off season you usually don't need to book.",
        "quando": "Early afternoon, when the Uffizi is packed.",
        "tempo": "1.5 hours",
        "costo": "about €12 (2026); combined ticket with Accademia and Medici Chapels",
        "orari": "Closed Mondays.",
        "lat": 43.7704,
        "lng": 11.2581,
        "url": "https://bargellomusei.it/"
      },
      {
        "nome": "Basilica of Santa Croce",
        "testo": "The great Franciscan church where Michelangelo, Galileo, Machiavelli and Rossini are buried. The Bardi and Peruzzi chapels hold Giotto's frescoes, and the cloister has Brunelleschi's Pazzi Chapel.",
        "come": "Ten minutes' walk from the Signoria. One ticket for basilica, cloisters and museum.",
        "quando": "In the morning; on Sundays visits open only in the afternoon.",
        "tempo": "1-1.5 hours",
        "lat": 43.7686,
        "lng": 11.2622,
        "url": "https://www.santacroceopera.it/"
      },
      {
        "nome": "Medici Chapels",
        "testo": "The Medici mausoleum behind San Lorenzo: the Chapel of the Princes clad in marble and inlaid stone, and Michelangelo's New Sacristy, with the tombs and the statues of Day, Night, Dawn and Dusk.",
        "come": "Entrance on Piazza Madonna degli Aldobrandini, five minutes from the Duomo and the station.",
        "quando": "Any time: there is rarely a queue.",
        "tempo": "45 minutes-1 hour",
        "costo": "about €11 (2026)",
        "orari": "Closed Mondays.",
        "lat": 43.775,
        "lng": 11.2532,
        "url": "https://bargellomusei.it/"
      },
      {
        "nome": "Santa Maria Novella",
        "testo": "The Dominican basilica opposite the station, with Leon Battista Alberti's marble façade. Inside are Masaccio's Trinity, Giotto's Crucifix and the Tornabuoni Chapel frescoed by Ghirlandaio.",
        "come": "Opposite Santa Maria Novella station; enter from the square or the garden side. Ticket for the whole complex.",
        "quando": "Right after arriving or before your train: it is steps from the platforms.",
        "tempo": "1 hour",
        "lat": 43.7743,
        "lng": 11.2493,
        "url": "https://www.smn.it/"
      },
      {
        "nome": "Piazzale Michelangelo",
        "testo": "The viewing terrace above the Oltrarno, with the whole of Florence in front of you: dome, Palazzo Vecchio, the Arno bridges. It is crowded and full of vendors, but it is the classic postcard.",
        "come": "About 25 minutes' walk from Ponte Vecchio up the Rampe del Poggi or Via San Niccolò; or bus 12 or 13.",
        "quando": "Early morning for light without crowds; at sunset it is better to carry on up to San Miniato.",
        "tempo": "30 minutes plus the climb",
        "costo": "free",
        "lat": 43.7629,
        "lng": 11.265
      },
      {
        "nome": "Mercato Centrale and San Lorenzo",
        "testo": "The 19th-century cast-iron covered market: butchers, cheese stalls and lampredotto on the ground floor, a food hall upstairs. Next door is San Lorenzo, the Medici church, with Michelangelo's Laurentian Library.",
        "come": "Five minutes from the station and the Duomo, through the leather stalls around it.",
        "quando": "Morning for the real market; lunchtime for the food hall.",
        "tempo": "1 hour",
        "costo": "free entry to the market",
        "lat": 43.7765,
        "lng": 11.2534,
        "consiglio": "The leather stalls around the market are aimed at tourists: check quality piece by piece."
      }
    ],
    programmi: [
      {
        "titolo": "1 day",
        "tappe": [
          "Dome at the first 8:30 slot, then the Baptistery and the Museo dell'Opera del Duomo.",
          "Piazza della Signoria and Loggia dei Lanzi; lampredotto lunch at the Mercato Centrale or Sant'Ambrogio.",
          "Uffizi in the afternoon with a booked slot.",
          "Ponte Vecchio and the Oltrarno; San Miniato al Monte at sunset."
        ]
      },
      {
        "titolo": "2 days",
        "tappe": [
          "Day 1: dome and Museo dell'Opera, Signoria and Palazzo Vecchio, Uffizi in the afternoon, Ponte Vecchio at sunset.",
          "Day 2: Accademia for David at opening, Medici Chapels and Mercato Centrale; in the afternoon Santa Croce, then the Oltrarno, Santo Spirito and San Miniato at sunset."
        ]
      },
      {
        "titolo": "3 days",
        "tappe": [
          "Day 1: Duomo complex, Signoria, Uffizi.",
          "Day 2: Accademia, Medici Chapels, Bargello, Santa Croce.",
          "Day 3: Palazzo Pitti and Boboli, Brancacci Chapel, Santo Spirito and the workshops; sunset at San Miniato, or a trip to Fiesole."
        ]
      }
    ],
    zone: [
      {
        "nome": "Oltrarno",
        "perChi": "anyone who wants a lively district five minutes from the centre",
        "testo": "Workshops, trattorias and squares. Quieter than the centre, with slightly lower prices. San Frediano is the district for the evening.",
        "fascia": "€110-200"
      },
      {
        "nome": "Sant'Ambrogio",
        "perChi": "anyone looking for lower prices and a real market",
        "testo": "A residential area east of the Duomo, with the Florentines' market and many trattorias. A bit off the tourist routes.",
        "fascia": "€100-180"
      },
      {
        "nome": "Santa Maria Novella",
        "perChi": "anyone arriving by train and leaving early",
        "testo": "Close to the station: convenient for trains and buses to Tuscany. A busier area and less pleasant in the evening.",
        "fascia": "€90-170"
      },
      {
        "nome": "Historic centre (Duomo and Signoria)",
        "perChi": "anyone who wants everything on foot and does not mind the prices",
        "testo": "Extremely convenient and expensive. In the evening there are few residents and many tourists, and the noise of the pedestrian streets reaches the rooms.",
        "fascia": "€150-300"
      }
    ],
    gite: [
      {
        "nome": "Siena",
        "distanza": "75 km, 1h15 by bus",
        "come": "Direct buses from Florence, which drop you closer to the centre than the train; by train 1h30 plus escalators up to town.",
        "testo": "Piazza del Campo, the cathedral with its inlaid floor and the Palazzo Pubblico with Lorenzetti's Good Government. Florence's Gothic rival."
      },
      {
        "nome": "Pisa and Lucca",
        "distanza": "1 hour by train each",
        "come": "Frequent regional trains from Santa Maria Novella; Pisa and Lucca are 30 minutes apart by train.",
        "testo": "Pisa's Piazza dei Miracoli in the morning, Lucca's tree-lined walls by bike in the afternoon. They work well on the same day."
      },
      {
        "nome": "Chianti",
        "distanza": "30-60 km, 45 minutes by car",
        "come": "By car or on an organised tour; there is a bus to Greve, but it makes visiting several wineries hard.",
        "testo": "Hills of vines and cypresses between Greve, Panzano, Radda and Castellina, with cellar tastings. The driver does not drink: a tour with a driver is better."
      },
      {
        "nome": "Fiesole",
        "distanza": "8 km, 20-30 minutes by bus",
        "come": "City bus 7 from Piazza San Marco on a normal ticket.",
        "testo": "The Etruscan hill town with a Roman theatre and a view over Florence from the convent of San Francesco. A cool half-day in summer."
      }
    ],
    sapori: [
      {
        "nome": "Bistecca alla fiorentina",
        "testo": "A cut at least three fingers thick, cooked rare and served by weight, usually a kilo or more. Ordered in a trattoria, checking the price per hundred grams."
      },
      {
        "nome": "Lampredotto",
        "testo": "A sandwich of tripe from the fourth stomach of the cow, boiled and served with green sauce. Eaten standing at street stalls, like the Florentines."
      },
      {
        "nome": "Ribollita and pappa al pomodoro",
        "testo": "Two stale-bread soups: ribollita with cabbage and beans, pappa with tomato and basil. Humble trattoria cooking."
      },
      {
        "nome": "Crostini di fegatini",
        "testo": "Slices of Tuscan bread with chicken liver pâté, a classic Tuscan starter."
      },
      {
        "nome": "Panzanella",
        "testo": "A summer salad of soaked stale bread, tomato, onion, basil and oil."
      },
      {
        "nome": "Cantucci and vin santo",
        "testo": "Almond biscuits to dip in sweet dessert wine. Served at the end of the meal in almost every trattoria."
      }
    ],
    attenzioni: [
      "The centre's ZTL is monitored by cameras: driving in without a permit brings a fine that reaches your home months later. If you arrive by car, ask your hotel how to register the plate or leave the car in a car park outside.",
      "Book the Uffizi, Accademia and dome online: without a ticket the queues can last hours and in high season you may not get in.",
      "The city bans sitting down to eat on the steps of churches and monuments and in some streets of the centre, with fines. Avoid eating on the ground.",
      "Pickpocketing at Santa Maria Novella station, on crowded buses and in the most visited spots such as the Ponte Vecchio. Keep bags closed and in front.",
      "In restaurants check the price of the steak per hundred grams and the cover charge. Be wary of places with tourist menus around the Duomo and Piazza della Signoria.",
      "A tourist tax is charged per night, to be paid at the accommodation. In case of transport strikes, leave a time margin."
    ],
    faq: [
      {
        "domanda": "How many days do you need in Florence?",
        "risposta": "Two full days for the Duomo, Uffizi, Accademia and Oltrarno; three to add Pitti, the Bargello and Santa Croce without rushing. With four you can do a trip to Siena or Chianti."
      },
      {
        "domanda": "Do you need to book Brunelleschi's dome?",
        "risposta": "Yes: the climb has limited time slots and is booked with the Brunelleschi Pass on the Opera del Duomo site. In high season slots sell out weeks ahead."
      },
      {
        "domanda": "Should you book the Uffizi and the Accademia?",
        "risposta": "Always advisable, especially April to October, when queues without a booking can last hours. Both are closed on Mondays."
      },
      {
        "domanda": "Can you drive into central Florence?",
        "risposta": "No: the centre is a camera-controlled ZTL and fines arrive at home months later. Leave the car in a car park outside the zone and walk."
      },
      {
        "domanda": "How do you get to Florence from Pisa airport?",
        "risposta": "Pisa Mover to Pisa Centrale in 5 minutes, then a regional train to Santa Maria Novella in about an hour, about €9 for the train. Direct buses take about 1h10."
      },
      {
        "domanda": "Where to stay in Florence?",
        "risposta": "The Oltrarno, for example San Frediano, just across the river and a ten-minute walk from the centre, or Sant'Ambrogio for a lived-in neighbourhood, Santa Maria Novella for train convenience. In the centre a double starts at about €150 and often tops €250 in high season."
      }
    ],
    esperienzeSlugs: ['cupola-brunelleschi'],
    tripSlugs: ['firenze-3-giorni', 'grandi-citta-italia'],
    imageAlt: "The Ponte Vecchio and the other bridges over the Arno seen from Piazzale Michelangelo at sunset, Florence",
    immagine: '/images/italia/firenze.jpg',
  },
  {
    slug: 'venezia',
    paeseSlug: 'italia',
    ordine: 5,
    nome: "Venice",
    tipologia: ['città d\'arte', 'isole', 'architettura'],
    giorniConsigliati: "3 days, one of them for the lagoon",
    visitataPersonalmente: true,
    introduzione:
      "A city built on wooden piles driven into the mud of a lagoon, which for a thousand years was a maritime power and today has fewer than fifty thousand residents in the historic center, less than a third of the 1950s. It's the only place in Italy with an entrance fee for the city.",
    percheAndarci:
      "It looks like nothing else: it's a city without cars, where everything, from garbage to furniture to the sick, moves by boat. And the lagoon, which almost nobody visits, is the reason Venice exists.",
    cosaVedere: [
      "St. Mark's Basilica, with its gold mosaics, and the Doge's Palace with the Piombi prison and the Bridge of Sighs",
      "The Gallerie dell'Accademia and the Peggy Guggenheim Collection",
      "The Rialto Bridge and the fish market early in the morning, still used by people doing their shopping",
      "Cannaregio and the Ghetto, the first Jewish ghetto in Europe, where Venice is still lived in",
      "The lagoon islands: Murano for glass, Burano for colorful houses, Torcello for the basilica with Byzantine mosaics",
      "The Scuola Grande di San Rocco, with Tintoretto's cycle: it's the Sistine Chapel of Venice, and there are ten people",
      "San Giorgio Maggiore, with the bell tower that has the best view of St. Mark's and no line",
    ],
    cosaFare: [
      "Venice at dawn, before the trains and ships arrive (see the dedicated experience page)",
      "Taking the line 1 vaporetto along the Grand Canal, which costs a fraction of a gondola and lasts much longer",
      "Getting lost in Cannaregio and Castello, the sestieri where people still live",
      "A trip in the lagoon toward Torcello and the smaller islands: the Venice from before Venice",
    ],
    doveDormire:
      "Cannaregio and Castello to stay in a still-lived-in area and spend less; Dorsoduro for its proximity to the museums and a livelier evening. **Sleeping in the center exempts you from the access fee** and lets you have the city at dawn and after six in the evening, the only two windows in which it's what you expect. Mestre costs less, but takes away exactly that.",
    doveMangiare:
      "Venetian cuisine is lagoon and humble fish: sarde in saor, baccalà mantecato, moeche (soft-shell crabs, seasonal and very expensive), risotto di gò, fegato alla veneziana. The right way to eat is the **bacari crawl**: small taverns where you eat cicheti standing at the counter (half an egg with anchovy, meatballs, baccalà on a crostino) with a shadow of wine, moving from one to the next. It costs little and you eat very well, as long as you leave the main routes.",
    comeArrivare:
      'Train to Venezia Santa Lucia, which is **inside** the city: it\'s the most sensible way to get there. Marco Polo Airport, connected by Alilaguna vaporetto or bus to Piazzale Roma. By car you only get as far as Piazzale Roma or Tronchetto, with extremely expensive parking. From Marco Polo the ATVO bus or Aerobus 5 reaches Piazzale Roma in 20-25 minutes for about €10; the Alilaguna boat goes to San Marco in about 75 minutes for about €15-18; a private water taxi starts at about €120-150 per boat.',
    comeSpostarsi:
      "On foot and by vaporetto. **Single vaporetto tickets are expensive and timed passes pay for themselves right away** if you make more than one ride a day. The gondola ferries (traghetti) that cross the Grand Canal at points without a bridge cost a few cents and almost no visitor knows they exist.",
    periodoMigliore:
      "From November to February, Carnival excluded, Venice becomes a city again. Days are short and damp, there's a chance of acqua alta (which the MOSE now limits but doesn't eliminate), but in exchange you have the campielli all to yourself. April-June and September-October are the most beautiful and the most saturated months.",
    costi:
      '**The access fee** applies to those who enter for the day without staying overnight, on a set number of high-season days: in 2026 it was charged on 60 days between April and July, €5 if booked at least four days ahead and €10 below that threshold. Those who stay overnight in the city are exempt but still have to register. The calendar changes every year: it\'s worth checking before you go. The timed vaporetto pass is almost always worthwhile; the gondola has rates set by the city and is expensive anyway. Rough daily budget per person, sharing a double: low €80-100 (staying in Mestre), mid €150-200, high over €300.',
    erroriDaEvitare: [
      "Coming for the day in high season without checking the access fee and without booking it in advance, paying double",
      "Doing Venice between ten and five and judging it: in those hours, on the main routes, it's a dense crowd. At seven in the morning the same calle is empty",
      "Eating at restaurants with tourist menus around St. Mark's and Rialto: it's the place in Italy where value for money is worst",
      "Taking the gondola thinking it's transport: it's a fixed-rate, expensive experience. Vaporetto 1 on the Grand Canal costs a fraction and lasts longer",
      "Skipping the lagoon: Torcello, with its seventh-century basilica and the Last Judgment mosaics, is where Venice began and there are twenty people",
      "Assuming you'll easily find an ATM or a public restroom: both are few, and the restrooms cost money",
    ],
    miaEsperienza:
      "Venice is the most misunderstood city in Italy, and the reason is the time of day. Between ten in the morning and five in the afternoon, on the routes from the station to Rialto and from Rialto to St. Mark's, you walk in a dense flow and understand why the Venetians left: there are fewer than fifty thousand, a third of the 1950s, and the number keeps falling. But that's just a time slot. At seven in the morning the same calli are empty, you hear the water slapping against the walls, delivery boats go by, and the bacari open for people on their way to work. After seven in the evening the same thing happens in reverse. It's the only serious reason to sleep in the center instead of in Mestre, more than convenience: having those two windows. Almost nobody goes to the lagoon, though: Torcello has a seventh-century basilica with a Last Judgment in mosaic that covers an entire wall, you get there in forty minutes by vaporetto, and there are twenty people. That's where Venice began, before Venice existed.",
    luoghi: [
      {
        "nome": "St Mark's Basilica",
        "testo": "The doges' Byzantine basilica, with thousands of square metres of gold mosaics covering vaults and domes. The undulating floor, the Pala d'Oro and the bronze horses in the museum are the things to look for.",
        "come": "In Piazza San Marco, reached by vaporetto (San Marco-San Zaccaria stop) or on foot from Rialto. Entry requires clothes covering shoulders and knees. Backpacks and large bags are not allowed in: there are left-luggage points nearby.",
        "quando": "Every day; the early hours of the morning are the least crowded. During religious services access is limited.",
        "tempo": "1 hour",
        "costo": "about €10 with timed online booking (2026)",
        "lat": 45.4345,
        "lng": 12.3397,
        "url": "https://www.basilicasanmarco.it/",
        "consiglio": "Book entry online to avoid the queue in the square. The Pala d'Oro and the Museum with the Loggia of the Horses have their own tickets: the loggia is worth the climb, to see the mosaics up close and the square from above."
      },
      {
        "nome": "Doge's Palace",
        "testo": "The seat of government of the Republic and the doge's residence, in Venetian Gothic. Inside are the Hall of the Great Council with Tintoretto's Paradise, the Giants' Staircase, the prisons and the Bridge of Sighs. The Secret Itineraries lead into the officials' rooms.",
        "come": "Next to the Basilica, on the St Mark's basin. The standard ticket also includes the museums of Piazza San Marco.",
        "quando": "Open every day: 9am-7pm from April to October, 9am-6pm from November to March, last entry one hour before closing. Early morning or late afternoon to avoid the groups.",
        "tempo": "2-3 hours",
        "costo": "€35 full price, including the Museums of St Mark's Square; €30 if bought online more than 30 days ahead (2026)",
        "lat": 45.4337,
        "lng": 12.3404,
        "url": "https://palazzoducale.visitmuve.it/",
        "consiglio": "Buying online more than a month ahead saves €5 and lets you skip the queue. If you have time, the Secret Itineraries, a guided tour, show rooms the normal route does not reach."
      },
      {
        "nome": "Scuola Grande di San Rocco",
        "testo": "Tintoretto's cycle of paintings, made over more than twenty years, covers walls and ceilings on three floors. It is the Sistine Chapel of Venice, but with far fewer people. In the upper hall mirrors let you look at the ceiling without craning your neck.",
        "come": "On foot from the railway station or Piazzale Roma, near the Frari church (campo San Rocco). By vaporetto, San Tomà stop.",
        "quando": "Open every day; check hours and closures on the website. The middle hours are quiet.",
        "tempo": "1 hour",
        "lat": 45.4365,
        "lng": 12.3264,
        "url": "https://www.scuolagrandesanrocco.it/",
        "consiglio": "Borrow one of the mirrors at the entrance to look at the ceiling paintings. In the Frari, a short walk away, are the altarpieces by Titian and Bellini."
      },
      {
        "nome": "Rialto and the fish market",
        "testo": "The oldest bridge over the Grand Canal, in stone since 1591, with the historic commercial district around it. At the Pescheria, on the San Polo side, lagoon and sea fish are sold to residents in the morning; nearby are fruit and vegetables.",
        "come": "On foot from the station or San Marco, or by vaporetto to Rialto. The market is a few minutes from the bridge.",
        "quando": "Early morning. Check the Pescheria's opening days. The bridge fills up by late morning.",
        "tempo": "1 hour",
        "costo": "free",
        "orari": "Fish market Tuesday to Saturday mornings; closed Sunday and Monday.",
        "lat": 45.4392,
        "lng": 12.3343,
        "consiglio": "After the market, go and eat cicheti at the nearby bacari. See the bridge at dawn, when it is empty."
      },
      {
        "nome": "Cannaregio and the Ghetto",
        "testo": "The most lived-in sestiere, with wide canals and osterias where Venetians eat. The Ghetto, established in 1516, is one of the first Jewish ghettos in Europe: the buildings are tall because the area could not be enlarged. You can visit the synagogues and the Jewish museum.",
        "come": "On foot from the railway station. The Jewish museum runs guided tours of the synagogues.",
        "quando": "Open all year; Jewish museum hours and closures on its website.",
        "tempo": "half a day",
        "costo": "free to walk; synagogues only with the Jewish Museum's guided tour",
        "lat": 45.4447,
        "lng": 12.326,
        "consiglio": "Get lost in the calli away from the station-Rialto axis: in Cannaregio it is easy to find Venice as the residents live it."
      },
      {
        "nome": "San Giorgio Maggiore",
        "testo": "The island in front of San Marco with Palladio's church and a bell tower from which you see the city and the lagoon. It is one of the best viewpoints, usually with little queue.",
        "come": "From the San Zaccaria stop take the line 2 vaporetto to San Giorgio, a few minutes. The bell tower has a lift.",
        "quando": "Every day; late afternoon gives the best light on San Marco. Check the lift hours.",
        "tempo": "1 hour",
        "costo": "church free; bell tower ticketed",
        "lat": 45.4294,
        "lng": 12.3433,
        "consiglio": "From the bell tower you see San Marco and the whole lagoon with a fraction of the crowd on the campanile in the square."
      },
      {
        "nome": "Torcello",
        "testo": "The island where Venice began. The basilica of Santa Maria Assunta, from the 7th century, has a mosaic of the Last Judgement covering an entire wall. Only a few dozen people live here now.",
        "come": "From Fondamente Nove by vaporetto line 12 to Burano, and from there line 9 to Torcello.",
        "quando": "Every day; the morning is quiet. Check the basilica's opening hours.",
        "tempo": "half a day, combined with Burano",
        "lat": 45.4977,
        "lng": 12.418,
        "consiglio": "I went in the middle of the day and there were twenty people: this is where Venice began, before Venice existed."
      },
      {
        "nome": "Murano and Burano",
        "testo": "Murano is the glass island, with the Glass Museum and the furnaces. Burano has houses painted in bright colours and a lace tradition. Both are heavily photographed and visited by groups.",
        "come": "By vaporetto from Fondamente Nove: line 12 stops at Murano and continues to Burano. At the Glass Museum you see the historic pieces.",
        "quando": "All year; early morning is less crowded. In winter the islands are quiet.",
        "tempo": "half a day each",
        "costo": "vaporetto on ACTV passes; Murano glassworks often free to enter",
        "lat": 45.4853,
        "lng": 12.4168,
        "consiglio": "Avoid furnaces that bring tourists in with free demonstrations and then push them to buy: buy glass carrying the Vetro Artistico Murano mark."
      },
      {
        "nome": "Grand Canal by vaporetto (line 1)",
        "testo": "Line 1 runs the full length of the Grand Canal, stopping at almost every pier, past Ca' d'Oro, Rialto, Ca' Rezzonico and the Salute. It is the cheapest and finest sightseeing ride in the city.",
        "come": "Board at Ferrovia or Piazzale Roma and get off at San Marco: about 40 minutes. Try for the outside seats at the bow or stern.",
        "quando": "Early morning or in the evening, when the palaces are lit and it is less crowded.",
        "tempo": "40 minutes",
        "costo": "single ride about €9.50, 24-hour pass about €25 (2026)",
        "lat": 45.441,
        "lng": 12.3215,
        "url": "https://actv.avmspa.it/"
      },
      {
        "nome": "Gallerie dell'Accademia",
        "testo": "The gallery of Venetian painting, from Bellini and Carpaccio to Giorgione, Titian, Tintoretto and Veronese. It holds Giorgione's Tempest and Veronese's Feast in the House of Levi.",
        "come": "Accademia vaporetto stop, at the foot of the wooden bridge, in Dorsoduro.",
        "quando": "Closed on Mondays from 2026: best in the morning, Tuesday to Sunday.",
        "tempo": "2 hours",
        "costo": "about €15 (2026)",
        "orari": "Tuesday-Sunday 9-19, ticket office until 18. Closed Mondays.",
        "lat": 45.4312,
        "lng": 12.3282,
        "url": "https://www.gallerieaccademia.it/"
      },
      {
        "nome": "Peggy Guggenheim Collection",
        "testo": "Peggy Guggenheim's house-museum in an unfinished palazzo on the Grand Canal, with Pollock, Magritte, Ernst, Picasso and Calder. The sculpture garden and the terrace on the water are worth the visit on their own.",
        "come": "Five minutes' walk from the Accademia, in Dorsoduro; online ticket recommended.",
        "quando": "Late morning, after the Gallerie dell'Accademia.",
        "tempo": "1.5 hours",
        "costo": "about €17 (2026)",
        "orari": "10 to 18. Closed Tuesdays.",
        "lat": 45.4309,
        "lng": 12.3315,
        "url": "https://www.guggenheim-venice.it/"
      },
      {
        "nome": "Frari Basilica",
        "testo": "The great Gothic Franciscan church in San Polo, with Titian's Assumption on the high altar and his Pesaro Altarpiece. Titian and Canova are buried here.",
        "come": "On foot from San Rocco next door, or fifteen minutes from Rialto. Entry ticket, or the Chorus Pass.",
        "quando": "Pair it with San Rocco on the same morning.",
        "tempo": "45 minutes",
        "costo": "about €8 (2026)",
        "lat": 45.4371,
        "lng": 12.3267,
        "url": "https://www.basilicadeifrari.it/"
      },
      {
        "nome": "St Mark's Campanile",
        "testo": "The 98-metre bell tower, rebuilt identically after it collapsed in 1902. A lift takes you up, and from the belfry you see the lagoon, the islands and, on clear days, the Dolomites.",
        "come": "In St Mark's Square; timed online ticket to skip the queue.",
        "quando": "On a clear winter day, or in the last hour for sunset.",
        "tempo": "30-45 minutes",
        "lat": 45.434,
        "lng": 12.339,
        "consiglio": "If the queue is long, the view from San Giorgio Maggiore is similar and less crowded."
      },
      {
        "nome": "Santa Maria della Salute",
        "testo": "Longhena's Baroque basilica, vowed after the plague of 1630, closes the Grand Canal opposite St Mark's. The sacristy holds paintings by Titian and Tintoretto's Wedding at Cana.",
        "come": "Salute vaporetto stop, or on foot from the Accademia; from St Mark's you can cross by gondola traghetto when it runs.",
        "quando": "On 21 November, the Festa della Salute, when a pontoon bridge crosses the canal.",
        "tempo": "30-45 minutes",
        "costo": "basilica free; sacristy with a small fee",
        "lat": 45.4308,
        "lng": 12.3346
      }
    ],
    programmi: [
      {
        "titolo": "1 day",
        "tappe": [
          "Arrive at Santa Lucia and take vaporetto line 1 down the Grand Canal to San Marco.",
          "St Mark's Basilica with a booking, then the Doge's Palace.",
          "Cicchetti lunch around Rialto and the market.",
          "Afternoon in San Polo and the Frari, with the Scuola Grande di San Rocco.",
          "Evening in Cannaregio, on the Fondamenta della Misericordia."
        ]
      },
      {
        "titolo": "2 days",
        "tappe": [
          "Day 1: Grand Canal by vaporetto, St Mark's, Doge's Palace, Campanile; evening in Cannaregio.",
          "Day 2: Rialto in the morning, Frari and San Rocco, Dorsoduro with the Accademia or Guggenheim, the Salute at sunset and San Giorgio Maggiore by vaporetto."
        ]
      },
      {
        "titolo": "3 days",
        "tappe": [
          "Day 1: Grand Canal, St Mark's, Doge's Palace.",
          "Day 2: Rialto, Frari, San Rocco, Gallerie dell'Accademia, Salute.",
          "Day 3: the lagoon: Murano in the morning, Burano for lunch, Torcello in the afternoon; back for dinner in Castello."
        ]
      }
    ],
    zone: [
      {
        "nome": "Cannaregio",
        "perChi": "anyone who wants a lived-in area and to spend less",
        "testo": "Close to the station, with wide canals and osterie used by Venetians. Quieter and cheaper than the centre, a walk from San Marco.",
        "fascia": "€120-220"
      },
      {
        "nome": "Castello",
        "perChi": "anyone looking for calm away from San Marco",
        "testo": "A large residential sestiere, with very quiet areas toward the Arsenale and the Giardini. Little to do in the evening, but close to San Marco.",
        "fascia": "€130-240"
      },
      {
        "nome": "Dorsoduro",
        "perChi": "anyone who wants museums and evening life",
        "testo": "Close to the Gallerie dell'Accademia and the Guggenheim Collection, with bars around Campo Santa Margherita. Livelier in the evening, a bit more expensive.",
        "fascia": "€150-280"
      },
      {
        "nome": "Mestre",
        "perChi": "anyone who wants to spend as little as possible",
        "testo": "On the mainland, a few minutes by train from Venezia Santa Lucia. It costs less, but you miss dawn and evening in the city, which are the best times. Those staying in the historic centre are exempt from the access fee.",
        "fascia": "€70-130"
      }
    ],
    gite: [
      {
        "nome": "Padua",
        "distanza": "30 minutes by train",
        "come": "Frequent regional and high-speed trains from Santa Lucia; the Scrovegni Chapel must be booked.",
        "testo": "The Scrovegni Chapel frescoed by Giotto, the Basilica of St Anthony and the market squares beneath the Palazzo della Ragione. A lively, cheaper university city."
      },
      {
        "nome": "Verona",
        "distanza": "1h10 by high-speed train",
        "come": "Frecciarossa or Italo from Santa Lucia to Verona Porta Nuova, then a 20-minute walk to the Arena.",
        "testo": "The Roman Arena, Piazza delle Erbe, the bridges over the Adige and the view from Castel San Pietro. In summer you can stay for an evening opera in the Arena."
      },
      {
        "nome": "Chioggia",
        "distanza": "1h30 by vaporetto and bus",
        "come": "Line 11 from the Lido to Pellestrina and a ferry to Chioggia, all on ACTV tickets.",
        "testo": "A small fishermen's Venice, with canals, a fish market and almost no tourists. The journey across the Lido and Pellestrina is part of the trip."
      }
    ],
    sapori: [
      {
        "nome": "Cicheti and bacari",
        "testo": "Small bites (meatballs, salt cod on a crostino, half an egg with anchovy) to eat standing at the counter with a small glass of wine. You go from bacaro to bacaro."
      },
      {
        "nome": "Sarde in saor",
        "testo": "Fried sardines marinated with onion, vinegar, raisins and pine nuts. A historic sailors' dish, eaten cold."
      },
      {
        "nome": "Baccalà mantecato",
        "testo": "Stockfish whipped to a white cream, served on polenta crostini. The most Venetian cicheto."
      },
      {
        "nome": "Fegato alla veneziana",
        "testo": "Calf's liver with stewed onions, usually with white polenta."
      },
      {
        "nome": "Risotto di gò and risi e bisi",
        "testo": "Risotto with goby, a lagoon fish; risi e bisi is a thick soup of rice and peas, a spring dish."
      },
      {
        "nome": "Spritz",
        "testo": "An aperitif with prosecco, Aperol or Select and soda, born in the Veneto. Drunk in the bacari before dinner."
      }
    ],
    attenzioni: [
      "Access fee for day visitors who do not stay overnight: the 2026 trial ended on 27 July. For 2027 the city has already set 72 days between 26 March and 15 August, with the fee due from 8:30 to 16:30; amounts and exemptions are published on cda.ve.it. Check the calendar before leaving.",
      "Since 2024 tour groups are limited to 25 people and loudspeakers are banned.",
      "Pickpocketing on crowded vaporetti, at Rialto and at San Marco. Keep bags closed and in front.",
      "The single vaporetto ticket is expensive and time passes pay off if you make several trips a day. Always validate the ticket before boarding.",
      "Restaurants around San Marco and Rialto with tourist menus and high cover charges: check the bill. The gondola has fares set by the city; agree the price before boarding.",
      "High water in autumn and winter: the MOSE protects the lagoon, but the walkways are still set up when the tide goes above a certain threshold. Bring light rubber boots. Bans: swimming in the canals, sitting on bridges and eating on the steps of monuments."
    ],
    faq: [
      {
        "domanda": "How many days do you need in Venice?",
        "risposta": "Two days for St Mark's, Rialto, the Frari and Dorsoduro; three to add Murano, Burano and Torcello. Staying in town lets you see it in the evening, after the day-trippers leave."
      },
      {
        "domanda": "Do you have to pay to enter Venice?",
        "risposta": "Only day visitors who do not stay overnight, on a calendar of high-season days: in 2026, €5 booked in advance and €10 close to the date. Overnight guests are exempt but must register."
      },
      {
        "domanda": "Is the vaporetto pass worth it?",
        "risposta": "Almost always: a single ride costs about €9.50, the 24-hour pass about €25. With three rides a day it already pays off, and the islands make it essential."
      },
      {
        "domanda": "How much is a gondola ride?",
        "risposta": "Rates are set by the city: about €90 for 30 minutes by day, more after 19:00, for the whole gondola up to five people. To cross the Grand Canal, the gondola traghetto costs about €2."
      },
      {
        "domanda": "Is it better to stay in Venice or Mestre?",
        "risposta": "Mestre costs about half and is ten minutes by train, but you miss the city in the evening and early morning. For one or two nights it makes sense to pay more to stay in Cannaregio, Castello or on the Giudecca, the island across from the Zattere."
      },
      {
        "domanda": "What happens with acqua alta?",
        "risposta": "From October to January it can flood St Mark's Square and low areas for a few hours at high tide. MOSE protects against the strongest tides; for the rest, rubber boots and the city's tide app are enough."
      }
    ],
    esperienzeSlugs: ['venezia-alba'],
    tripSlugs: ['venezia-3-giorni', 'grandi-citta-italia'],
    imageAlt: "The Grand Canal in Venice at sunset with palaces facing the water and a motorboat going up the canal",
    immagine: '/images/italia/venezia.jpg',
  },
  {
    slug: 'napoli',
    paeseSlug: 'italia',
    ordine: 6,
    nome: "Naples and the Gulf",
    tipologia: ['città d\'arte', 'archeologia', 'gastronomia'],
    giorniConsigliati: "4-5 days with Pompeii and the coast",
    visitataPersonalmente: true,
    introduzione:
      "It's the most densely inhabited historic center in Europe, founded by the Greeks, with forty meters of underground city beneath it and in front of it an active volcano that in 79 AD sealed two entire cities under ash, preserving them better than any restoration.",
    percheAndarci:
      "It's the Italian city with the most energy and the most contradictions, and within thirty kilometers there are Pompeii, Herculaneum, Vesuvius, the Phlegraean Fields, Capri and the Amalfi Coast. There's no such concentration anywhere else.",
    cosaVedere: [
      "The UNESCO historic center, with Spaccanapoli and San Gregorio Armeno",
      "The National Archaeological Museum, which holds the finds from Pompeii and Herculaneum and should be seen **before** the sites, not after",
      "The Sansevero Chapel with the Veiled Christ",
      "Underground Naples and the catacombs of San Gennaro and San Gaudioso",
      "Pompeii and Herculaneum: **named tickets and a cap of 20,000 visitors a day at Pompeii, with time slots in summer**",
      "Vesuvius, with the climb to the crater, and the Phlegraean Fields with the Solfatara",
      "The Amalfi Coast, Capri, Ischia and Procida",
    ],
    cosaFare: [
      "Pompeii and Herculaneum on the same trip, knowing they complement each other (see the dedicated experience page)",
      "Underground Naples, going down into the Greek quarries and the air-raid shelters (see the dedicated experience page)",
      "Eating a Neapolitan pizza where it was born, different from any other pizza (see the dedicated experience page)",
      "The Path of the Gods on the Coast, from Bomerano to Nocelle: the coast seen from above instead of from the road",
    ],
    doveDormire:
      "The historic center to stay inside the city, Chiaia for a quieter, residential area, the Vomero for the view and the prices. For the Coast, sleeping in Naples and doing day trips costs far less than staying in Amalfi or Positano in season.",
    doveMangiare:
      "Pizza, with the difference that here it's a popular food and costs little: dough high on the rim, baked ninety seconds at four hundred degrees, soft in the center to the point that you eat it folded. Then ragù napoletano that cooks for hours, la genovese (which has nothing Genoese about it), babà, the hot sfogliatella riccia in the morning, and coffee, which in Naples is a serious thing: short, strong, drunk standing up. And pizza a portafoglio from the street, which costs two euros.",
    comeArrivare:
      'High-speed rail from Rome in a little over an hour and from Milan in four and a half, with Napoli Centrale station in the city. Capodichino airport, very close to the center. For the Coast and Pompeii you use the Circumvesuviana, which is slow and crowded but direct. From Capodichino the Alibus reaches the Central Station in 15-20 minutes and Molo Beverello in about 35, for about €5; official white taxis have a set fare of about €21 to the historic centre, to be requested before you get in.',
    comeSpostarsi:
      "Metro line 1, with the \"art stations\" that are works in themselves, and funiculars to the Vomero. The center is done on foot. **For the coast, the ferry beats the car and the bus in every season**, and in summer the Amalfi state road is one continuous traffic jam.",
    periodoMigliore:
      "April-June and September-October. In August the coast is saturated and the state road is blocked; in winter Naples is excellent and the coast empties (with many places closed). The Christmas period on San Gregorio Armeno, the street of nativity scenes, is a phenomenon of its own: beautiful and impassable.",
    costi:
      'The Archaeological Museum and the Vesuvian sites have modest tickets compared with northern Italy. The combined ticket for Pompeii, Herculaneum, Oplontis and Stabiae lasts three days and is always worth it if you visit at least two. Rough daily budget per person, sharing a double: low €60-80, mid €110-150, high over €220.',
    erroriDaEvitare: [
      "Going to Pompeii without a booked ticket: since 2024 tickets are **named** and there is a **cap of 20,000 visitors a day**, with time slots in summer (15,000 in the morning, 5,000 from early afternoon). Once the quota is used up you can't enter, neither online nor at the ticket office",
      "Visiting Pompeii without having seen the Naples Archaeological Museum first: the best mosaics, frescoes and bronzes are there, and without that stop the site looks like a field of walls",
      "Doing Pompeii at noon in summer: there's no shade, it's vast, and every year someone gets sick",
      "Choosing Pompeii over Herculaneum: Herculaneum is much smaller but better preserved, with the upper floors, the carbonized wood, the furniture",
      "Driving on the Amalfi state road in August",
      "Expecting traffic and scooters in Naples to follow the rules you're used to: you cross decisively and predictably, without waiting for a gap that never comes",
    ],
    miaEsperienza:
      "Naples is the Italian city that divides people the most, because it asks you to adapt rather than welcome you. The historic center is the most densely inhabited area in Europe and you feel it: the alleys are narrow, scooters go where they shouldn't, laundry hangs over your head and there's constant noise. Those who get irritated go home saying it's chaotic; those who get into the rhythm discover the city with the most energy in the country. What changes the visit most, though, is a mundane piece of advice about order: the National Archaeological Museum should be seen **before** Pompeii and not after. All the best mosaics, frescoes and bronzes were brought there in the nineteenth century, and anyone who arrives at Pompeii without having seen them walks for three hours among walls without understanding what was inside. And then Herculaneum, which almost everyone skips to do the more famous one: it's a tenth of Pompeii but it was buried by mud and not by ash, so the upper floors, the carbonized wooden beams and even the furniture were preserved. You walk inside two-story houses with the stairs still in place.",
    luoghi: [
      {
        "nome": "Historic center, Spaccanapoli and San Gregorio Armeno",
        "testo": "The Greek-Roman street grid is still the street plan: Spaccanapoli cuts the center in a straight line, lined with churches, palaces and workshops. San Gregorio Armeno is the nativity-scene street, with craftsmen at work all year.",
        "come": "On foot, starting from Piazza del Gesù Nuovo or the Dante stop on metro line 1. The route is pedestrian or nearly so, with scooters passing everywhere.",
        "quando": "Early morning for the lanes without the crowd. In December San Gregorio Armeno is beautiful and impassable.",
        "tempo": "Half a day",
        "costo": "free to walk; churches mostly free",
        "lat": 40.8507,
        "lng": 14.2576,
        "consiglio": "Step into the open churches (Gesù Nuovo, Santa Chiara, San Domenico Maggiore): they are free or cheap and a break from the noise."
      },
      {
        "nome": "National Archaeological Museum (MANN)",
        "testo": "It holds the mosaics, frescoes, bronzes and statues brought here from Pompeii and Herculaneum, plus the Farnese collection. See it before the Vesuvian sites: at Pompeii you then understand what was inside the walls.",
        "come": "Metro line 1 or 2 to Museo/Piazza Cavour, a few minutes on foot. Visit on your own with the wall panels; the audio guide is optional.",
        "quando": "Closed on Tuesdays. Open 9am-7:30pm, last entry at 6:30pm (2026). Morning, when the mosaic rooms are quieter.",
        "tempo": "2-3 hours",
        "orari": "9-19:30, last entry 18:30. Closed Tuesdays.",
        "lat": 40.8536,
        "lng": 14.2505,
        "url": "https://mann-napoli.it/",
        "consiglio": "Go straight up to the Pompeii mosaics and the Secret Cabinet, then down to the Farnese collection if you have time left."
      },
      {
        "nome": "Sansevero Chapel",
        "testo": "An 18th-century noble chapel with Giuseppe Sanmartino's Veiled Christ, a marble that looks like a wet cloth over the body. The crypt holds the anatomical machines.",
        "come": "On foot, on via Francesco De Sanctis in the historic center. Visit on your own, with a timed ticket.",
        "quando": "Book ahead: slots sell out, especially on weekends and in high season. No photos inside.",
        "tempo": "45 minutes",
        "costo": "about €12 with timed online booking (2026)",
        "orari": "Usually closed Tuesdays.",
        "lat": 40.8494,
        "lng": 14.2547,
        "url": "https://www.museosansevero.it/",
        "consiglio": "Buy the ticket on the official site days before: there is often a queue at the door already."
      },
      {
        "nome": "Underground Naples and the catacombs",
        "testo": "Beneath the city lie Greek quarries, Roman aqueducts and wartime air-raid shelters. The Catacombs of San Gennaro, in the Sanità district, are among the largest in southern Italy, with early Christian frescoes.",
        "come": "Napoli Sotterranea is entered from Piazza San Gaetano, with guided tours at set times. The catacombs of San Gennaro are in the Sanità district, walkable from the MANN.",
        "quando": "All year, rain included. It is cool underground: bring a sweater.",
        "tempo": "1.5 hours per visit",
        "lat": 40.851,
        "lng": 14.257,
        "consiglio": "Do only one of the two if time is short: Napoli Sotterranea for the war and the quarries, the catacombs for the art."
      },
      {
        "nome": "Pompeii",
        "testo": "A large Roman city sealed by the eruption of 79 AD: streets with cart ruts, shops, baths, houses with frescoes, the forum and the amphitheater. The excavated area is large, so you have to choose what to see.",
        "come": "Circumvesuviana Napoli-Sorrento line to Pompei Scavi-Villa dei Misteri, from Napoli Garibaldi. You can also take a regional train to Pompei. Audioguide or guide recommended.",
        "quando": "At opening time or in the late afternoon in summer; not at midday, with no shade. Open 9am-7pm from 16 March to 14 October (last entry 5:30pm) and 9am-5pm the rest of the year (last entry 3:30pm). Closed on 25 December and 1 January, unless there are special openings. Named tickets, a cap of 20,000 visitors a day and time slots in high season.",
        "tempo": "3-4 hours",
        "costo": "Pompei Express €20; Pompei+, with the suburban villas and Boscoreale, €25 (from 12 January 2026). Online sales only through Vivaticket, or at the ticket office",
        "lat": 40.749,
        "lng": 14.4848,
        "url": "https://pompeiisites.org/",
        "consiglio": "Seen after the MANN, you recognize the works. Bring water and a hat: there are few places to refresh."
      },
      {
        "nome": "Herculaneum",
        "testo": "A smaller city than Pompeii, buried by mud rather than ash: upper floors, charred wooden beams, doors and beds survived. You see how people lived at home.",
        "come": "Circumvesuviana Napoli-Sorrento line to Ercolano Scavi, from Napoli Garibaldi, then a short walk downhill.",
        "quando": "Morning, in summer. The site closes on the main holidays: check the calendar on the official site.",
        "tempo": "2 hours",
        "lat": 40.8059,
        "lng": 14.348,
        "url": "https://ercolano.beniculturali.it/",
        "consiglio": "If you only have time for one site, many choose Herculaneum: fewer people, more preserved detail."
      },
      {
        "nome": "Vesuvius",
        "testo": "The volcano that buried Pompeii is active. You drive or take a shuttle up to the high car parks and then walk the Gran Cono trail to the crater rim, with views over the bay.",
        "come": "Shuttles run from Ercolano to the high car parks. Tickets for the Gran Cono are sold online only, through the channel listed by the Vesuvius National Park. From the car park you walk up a dirt trail, in closed shoes.",
        "quando": "Morning, with clear skies. During weather alerts or events access is suspended: check the notices on the Park's website.",
        "tempo": "3-4 hours for the trip, climb and return",
        "costo": "about €12, online only (2026)",
        "lat": 40.8213,
        "lng": 14.4261,
        "url": "https://www.parconazionaledelvesuvio.it/",
        "consiglio": "Check the weather the day before: with low clouds you climb and see nothing."
      },
      {
        "nome": "Phlegraean Fields and Pozzuoli",
        "testo": "A volcanic area west of Naples, still subject to bradyseism: the Flavian Amphitheater of Pozzuoli, the Rione Terra, the Baia archaeological park with its Roman baths.",
        "come": "Cumana railway or metro line 2 to Pozzuoli, then local buses or taxis to the sites. You can also drive.",
        "quando": "Check Civil Protection notices first and whether each site is open: it changes with works.",
        "tempo": "Half a day",
        "lat": 40.8231,
        "lng": 14.1214,
        "consiglio": "Combine it with a seafood lunch in Pozzuoli: it costs less than in Posillipo."
      },
      {
        "nome": "Certosa di San Martino and Castel Sant'Elmo",
        "testo": "At the top of the Vomero, the Baroque charterhouse with its cloister, nativity scenes and a belvedere over the bay, and next to it the star-shaped Sant'Elmo fortress. From here the shape of the city makes sense, from Vesuvius to Posillipo.",
        "come": "Centrale or Montesanto funicular up to the Vomero, then a 10-minute walk. Separate tickets for charterhouse and castle.",
        "quando": "Afternoon with clear skies, for the bay against the light.",
        "tempo": "2-3 hours",
        "costo": "about €6 for the charterhouse and about €5 for the castle (2026)",
        "orari": "Charterhouse closed Tuesdays; Castel Sant'Elmo open daily.",
        "lat": 40.8434,
        "lng": 14.239
      },
      {
        "nome": "Capodimonte Museum and Royal Park",
        "testo": "The Bourbon palace on the hill holds one of Italy's richest picture galleries: Caravaggio's Flagellation, Titian, Masaccio, Artemisia Gentileschi. Around it lies a park of over a hundred hectares.",
        "come": "Bus from the Archaeological Museum or Piazza Dante, about 20 minutes; a taxi is easier.",
        "quando": "A weekday morning: the rooms are often almost empty.",
        "tempo": "3 hours with the park",
        "costo": "museum about €15 (2026); park free",
        "orari": "Museum closed Wednesdays; the park opens daily.",
        "lat": 40.867,
        "lng": 14.2505,
        "url": "https://capodimonte.cultura.gov.it/"
      },
      {
        "nome": "Cathedral and Treasure of San Gennaro",
        "testo": "The Gothic cathedral keeps the Treasure Chapel with the phials of San Gennaro's blood, which liquefies three times a year. From the transept you reach the early Christian basilica of Santa Restituta and the oldest baptistery in the West.",
        "come": "On Via Duomo, five minutes from Via dei Tribunali. The cathedral is free; the Treasure Museum next door is ticketed.",
        "quando": "The Saturday before the first Sunday of May, 19 September and 16 December for the miracle, with huge crowds.",
        "tempo": "1 hour",
        "costo": "cathedral free; Treasure Museum ticketed",
        "lat": 40.8525,
        "lng": 14.2597
      },
      {
        "nome": "Pio Monte della Misericordia",
        "testo": "A 17th-century charity still at work, which keeps Caravaggio's Seven Works of Mercy on the altar it was painted for. Upstairs is a small picture gallery.",
        "come": "On Via dei Tribunali, opposite the San Gennaro spire, next to the cathedral.",
        "quando": "Mid-morning, before a pizza lunch on Via dei Tribunali.",
        "tempo": "30-45 minutes",
        "costo": "about €10 (2026)",
        "lat": 40.8517,
        "lng": 14.2595,
        "url": "https://www.piomontedellamisericordia.it/"
      },
      {
        "nome": "Santa Chiara Cloister",
        "testo": "Behind the Angevin basilica of Santa Chiara lies the Poor Clares' cloister, with pillars and benches covered in 18th-century majolica of vines and country scenes. A quiet garden in the middle of Spaccanapoli.",
        "come": "Piazza del Gesù Nuovo, at the start of Spaccanapoli; metro 1 to Dante or Toledo and five minutes on foot.",
        "quando": "Midday, for a break from the chaos.",
        "tempo": "45 minutes",
        "costo": "basilica free; cloister and museum for a few euros",
        "lat": 40.8467,
        "lng": 14.2525,
        "url": "https://www.monasterodisantachiara.it/"
      },
      {
        "nome": "Piazza del Plebiscito and Royal Palace",
        "testo": "Naples' largest square, framed by the colonnade of San Francesco di Paola and the Bourbon Royal Palace. Next door are the San Carlo theatre and the Galleria Umberto I, and Gambrinus for coffee.",
        "come": "Metro 1 to Municipio or Toledo; from the historic centre it is a 20-minute walk down Via Toledo.",
        "quando": "At sunset, carrying on down to the seafront.",
        "tempo": "1-2 hours with the Royal Palace",
        "costo": "square free; Royal Palace ticketed",
        "lat": 40.8359,
        "lng": 14.2488
      },
      {
        "nome": "Seafront and Castel dell'Ovo",
        "testo": "The pedestrian seafront along Via Caracciolo and Via Partenope runs from Mergellina to Castel dell'Ovo, with Vesuvius opposite. The castle, on the islet of Megaride, has open terraces and the Borgo Marinari at its foot.",
        "come": "Ten minutes' walk from Piazza del Plebiscito.",
        "quando": "In the evening, when Neapolitans take their stroll.",
        "tempo": "1-2 hours",
        "costo": "free, castle included",
        "lat": 40.8282,
        "lng": 14.2477
      },
      {
        "nome": "Quartieri Spagnoli",
        "testo": "The grid of narrow alleys above Via Toledo, built for Spanish troops in the 16th century, with washing lines and street-level bassi homes. In Largo Maradona is the mural to the footballer, now a secular shrine.",
        "come": "Metro 1 to Toledo, the most photographed art station, then climb into the alleys.",
        "quando": "By day; on Saturday evenings the square is packed.",
        "tempo": "1 hour",
        "costo": "free",
        "lat": 40.8418,
        "lng": 14.2463,
        "consiglio": "Keep your phone in your pocket and watch for scooters in the alleys."
      }
    ],
    programmi: [
      {
        "titolo": "1 day",
        "tappe": [
          "Morning: Spaccanapoli, Santa Chiara, San Gregorio Armeno and a booked Sansevero Chapel.",
          "Pio Monte della Misericordia and the cathedral; pizza lunch on Via dei Tribunali.",
          "Afternoon: National Archaeological Museum.",
          "Walk down Via Toledo and the Quartieri Spagnoli to Piazza del Plebiscito.",
          "Evening on the seafront to Castel dell'Ovo."
        ]
      },
      {
        "titolo": "2 days",
        "tappe": [
          "Day 1: historic centre with Sansevero, Santa Chiara and Underground Naples; afternoon at MANN.",
          "Day 2: Pompeii early by Circumvesuviana; back in the afternoon for the Plebiscito, Quartieri Spagnoli and the seafront at sunset."
        ]
      },
      {
        "titolo": "3 days",
        "tappe": [
          "Day 1: historic centre, Sansevero, Pio Monte, cathedral, MANN.",
          "Day 2: Pompeii and, in the afternoon, Herculaneum or Vesuvius.",
          "Day 3: Capodimonte in the morning, funicular up to the Vomero for San Martino and Sant'Elmo, down to Chiaia and the seafront in the evening."
        ]
      }
    ],
    zone: [
      {
        "nome": "Historic center",
        "perChi": "Those who want to be inside the city",
        "testo": "Everything on foot, lanes full of life and places open late. Constant noise of scooters and voices even at night, narrow streets that are not always clean. Better a room on an upper floor or facing the courtyard.",
        "fascia": "€70-130"
      },
      {
        "nome": "Chiaia and the seafront",
        "perChi": "Those looking for a calmer area",
        "testo": "A residential and shopping district, with restaurants and sea views from the seafront. Quieter in the evening, walkable from the historic centre and close to the metro.",
        "fascia": "€110-200"
      },
      {
        "nome": "Vomero",
        "perChi": "Those watching prices who want a view",
        "testo": "A hill served by funiculars and metro line 1, with views over the gulf. Safer and quieter, but you go down and back up by funicular each time: in the evening you lose time.",
        "fascia": "€80-140"
      }
    ],
    gite: [
      {
        "nome": "Royal Palace of Caserta",
        "distanza": "40 minutes by train",
        "come": "Regional trains from Napoli Centrale; the palace is opposite Caserta station.",
        "testo": "Vanvitelli's Bourbon palace, with 1,200 rooms and a three-kilometre park of fountains and cascades. For the park, hire a bike or take the shuttle."
      },
      {
        "nome": "Capri",
        "distanza": "50 minutes by hydrofoil",
        "come": "Hydrofoils from Molo Beverello and Calata Porta di Massa, frequent from spring to autumn.",
        "testo": "The Piazzetta, the Faraglioni, Anacapri and Monte Solaro by chairlift. It works as a day trip if you catch the first boat."
      },
      {
        "nome": "Procida",
        "distanza": "40 minutes-1 hour by ferry",
        "come": "Hydrofoils and ferries from Molo Beverello or Pozzuoli.",
        "testo": "The smallest and least touristy island in the bay, with the coloured houses of Marina Corricella and Terra Murata above. You get around on foot or by bus."
      },
      {
        "nome": "Sorrento and the Amalfi Coast",
        "distanza": "1h10 by Circumvesuviana to Sorrento",
        "come": "Circumvesuviana to Sorrento and SITA bus to Positano and Amalfi; from spring also direct ferries from Naples.",
        "testo": "In a day you reach Sorrento and one of the two Amalfi Coast gems. To see it properly you need at least two nights there."
      }
    ],
    sapori: [
      {
        "nome": "Neapolitan pizza",
        "testo": "High, soft dough on the rim, baked in a wood oven in under two minutes. The two classics are Margherita and Marinara; it is eaten folded «a libretto» and a portafoglio on the street."
      },
      {
        "nome": "Ragù and genovese",
        "testo": "Two Sunday sauces. The ragù cooks for hours with meat; the genovese is an onion and meat sauce that has nothing to do with Genoa. You find them in trattorias more than in pizzerias."
      },
      {
        "nome": "Sfogliatella and babà",
        "testo": "The sfogliatella riccia, warm in the morning, with ricotta and candied fruit. The babà, a brioche soaked in rum, is eaten at the pastry shop."
      },
      {
        "nome": "Street fried food",
        "testo": "Pasta frittatine, potato crocchè, arancini and fried pizza. You take them in paper cones, for two or three euros."
      },
      {
        "nome": "Coffee",
        "testo": "Short, strong, drunk standing at the bar. The «caffè sospeso» is the custom of paying for one extra for whoever comes after."
      }
    ],
    attenzioni: [
      "Pickpockets on the Circumvesuviana, at the Central station, Piazza Garibaldi and in crowded lanes: bag in front, no phone in hand near scooters.",
      "At Pompeii tickets are named and there is a daily visitor cap: buy online on the official site and not from intermediaries who charge more.",
      "Taxis: use only the official white ones, ask for the fixed fare for airport to center and port, and be wary of anyone offering a ride at the airport.",
      "The center has limited traffic zones with cameras: sleep where you can leave the car in a garage and avoid driving in the city.",
      "Transport strikes are frequent, the Circumvesuviana included: check the calendar before planning Pompeii or Vesuvius.",
      "Vesuvius and the Phlegraean Fields are active volcanic areas: follow Civil Protection notices and the trail instructions."
    ],
    faq: [
      {
        "domanda": "How many days do you need in Naples?",
        "risposta": "Three days: one for the historic centre and MANN, one for Pompeii and Herculaneum, one for the Vomero, Capodimonte and the seafront. With five, add Capri or Procida and the Phlegraean Fields."
      },
      {
        "domanda": "Is Naples safe for tourists?",
        "risposta": "In the centre and tourist areas yes, with the usual big-city precautions: pickpocketing and bag snatching are the main risks. Don't flash phones or watches, and keep your bag on the wall side."
      },
      {
        "domanda": "How do you get from Naples to Pompeii?",
        "risposta": "By Circumvesuviana from Porta Nolana or Garibaldi to Pompei Scavi, about 40 minutes. The site ticket is named and timed, bought on pompeiisites.org."
      },
      {
        "domanda": "Do you need to book the Sansevero Chapel?",
        "risposta": "Yes, entry is by online time slot only and sells out at weekends. It costs about €12 and is usually closed on Tuesdays."
      },
      {
        "domanda": "Where to stay in Naples?",
        "risposta": "The historic centre to have everything on foot and spend little, Chiaia for the sea and nightlife, Posillipo for the view over the gulf and more calm, Vomero for quiet. A double runs from about €70 in the centre to €200 on the seafront."
      }
    ],
    esperienzeSlugs: ['pompei-ercolano', 'napoli-sotterranea', 'pizza-napoletana'],
    tripSlugs: ['napoli-3-giorni', 'grandi-citta-italia'],
    imageAlt: "The Gulf of Naples with Vesuvius in the background, a ship at anchor and boats moored in the small harbor",
    immagine: '/images/italia/napoli.jpg',
  },
  {
    slug: 'milano-nord',
    paeseSlug: 'italia',
    ordine: 7,
    nome: "Milan and the North",
    tipologia: ['città', 'design', 'laghi'],
    giorniConsigliati: "2-3 days, plus the lakes",
    visitataPersonalmente: true,
    introduzione:
      "The city that least resembles the rest of Italy: it works, it moves fast, and it has chosen design and fashion as its identity. It also has a Gothic cathedral that took almost six hundred years to finish and, on a refectory wall, a painting you book months ahead to see for fifteen minutes.",
    percheAndarci:
      "It's the natural gateway to northern Italy, and within an hour it has the pre-Alpine lakes (Como, Maggiore, Garda), for two centuries among the most celebrated landscapes in Europe.",
    cosaVedere: [
      "The Duomo and above all the **terraces**, which you walk among the pinnacles and are the best part",
      "Leonardo's Last Supper in Santa Maria delle Grazie: **booking required, bookings open quarterly, fifteen-minute visit**",
      "The Pinacoteca di Brera and the neighborhood of the same name",
      "The Sforza Castle, with Michelangelo's last Pietà, left unfinished",
      "The Galleria Vittorio Emanuele II and La Scala theater with its museum",
      "The Navigli and the Porta Venezia area, for the evening",
      "Lake Como with Bellagio and Varenna, Lake Maggiore with the Borromean Islands, Garda with Sirmione",
    ],
    cosaFare: [
      "Climbing onto the Duomo terraces, better on foot than by elevator",
      "Booking the Last Supper months ahead: it's the only way, and bookings open in quarterly batches",
      "The aperitivo, which in Milan is an institution with its own rules",
      "A day on Lake Como by boat, the right way to see it: the lakeside road is narrow and busy",
    ],
    doveDormire:
      "Brera and the center for convenience, Navigli and Porta Venezia for the evening, the Stazione Centrale area for the prices. Milan is well served by the metro: location matters less than in other Italian cities.",
    doveMangiare:
      "Milanese cuisine is rich and wintry: saffron risotto, cotoletta (thick, bone-in, not thin), ossobuco, cassoeula. The rest is an international scene among the most developed in Italy. Aperitivo is a format: you pay for the drink and the buffet is included, with very variable quality. The covered markets and the Porta Romana area have the best value for money.",
    comeArrivare:
      "Three airports and Italy's most important rail hub. From **Malpensa** the Malpensa Express reaches Cadorna or Centrale in 35-55 minutes, about €15 one way; taxis have a fixed fare of about €114. **Linate** is linked by metro M4: San Babila in about 15 minutes on the €2.20 urban ticket. From **Bergamo Orio al Serio** buses to Centrale take 50-60 minutes, about €10-13. By train, Milano Centrale is three hours from Rome, an hour and forty minutes from Florence and two and a half hours from Venice.",
    comeSpostarsi:
      "Metro with four lines, historic trams, bike and scooter sharing everywhere. **Area B and Area C restrict car access to the center**, with cameras: whoever enters by car without knowing it pays.",
    periodoMigliore:
      "April-June and September-October. Winter is cold and foggy but the city works; summer is muggy and in August Milan empties, with many places closed. During the Salone del Mobile (April) and fashion weeks, lodging prices triple and finding a place is hard.",
    costi:
      "For lodging it's the most expensive city in Italy. The Duomo and terraces have a combined ticket; the Last Supper costs €15 full price (2026), the problem is finding a spot. Rough daily budget per person, sharing a double room: low €80-110, mid €150-200, high over €300.",
    erroriDaEvitare: [
      "Trying to see the Last Supper without a reservation: **you can't get in**, booking windows open quarterly and sell out in no time. It's the most common mistake of visitors to Milan",
      "Driving into the center without knowing about Area B and Area C",
      "Booking during the Salone del Mobile without knowing it: hotel prices can multiply",
      "Doing Lake Como by car on a summer weekend: the road is narrow, parking doesn't exist and the boat does everything better",
      "Judging Milan by its center: the interesting city is in the neighborhoods, and the center is the part that represents it least",
    ],
    miaEsperienza:
      "Milan has a reputation as the Italian city not worth a trip, and for classic tourism that's almost true: the center can be seen in a day and lacks the layered charm of Rome or Florence. Then you climb onto the Duomo terraces, which almost everyone skips to see only the interior, and the perspective changes: you walk on the roof of a Gothic cathedral among one hundred and thirty-five spires and three thousand statues, with the city below and, on clear days, the Alps on the horizon. It's one of the most beautiful things in Italy and costs as much as a museum. About the Last Supper, the uncomfortable thing has to be said: you don't \"try to see\" it. It's a painting on a wall, in a humidity-controlled room where small groups enter for fifteen minutes; you book months ahead with quarterly openings, and anyone who arrives in Milan hoping to find a spot at the last minute doesn't get in. Those who manage it, though, stand in front of a fresco that has been disappearing for five hundred years (Leonardo painted it with an experimental technique that began to degrade while he was still alive), and those fifteen minutes are worth the hassle.",
    luoghi: [
      {
        "nome": "Duomo and rooftop terraces",
        "testo": "The Gothic cathedral took almost six hundred years to finish. The rooftop terraces are walked among spires and statues, with the city below and, on clear days, the Alps on the horizon. It costs about as much as a museum and for me it is the best part.",
        "come": "Metro M1 or M3 to Duomo; the terrace entrance is on the side of the square. You climb on foot or by elevator; the elevator does not reach the highest level, where you continue by stairs.",
        "quando": "Morning or late afternoon, with a clear sky. Book online on weekends and in high season. The Duomo museum has its own closing days: check.",
        "tempo": "1.5 hours for the terraces, 2-3 hours with the interior and museum",
        "lat": 45.46397,
        "lng": 9.19058,
        "url": "https://www.duomomilano.it/",
        "consiglio": "Climb on foot: the way up is part of the visit and the elevator queue is sometimes long."
      },
      {
        "nome": "The Last Supper (Cenacolo Vinciano)",
        "testo": "Leonardo's Last Supper, painted on a wall of the refectory of Santa Maria delle Grazie. The experimental technique began to deteriorate while he was still alive. Visitors enter in groups of up to 40 people, for 15-minute slots, in a humidity-controlled room.",
        "come": "Metro M1 Conciliazione or M2 Cadorna, then a few minutes on foot. Visit on your own, at the time set on the ticket.",
        "quando": "Tuesday to Sunday 8:15-19:00, last entry 18:45; closed on Mondays, 1 January and 25 December. Booking is compulsory for all tickets, even free ones: without it you don't get in. Collect the ticket at the office next to the entrance at least 30 minutes before your slot, with ID.",
        "tempo": "15 minutes inside, an hour with waiting and checks",
        "costo": "€15 full price, €2 for ages 18-25, free under 18 (2026)",
        "orari": "Tuesday to Sunday 8:15am-7pm, last entry 6:45pm. Closed Mondays, 1 January and 25 December.",
        "lat": 45.46583,
        "lng": 9.17111,
        "url": "https://cenacolovinciano.org/",
        "consiglio": "Check the official site months ahead for new sales openings and book as soon as they appear: it is the most common mistake in Milan."
      },
      {
        "nome": "Brera Art Gallery",
        "testo": "One of the most important collections of Italian painting, with Mantegna, Raphael, Caravaggio and Hayez's The Kiss. It is in an 18th-century palace with a courtyard, in the Brera district.",
        "come": "Metro M2 Lanza or M3 Montenapoleone, then on foot through the streets of Brera. Self-guided.",
        "quando": "Closed on Mondays; Tuesday to Sunday 8:30am-7:15pm, booking required. The afternoon is quieter. The neighbourhood is best explored in the evening.",
        "tempo": "2 hours",
        "costo": "€20 full price, Grande Brera ticket including Palazzo Citterio (2026)",
        "orari": "Tuesday to Sunday 8:30am-7:15pm. Closed Mondays.",
        "lat": 45.47196,
        "lng": 9.18782,
        "url": "https://pinacotecabrera.org/",
        "consiglio": "Pick five or six rooms and do not try to see them all."
      },
      {
        "nome": "Sforza Castle",
        "testo": "The fortress of the Visconti and Sforza now houses the civic museums. The best known holds the Rondanini Pietà, Michelangelo's last work, left unfinished. The courtyard and Sempione park are free.",
        "come": "Metro M1 Cairoli or M2 Lanza. The courtyards and garden are open to all; the museums have a separate ticket.",
        "quando": "Museums closed on Monday. Morning for the castle, afternoon for the park.",
        "tempo": "2 hours with the museums, 1 hour for courtyards and park",
        "costo": "courtyards and park free, museums ticketed",
        "orari": "Museums closed on Mondays. Courtyards and Parco Sempione always open.",
        "lat": 45.471,
        "lng": 9.17969,
        "url": "https://www.milanocastello.it/",
        "consiglio": "If time is short, go in only for the Rondanini Pietà: it is a single room."
      },
      {
        "nome": "Galleria Vittorio Emanuele II and La Scala",
        "testo": "The 19th-century glass-and-iron arcade links Piazza Duomo to Piazza della Scala. Next to it is the theater, with a museum of costumes, instruments and documents.",
        "come": "A short walk from the Duomo. The La Scala museum is in Largo Ghiringhelli.",
        "quando": "The Galleria is always open. The La Scala museum has its own hours: check first. Evening for the lit shop windows.",
        "tempo": "1 hour for the Galleria and square, one more hour with the museum",
        "costo": "Galleria free; La Scala Theatre Museum €12 full price, plus online booking fee (2026)",
        "orari": "Galleria always open. La Scala Museum daily 9:30am-5:30pm, last entry 5pm; closed 7, 25 and 26 December, 1 January, Easter, 1 May and 15 August.",
        "lat": 45.46561,
        "lng": 9.19002,
        "url": "https://www.museoscala.org/",
        "consiglio": "The cafes in the Galleria are expensive: have coffee in a side street and use the Galleria only for a stroll."
      },
      {
        "nome": "Basilica of Sant'Ambrogio",
        "testo": "The oldest church in Milan and the one locals love most, founded by Bishop Ambrose in the 4th century and rebuilt in Romanesque style, with a brick atrium in front of the façade. Inside are Vuolvinius's 9th-century golden altar and the chapel of San Vittore in Ciel d'Oro with early Christian mosaics. It is the model of Lombard Romanesque.",
        "come": "Metro M2 Sant'Ambrogio, the stop is on the square. Free entry outside service times.",
        "quando": "Weekday mornings. Avoid Sunday mornings, with Mass.",
        "tempo": "45 minutes",
        "costo": "free entry to the basilica",
        "lat": 45.4625,
        "lng": 9.17583,
        "url": "https://www.santambrogio-basilica.it/",
        "consiglio": "It pairs well with the Last Supper and San Maurizio: they are ten minutes' walk from each other."
      },
      {
        "nome": "Pinacoteca Ambrosiana",
        "testo": "Founded in 1618 by Cardinal Federico Borromeo together with the library, it was one of the first collections in Europe open to the public. It holds Caravaggio's Basket of Fruit, Raphael's cartoon for the School of Athens and Leonardo's Portrait of a Musician. The rooms are compact and rarely crowded.",
        "come": "Five minutes' walk from the Duomo, in Piazza Pio XI. One ticket for the gallery and the crypt.",
        "quando": "Any day except Wednesday; early afternoon is the quietest time.",
        "tempo": "1 hour 30 minutes",
        "costo": "€20 full price, gallery and crypt (2026)",
        "orari": "Daily 10am-6pm, ticket office until 5:15pm. Closed Wednesdays.",
        "lat": 45.46378,
        "lng": 9.18595,
        "url": "https://www.ambrosiana.it/"
      },
      {
        "nome": "San Maurizio al Monastero Maggiore",
        "testo": "From outside it is a plain church on Corso Magenta; inside, every wall is covered with 16th-century frescoes, many by Bernardino Luini and his workshop. It was the church of the Benedictine nuns, split in two by a partition wall: one side for the congregation, the other for the nuns' choir. Anyone who walks in without knowing what to expect is struck.",
        "come": "Metro M1 or M2 to Cadorna, then five minutes' walk along Corso Magenta. The Archaeological Museum is next door.",
        "quando": "Morning or early afternoon, outside service times.",
        "tempo": "30 minutes",
        "costo": "free entry",
        "lat": 45.46566,
        "lng": 9.17892,
        "consiglio": "Go through to the nuns' choir behind the partition: many stop in the first hall and miss it."
      },
      {
        "nome": "Museo del Novecento",
        "testo": "The museum of 20th-century Italian art, in the Palazzo dell'Arengario on Piazza Duomo: Boccioni and the Futurists, Morandi, de Chirico, Fontana. You climb a spiral ramp and end up in the room with Lucio Fontana's neon, in front of a glass wall looking onto the Duomo.",
        "come": "On Piazza Duomo, Palazzo Reale side. Metro M1 or M3 to Duomo.",
        "quando": "Afternoon or late afternoon, when the light on the square is low.",
        "tempo": "1 hour 30 minutes",
        "orari": "Closed Mondays; other days' hours on the official site.",
        "lat": 45.46341,
        "lng": 9.19026,
        "url": "https://www.museodelnovecento.org/",
        "consiglio": "The last room, with the window onto the Duomo, is a reason to go in even for those who don't care for modern art."
      },
      {
        "nome": "Navigli",
        "testo": "Two canals, the Naviglio Grande and the Pavese, once used to carry the marble for the Duomo. Today they are full of bars and workshops, with aperitivo at sunset.",
        "come": "Metro M2 Porta Genova or tram. You walk along the towpaths.",
        "quando": "Evening for aperitivo. On the last Sunday of the month there is an antiques market on the Naviglio Grande.",
        "tempo": "2-3 hours in the evening",
        "costo": "free",
        "lat": 45.45244,
        "lng": 9.17703,
        "consiglio": "Move away from the bars on the canal: two streets further, prices drop."
      },
      {
        "nome": "Monumental Cemetery",
        "testo": "Opened in 1866, it is an open-air sculpture museum: chapels, temples and monuments of Milan's industrial families, in every style from Gothic Revival to Art Nouveau to Rationalism. At the entrance stands the Famedio, with the tombs of famous Milanese, including Alessandro Manzoni.",
        "come": "Metro M5 or tram to Monumentale. A map of the main monuments is available at the entrance.",
        "quando": "Morning, with the light on the sculptures. Closed Mondays.",
        "tempo": "1 hour 30 minutes",
        "costo": "free",
        "orari": "Closed Mondays.",
        "lat": 45.48577,
        "lng": 9.17907,
        "consiglio": "It is a working cemetery: keep your voice down and don't photograph people visiting graves."
      },
      {
        "nome": "Porta Nuova: Piazza Gae Aulenti and Bosco Verticale",
        "testo": "The skyscraper district built in the 2010s, today's Milan. Piazza Gae Aulenti is raised above street level, with fountains and the UniCredit tower; a little further on stand the two tree-covered towers of Bosco Verticale and the park of the Biblioteca degli Alberi. Next door is the Isola neighbourhood, with bars and street art.",
        "come": "Metro M2 Garibaldi or M5 Isola. Walk around, starting from Corso Como if you like.",
        "quando": "Late afternoon and evening, with the towers lit up.",
        "tempo": "1-2 hours",
        "costo": "free",
        "lat": 45.48348,
        "lng": 9.18939
      },
      {
        "nome": "Lake Como: Varenna and Bellagio",
        "testo": "The most famous pre-Alpine lake, with stone villages and villas on the shores. Varenna and Bellagio face each other and are linked by boat.",
        "come": "Train from Milano Centrale to Varenna-Esino, then the boat to Bellagio. Routes and times on Navigazione Laghi.",
        "quando": "Spring and autumn, when the boats are less full. On summer weekends it is very crowded.",
        "tempo": "A full day",
        "lat": 46.0108,
        "lng": 9.2838,
        "url": "https://www.navigazionelaghi.it/",
        "consiglio": "Go by train and boat, not by car: the lakeside road is narrow with no parking."
      },
      {
        "nome": "Lake Maggiore and the Borromean Islands",
        "testo": "Three islands off Stresa: Isola Bella with the Baroque palace and garden, Isola Madre with the botanical park, Isola dei Pescatori with its fishing village.",
        "come": "Train from Milano Centrale to Stresa, then the boat from the lakefront. Separate tickets for the palaces.",
        "quando": "April-October, with the gardens in bloom in spring. In high season leave early.",
        "tempo": "A day for two islands",
        "lat": 45.89538,
        "lng": 8.52708,
        "consiglio": "With a single day pick Isola Bella and Isola dei Pescatori: they fit in the same trip."
      }
    ],
    programmi: [
      {
        "titolo": "1 day",
        "tappe": [
          "Morning: Duomo rooftops at opening, then the cathedral interior.",
          "Galleria Vittorio Emanuele II and Piazza della Scala.",
          "Lunch: a risotto or a sandwich in a side street, away from the Galleria.",
          "Afternoon: Castello Sforzesco with the Rondanini Pietà, then walk to Brera.",
          "Evening: aperitivo on the Navigli."
        ]
      },
      {
        "titolo": "2 days",
        "tappe": [
          "Day 1: as above.",
          "Day 2 morning: the Last Supper with a pre-booked ticket, then Sant'Ambrogio and San Maurizio al Monastero Maggiore, all on foot.",
          "Afternoon: Pinacoteca Ambrosiana (not Wednesdays) or Museo del Novecento (not Mondays).",
          "Evening: Porta Nuova and the Isola neighbourhood."
        ]
      },
      {
        "titolo": "3 days",
        "tappe": [
          "Days 1 and 2: as above.",
          "Day 3: a lake for the day, train to Varenna and boat to Bellagio, or train to Stresa and the Borromean Islands.",
          "Alternatively, if the weather is bad: Bergamo's Città Alta by train.",
          "Back for dinner in a Milanese trattoria, with cotoletta or ossobuco."
        ]
      }
    ],
    zone: [
      {
        "nome": "Brera and the center",
        "perChi": "Those who want to walk everywhere",
        "testo": "Convenient and beautiful, close to the Duomo, Brera and the Castle. The most expensive in the city, with places that close early and less life in the evening.",
        "fascia": "€150-300"
      },
      {
        "nome": "Navigli and Porta Ticinese",
        "perChi": "Those who want the evenings",
        "testo": "Bars and nightlife until late. The noise on the towpath carries into rooms facing the canal: better a room at the back.",
        "fascia": "€110-220"
      },
      {
        "nome": "Central Station",
        "perChi": "Those on a tight budget or leaving by train",
        "testo": "Cheaper hotels and connections to the lakes and other cities. The area is less well kept and you should be careful at night; the centre is a few metro stops away.",
        "fascia": "€90-160"
      }
    ],
    sapori: [
      {
        "nome": "Risotto alla milanese",
        "testo": "Creamed rice with saffron and bone marrow. Eaten in a trattoria, often alongside the ossobuco."
      },
      {
        "nome": "Cotoletta alla milanese",
        "testo": "The cut is thick and bone-in, breaded and fried in butter, unlike the thin «Viennese» one. Found in traditional trattorias."
      },
      {
        "nome": "Ossobuco",
        "testo": "Braised veal shank with gremolada. A winter dish."
      },
      {
        "nome": "Panettone",
        "testo": "A Christmas cake, but Milanese pastry shops sell a good one nearly all year."
      },
      {
        "nome": "Aperitivo",
        "testo": "You pay for the drink and the buffet is included, with very variable quality. The best are in the neighborhoods, not in the center."
      }
    ],
    attenzioni: [
      "Last Supper: without a reservation you do not get in. Sales open in batches: check the official site months ahead.",
      "Area B and Area C limit car access to the center, with cameras: whoever enters without knowing gets the fine.",
      "Salone del Mobile (April) and fashion weeks: accommodation prices rise sharply, book months ahead.",
      "Pickpockets on the metro, in front of the Duomo and at Central Station: bag closed in front, never in a back pocket.",
      "People offering bird feed or bracelets in Piazza Duomo then ask for money: refuse without taking anything in your hand.",
      "Frequent transport strikes (ATM and trains): check the calendar before going to the lakes."
    ],
    gite: [
      {
        "nome": "Bergamo Città Alta",
        "distanza": "about 1 hour by train",
        "come": "Regional train from Milano Centrale or Porta Garibaldi to Bergamo, then bus or funicular up to the Città Alta.",
        "testo": "A medieval town enclosed by Venetian walls, a UNESCO site, with Piazza Vecchia, the Colleoni Chapel and Santa Maria Maggiore. It takes half a day on foot and ends well with polenta."
      },
      {
        "nome": "Como and Brunate",
        "distanza": "40 minutes to 1 hour by train",
        "come": "Train from Milano Centrale or Cadorna to Como, then on foot to the lakefront and the funicular to Brunate.",
        "testo": "Como cathedral, the lakefront and the funicular to Brunate, with views over the whole first basin of the lake. A shorter trip than Varenna and Bellagio, workable with half a day."
      },
      {
        "nome": "Sirmione, Lake Garda",
        "distanza": "about 1 hour 30 minutes by train and bus",
        "come": "Train from Milano Centrale to Desenzano del Garda, then bus or boat to Sirmione.",
        "testo": "The village on a narrow peninsula in the lake, with the Scaliger castle surrounded by water and the Grotte di Catullo, the remains of a large Roman villa on the tip."
      },
      {
        "nome": "Certosa di Pavia",
        "distanza": "about 30 km",
        "come": "Regional train to Certosa di Pavia station, then about twenty minutes on foot; by car along the Giovi road.",
        "testo": "The monastery commissioned by the Visconti at the end of the 14th century, with one of the richest marble façades of the Lombard Renaissance and cloisters lined with the monks' cells. It pairs with Pavia, with its covered bridge and San Michele."
      }
    ],
    faq: [
      {
        "domanda": "How many days do you need in Milan?",
        "risposta": "Two days cover the Duomo, the Last Supper, Brera, the Castello and the Navigli. With three you can add a lake for the day, Como or Maggiore."
      },
      {
        "domanda": "Do you need to book the Last Supper?",
        "risposta": "Yes, for every ticket, free ones included. Sales open in batches and places go within days: without a booking you won't get in."
      },
      {
        "domanda": "Is it better to climb the Duomo rooftops on foot or by lift?",
        "risposta": "On foot is cheaper and the queues are usually shorter. The lift doesn't reach the top level, where you continue by stairs anyway."
      },
      {
        "domanda": "Lake Como or Lake Maggiore as a day trip from Milan?",
        "risposta": "Como, with Varenna and Bellagio, has the prettiest villages and the easier train. Maggiore has the Borromean Islands with palaces and gardens, best in spring."
      },
      {
        "domanda": "Where is best to stay in Milan?",
        "risposta": "Brera and the centre to walk everywhere, Wagner and Repubblica to be close to everything and in a quiet area, the Navigli for evenings, the Stazione Centrale area to spend less. With the metro, location matters less than in other cities."
      },
      {
        "domanda": "Can you drive into central Milan?",
        "risposta": "The centre is inside Area C, a charged zone with cameras, and almost the whole city is in Area B, with limits on the more polluting cars. Better to leave the car and use metro and trams."
      }
    ],
    esperienzeSlugs: [],
    tripSlugs: ['milano-e-i-laghi', 'grandi-citta-italia'],
    imageAlt: "The façade of Milan Cathedral seen from the far end of Piazza del Duomo, with people and pigeons on the paving",
    immagine: '/images/italia/milano-nord.jpg',
  },
  {
    slug: 'sicilia',
    paeseSlug: 'italia',
    ordine: 8,
    nome: "Sicily",
    tipologia: ['isole', 'archeologia', 'gastronomia'],
    giorniConsigliati: "10-12 days, 7 for just one half",
    visitataPersonalmente: true,
    introduzione:
      "It's an island as big as a nation, which over three thousand years has been Greek, Roman, Byzantine, Arab, Norman, Swabian, Spanish and Bourbon: every dominion left architecture, words and recipes that still coexist. It also has the tallest active volcano in Europe, which erupts regularly.",
    percheAndarci:
      "No other Italian region has so many layers: you can see a Greek temple better preserved than those in Greece, a Norman cathedral with Byzantine mosaics and Arabic inscriptions, and a Baroque palace, all in the same day. And you eat in a way that doesn't resemble the rest of Italy.",
    cosaVedere: [
      "The Valley of the Temples in Agrigento, with the Temple of Concordia, among the best-preserved Doric temples in the world",
      "Palermo, with the Palatine Chapel and the Cathedral of Monreale: Byzantine art, Arab craftsmanship and Norman structure in the same building",
      "Etna, with the summit craters and the recent lava flows",
      "Syracuse and Ortigia, with the Greek theater and the Cathedral built inside a Doric temple still visible in the columns",
      "The Baroque of the Val di Noto (Noto, Modica, Ragusa Ibla, Scicli), rebuilt after the 1693 earthquake",
      "Taormina with the Greco-Roman theater overlooking Etna and the sea",
      "Segesta and Selinunte, the two Greek sites in the west, far less crowded than Agrigento",
      "The Vendicari and Zingaro reserves, and the Scala dei Turchi",
    ],
    cosaFare: [
      "Climbing Etna up to the summit zone, with a guide mandatory beyond a certain altitude (see the dedicated experience page)",
      "The Ballarò or Vucciria market in Palermo in the morning, street food and theater together",
      "The Valley of the Temples at sunset or at night, when the temples are lit and the temperature is bearable",
      "A drive through the Baroque of the Val di Noto, the right way to do it",
    ],
    doveDormire:
      "In Sicily the central question is the base, which is the point of the comparison below: the island is too big for a single base. In general Palermo for the west, Syracuse or Catania for the east, with one or two intermediate bases.",
    doveMangiare:
      "Sicily has two different cuisines, one for each side. In Palermo Arab-Norman street food dominates: arancine (feminine, in Palermo), panelle, sfincione, bread with spleen for the brave. In the east fish and pasta prevail: pasta alla Norma in Catania, pasta con le sarde, sea urchins in Syracuse. Then the sweets, a chapter of their own: cannoli filled at the moment and never before, cassata, granita with brioche at breakfast, which in summer is the right way to start the day. The wine: Etna Rosso from Nerello Mascalese, Nero d'Avola, Grillo and Carricante.",
    comeArrivare:
      "Flights to Palermo and Catania, the two main airports, plus Trapani and Comiso. By train and car you arrive by ferry from Villa San Giovanni: trains are still loaded onto the ship, something almost nowhere does anymore. From northern Italy the overnight ferries from Genoa, Livorno and Naples also carry cars. From Palermo Falcone Borsellino the Prestia e Comandè bus reaches Politeama and the Central Station in about 50 minutes, every half hour, for about €6 online; the Trinacria Express train takes about an hour. From Catania Fontanarossa the Alibus reaches the centre in 20-30 minutes, €4.",
    comeSpostarsi:
      "**A car is indispensable.** The rail network is slow and covers little; for those who don't drive the alternative is buses, which however constrain you quite a bit. Highways connect Palermo, Catania and Messina; the rest is state road, with longer times than Google suggests.",
    periodoMigliore:
      "**May-June and September-October**, without a doubt. July and August are torrid (in the interior it often goes above 40 degrees), crowded and expensive. Winter is mild and excellent for the art cities and archaeological sites, with the sea out of play and many coastal places closed. April and November are excellent and little visited.",
    costi:
      "Cheaper than the center-north on lodging and dining, with the exception of Taormina and the beach towns in August. Entrance to archaeological sites is modest; the combined ticket for several sites is almost always worthwhile. Rough daily budget per person, sharing a double: **budget €70-90** (B&Bs and street food), **mid-range €120-170** (central hotels, trattorias, a hire car split between two), **high from €250** (Taormina, Ortigia and seaside resorts).",
    erroriDaEvitare: [
      "Trying to do all of Sicily in a week: it's as big as a region and a half, the interior roads are slow, and the result is spending the vacation in the car",
      "Doing Agrigento at noon in summer: the Valley of the Temples has no shade and temperatures exceed 40 degrees",
      "Going in August without knowing it's the worst month in every respect",
      "Skipping the interior (Enna, Piazza Armerina, the Madonie) to stay only on the coast: it's where Sicily is most itself and least touristy",
      "Getting granita with whipped cream thinking it's the traditional version: Sicilian granita is made with water, sugar and the fruit, and goes with the brioche col tuppo",
      "Trusting estimated travel times: on the interior state roads add a third",
    ],
    confronti: [
      {
        titolo: "Eastern or western Sicily: which half to choose",
        introduzione:
          "Sicily is too big to be done well in a week, and the best way to approach it is to choose one half instead of rushing across it. The two parts have different history, architecture, food and pace.",
        opzioni: [
          {
            nome: "Eastern Sicily (Catania, Syracuse, Val di Noto, Etna, Taormina)",
            sintesi: "The Greek and Baroque side, dominated by Etna: Greek theaters, cities rebuilt in Baroque after the 1693 earthquake, and the volcano that's visible from everywhere.",
            costo: "medium, with Taormina out of scale compared with the rest",
            durata: "7-8 days",
            pro: [
              "Etna, which beyond the view is an experience in itself",
              "Syracuse and Ortigia, where the Cathedral is built inside a Greek temple, with the Doric columns embedded in the walls",
              "The Baroque of the Val di Noto, a UNESCO site, concentrated in a few kilometers",
              "Shorter distances: you get around with one or two bases",
              "The beaches and reserves of the southeast (Vendicari, Marzamemi) are among the best on the island",
            ],
            contro: [
              "Taormina in high season is saturated and has prices from another region",
              "Catania as a city divides opinion: lively and chaotic, less beautiful than Palermo",
              "More visited by international tourism",
            ],
            perChi: "First-timers, those with only one week, those who want to combine archaeology, Baroque and the sea without long transfers.",
          },
          {
            nome: "Western Sicily (Palermo, Monreale, Segesta, Trapani, Agrigento)",
            sintesi: "The Arab-Norman and Phoenician-Punic side: Palermo with the Palatine Chapel, Monreale, the temples of Segesta and Selinunte, the salt pans, the Egadi.",
            costo: "lower than the east for the same quality",
            durata: "7-8 days",
            pro: [
              "Palermo is the most layered and most interesting city on the island, and the Cathedral of Monreale is one of the masterpieces of the European Middle Ages",
              "Segesta and Selinunte have temples almost like Agrigento's with a tenth of the people",
              "Palermo's street food has no equivalent in Italy",
              "The salt pans of Trapani and Marsala, the Egadi islands, San Vito Lo Capo and the Zingaro reserve",
              "Less international tourism and lower prices",
            ],
            contro: [
              "Palermo requires adapting: traffic, disorder and decay in some areas",
              "Greater distances between points of interest",
              "The Valley of the Temples in Agrigento remains the most crowded site on the island",
              "Worse public transport than in the east",
            ],
            perChi: "Those coming back a second time, those who put history and food before the sea, those who want to spend less.",
          },
          {
            nome: "The full loop",
            sintesi: "The whole island in a single trip, with a moving base.",
            costo: "high in fuel and time",
            durata: "at least 12-14 days to make sense",
            pro: ["You see everything you had put on the list", "With two real weeks you do it well", "Crossing the interior shows the less touristy Sicily"],
            contro: [
              "Under twelve days it becomes a tour of transfers: you sleep somewhere different every night and spend the vacation in the car",
              "Times on the interior state roads are longer than maps estimate",
              "You end up seeing everything in a rush and nothing at leisure",
            ],
            perChi: "Those with at least two full weeks who accept spending a lot of time in the car.",
          },
        ],
        raccomandazione:
          "With a week or ten days, **choose one half**: the east the first time, for Etna, Syracuse and the Baroque; the west the second, for Palermo, Monreale and the temples without lines. The full loop only makes sense from twelve days up. And whichever you choose, a couple of days in the interior (Enna, Piazza Armerina, the Madonie) change your perception of the island more than any coastal stop.",
      },
    ],
    miaEsperienza:
      "When you plan the trip, Sicily is the Italian region you underestimate the most: on the map it looks like an island, in reality it's a nation, and the classic \"tour of Sicily in a week\" becomes six days of state roads. More than any monument, what struck me was a building that contains them all: the Cathedral of Monreale, built by Norman kings with Arab craftsmen and Byzantine mosaicists, with six thousand square meters of gold mosaics and a cloister where every capital is different. In there you understand that Sicily has held together all the cultures that conquered it. The second thing is Etna, to be climbed knowing it's an active volcano: you climb on black lapilli ground that crunches underfoot, with fumaroles coming out of the cracks and warm ground if you rest your hand on it. Finally, a not very romantic but useful tip: the Valley of the Temples is done at night. By day, in summer, you walk in an oven without a single tree.",
    luoghi: [
      {
        "nome": "Palermo: Norman Palace and Palatine Chapel",
        "testo": "The Palatine Chapel, inside the royal palace, combines Norman structure, Byzantine mosaics and a wooden ceiling by Arab craftsmen. The palace also has the royal apartments.",
        "come": "On foot from the historic center of Palermo, near the Cathedral, in Piazza del Parlamento. Entry is by timed ticket; the visit is self-guided, audio guide optional.",
        "quando": "Monday-Saturday 8:30-16:30, Sundays and holidays 8:30-12:30 (last-entry times, Fondazione Federico II website). Morning, for the light on the mosaics. Check closures for ceremonies and regional assembly sittings.",
        "tempo": "1.5 hours",
        "costo": "€19 with the Royal Palace, €15.50 for the Palatine Chapel only (2025-26 figure)",
        "orari": "Palatine Chapel: Monday-Saturday 8:30am-4:30pm, Sundays and holidays 8:30am-12:30pm. The route including the Royal Palace is closed on Tuesday and Wednesday.",
        "lat": 38.11083,
        "lng": 13.35361,
        "url": "https://federicosecondoonline.tm.vivaticket.com",
        "consiglio": "Look up: the apse mosaics fill a whole wall and the muqarnas ceiling is worth the stiff neck."
      },
      {
        "nome": "Monreale Cathedral",
        "testo": "A 12th-century Norman cathedral with thousands of square metres of Byzantine gold mosaics and a cloister where every capital is different. Inside you understand how Sicily held together all the cultures that conquered it.",
        "come": "From Palermo by AMAT bus 389 from Piazza Indipendenza (a short walk from the Palazzo dei Normanni) or by taxi. The cathedral is self-guided; the cloister has a separate entrance.",
        "quando": "Early morning or early afternoon. The schedule has a midday break: check first.",
        "tempo": "2 hours",
        "costo": "cathedral free; cloister €8, free on the first Sunday of the month",
        "orari": "Cathedral: Monday-Saturday 9am-12:45pm and 2-4:45pm, Sundays and holidays 2-5pm. Cloister: Monday-Saturday 9am-6:30pm, Sundays and holidays 9am-1pm.",
        "lat": 38.08186,
        "lng": 13.29207,
        "consiglio": "Go up to the roof terrace, if open: you walk above the nave and see Palermo."
      },
      {
        "nome": "Ballarò and Palermo's markets",
        "testo": "Ballarò is the historic market of the center: fish, fruit, spice stalls and fry shops. You eat on the spot: arancine, panelle, sfincione, bread with spleen. The Vucciria is smaller and in the evening turns into a hangout.",
        "come": "On foot from the Teatro Massimo or the station. The market runs in the morning, until early afternoon.",
        "quando": "Morning. The market closes in the early afternoon. Sunday is quieter.",
        "tempo": "1-2 hours",
        "costo": "free",
        "lat": 38.11192,
        "lng": 13.35952,
        "consiglio": "Eat standing at the stalls most crowded with Palermitans, not those with an English menu."
      },
      {
        "nome": "Valley of the Temples, Agrigento",
        "testo": "A park of 5th-century BC Doric temples lined up on a ridge. The Temple of Concord is among the best preserved in the world. The rest of the park drops towards the Kolymbethra garden.",
        "come": "From Agrigento station take a city bus to the entrance, or drive and pay for parking. The path along the ridge is flat.",
        "quando": "Early morning or sunset: at midday in summer there is no shade and the heat is intense. In summer there are evening openings: check the dates on the website.",
        "tempo": "3 hours",
        "costo": "about €23 for the combined ticket with the Kolymbethra Garden (2026); some free Sundays, calendar on the website",
        "orari": "Open every day of the year from 8:30am. From 20 June to 20 September it stays open in the evening, with entry until 10pm on weekdays and 11pm on the eve of holidays and on holidays.",
        "lat": 37.2897,
        "lng": 13.5922,
        "url": "https://www.parcovalledeitempli.it/",
        "consiglio": "On summer evenings you can visit with the temples lit up and a bearable temperature."
      },
      {
        "nome": "Segesta and Selinunte",
        "testo": "Segesta has an unfinished Doric temple and a theater on the hill. Selinunte is a very large archaeological park, with fallen temples and the acropolis by the sea. They get a fraction of Agrigento's visitors.",
        "come": "By car from Palermo, with Segesta closer and Selinunte farther. From the Segesta car park a shuttle goes up to the theatre.",
        "quando": "Morning, because of the heat. Selinunte at sunset is very beautiful.",
        "tempo": "2 hours at Segesta, 3 at Selinunte",
        "lat": 37.94145,
        "lng": 12.83307,
        "consiglio": "Sleep in Trapani or Marsala to see both sites calmly in a day and a half."
      },
      {
        "nome": "Etna",
        "testo": "The tallest active volcano in Europe. You go up by cable car from Rifugio Sapienza and then by off-road vehicle or on foot, walking on black lapilli that crunch underfoot, near the fumaroles. The summit craters are visited only with a guide and depend on the volcano's activity.",
        "come": "From Catania by car or bus to the Rifugio Sapienza. Above a certain altitude a guide is compulsory. Closed shoes, warm layers and a windproof jacket.",
        "quando": "Morning or sunset with a clear sky. Ascents may be suspended for activity or weather.",
        "tempo": "Half a day, a full day with the crater excursion",
        "costo": "cable car, 4x4 and guide package from about €80-95 per person (2026)",
        "lat": 37.70022,
        "lng": 14.99825,
        "url": "https://www.parcoetna.it/",
        "consiglio": "Bring more layers than seem necessary: it is cold at altitude even in summer."
      },
      {
        "nome": "Syracuse and Ortigia",
        "testo": "Ortigia is the island of the old town: the Duomo is built inside a Doric temple, with the columns still visible in the walls. At the Neapolis park are the Greek theater, the Ear of Dionysius and the Roman amphitheater.",
        "come": "Ortigia on foot from the bridge; the archaeological park on foot or by bus from the station. Self-guided.",
        "quando": "Neapolis early in the morning. In May-June, during the classical performances at the Greek theater, the visit may be limited.",
        "tempo": "A full day, half a day for Ortigia",
        "costo": "Cathedral about €2-3; the Neapolis park has its own ticket or a combined one with the Paolo Orsi Museum",
        "lat": 37.0596,
        "lng": 15.29383,
        "consiglio": "Dine in Ortigia and sleep outside the limited traffic zone, where parking costs less."
      },
      {
        "nome": "Val di Noto: Noto, Modica and Ragusa Ibla",
        "testo": "Towns rebuilt in Baroque style after the 1693 earthquake, a UNESCO site. Noto has the stage set of a long golden street; Modica has cold-worked chocolate; Ragusa Ibla a center on a spur.",
        "come": "By car, the right way to do it: the three towns are close to each other. Park outside and walk.",
        "quando": "Early afternoon for the golden facades, evening for Noto lit up. Avoid August.",
        "tempo": "One day for two towns, two days for three",
        "lat": 36.89137,
        "lng": 15.07081,
        "consiglio": "Sleep in Ragusa Ibla or Modica: quiet and with great restaurants, and you save compared to Noto."
      },
      {
        "nome": "Taormina and the ancient theater",
        "testo": "A Greek-Roman theater facing Etna and the sea, in a village atop a cliff. It is the most photographed view on the island. The town is expensive, but the theater is worth the climb.",
        "come": "Train to Taormina-Giardini, then a bus or taxi uphill. By car, leave it in a paid car park outside the center.",
        "quando": "Early morning, before the tourist buses, or at sunset. Very crowded in high season.",
        "tempo": "2 hours",
        "costo": "about €14 (2026)",
        "lat": 37.85245,
        "lng": 15.29212,
        "consiglio": "Go up to Castelmola on foot or by car: a better view and far fewer people."
      },
      {
        "nome": "Villa Romana del Casale, Piazza Armerina",
        "testo": "A 4th-century Roman villa with mosaic floors in almost every room, including the \"bikini girls\". It lies inland, far from the coast and the beaten track.",
        "come": "By car from Enna or Catania, continuing to Piazza Armerina. Raised walkways guide the visit.",
        "quando": "Morning or early afternoon; avoid summer midday hours, the roof holds the heat.",
        "tempo": "1.5 hours",
        "costo": "€14 full, €7 for ages 18-24; free on the first Sunday of the month",
        "orari": "Every day. From late March to late October 9am-7pm, last entry 6pm; from late October to late March 9am-5:30pm, last entry 4:30pm.",
        "lat": 37.36472,
        "lng": 14.33455,
        "url": "https://www.villaromanadelcasale.it",
        "consiglio": "Combine it with Enna and the Madonie: the interior changes your view of the island."
      },
      {
        "nome": "Vendicari, Zingaro and Scala dei Turchi",
        "testo": "Three stretches of wild coast: Vendicari in the southeast, with beaches and salt pans; the Zingaro reserve between Scopello and San Vito Lo Capo, with coves reachable only on foot; the Scala dei Turchi, a white marl cliff near Agrigento.",
        "come": "By car to the entrance of each. At Zingaro and Vendicari you walk; for the Scala dei Turchi you go from the Realmonte beach.",
        "quando": "Spring and early summer or September. In August they are crowded and scorching. Entry to the Zingaro is paid.",
        "tempo": "Half a day each",
        "costo": "Zingaro €5 full, €3 reduced; Scala dei Turchi about €6 in 20-minute slots, when open (2026); Vendicari free",
        "orari": "Zingaro reserve: every day 8am-4pm.",
        "lat": 38.10424,
        "lng": 12.79083,
        "url": "https://www.riservazingaro.it",
        "consiglio": "Bring water, a hat and walking shoes even for the beach: there are no kiosks along the trails."
      },
      {
        "nome": "Catania: Piazza del Duomo, Via Etnea and the Pescheria",
        "testo": "Catania's baroque centre, rebuilt in lava stone after the 1693 earthquake. In the square stands the Liotru, the black stone elephant that symbolises the city; Via Etnea runs straight up towards the volcano. Close by, the Pescheria is the most theatrical fish market on the island.",
        "come": "On foot from the station, or by Alibus from the airport in 20-30 minutes. With an hour to spare, visit the Benedictine Monastery, now part of the university.",
        "quando": "The Pescheria in the morning, until lunchtime. Via Etnea in the evening, when it fills up.",
        "tempo": "half a day",
        "costo": "square and market free",
        "lat": 37.50246,
        "lng": 15.08821,
        "consiglio": "Have pasta alla Norma for dinner: it is the city dish, named after the opera by Bellini, who was born here."
      },
      {
        "nome": "Cefalù and its Norman cathedral",
        "testo": "A fishing town under a crag, with a long beach in front of the old centre. The cathedral, built by Roger II, belongs to the Arab-Norman UNESCO site with Palermo and Monreale: its apse holds a mosaic Christ Pantocrator among the finest of the Middle Ages.",
        "come": "By train from Palermo Centrale in about an hour, then on foot from the station to the centre. Drivers use the paid car parks above the seafront.",
        "quando": "April to October to add the beach; early morning for the cathedral, before the groups.",
        "tempo": "half a day, or a full day with the beach",
        "lat": 38.03983,
        "lng": 14.02359,
        "consiglio": "If your legs allow, climb the Rocca above the town: a path of about an hour leads to the remains of the Temple of Diana and a view over the whole coast."
      }
    ],
    programmi: [
      {
        "titolo": "1 day",
        "tappe": [
          "Palermo, morning: Norman Palace and Palatine Chapel.",
          "Late morning: Cathedral and a walk toward the Quattro Canti.",
          "Lunch: street food at Ballarò.",
          "Afternoon: Monreale by bus or taxi.",
          "Evening: back to Palermo, dinner with Sicilian wine."
        ]
      },
      {
        "titolo": "2 days",
        "tappe": [
          "Day 1, Palermo: Palatine Chapel in the morning, lunch at Ballarò, Monreale in the afternoon.",
          "Day 2, Cefalù: train from Palermo Centrale, cathedral in the morning, afternoon on the beach or up the Rocca, back in the evening."
        ]
      },
      {
        "titolo": "3 days",
        "tappe": [
          "Day 1: Syracuse, Neapolis in the morning and Ortigia in the afternoon.",
          "Day 2: Val di Noto by car, with Noto, Modica and Ragusa Ibla.",
          "Day 3: Etna in the morning and Taormina in the afternoon, back to Catania."
        ]
      },
      {
        "titolo": "5 days",
        "tappe": [
          "Day 1: Palermo.",
          "Day 2: Monreale and Segesta, sleep in Trapani.",
          "Day 3: Selinunte and then toward Agrigento.",
          "Day 4: Valley of the Temples at dawn or sunset, then Piazza Armerina.",
          "Day 5: Catania and Etna."
        ]
      }
    ],
    zone: [
      {
        "nome": "Central Palermo",
        "perChi": "Those who want city, food and art",
        "testo": "Ideal base for the west. Noisy and chaotic, with excellent markets, but parking is hard: better sleep somewhere with a garage.",
        "fascia": "€70-140"
      },
      {
        "nome": "Catania",
        "perChi": "Those who arrive by plane and want Etna",
        "testo": "Base for Etna, Syracuse and Taormina. Baroque and lively, with a somewhat neglected center off the main streets. Busy evenings, movement at night too.",
        "fascia": "€60-120"
      },
      {
        "nome": "Ortigia, Syracuse",
        "perChi": "Those who want a pedestrian center and the sea",
        "testo": "A small compact island, beautiful in the evening, with a limited traffic zone. Rooms are expensive in high season and parking is off the island.",
        "fascia": "€90-180"
      },
      {
        "nome": "Ragusa Ibla and Modica",
        "perChi": "Those who want a calm base for the Baroque",
        "testo": "Calmer and cheaper than Taormina and Noto, with excellent food. You need a car and some patience with the uphill streets.",
        "fascia": "€70-130"
      }
    ],
    sapori: [
      {
        "nome": "Arancine",
        "testo": "Fried rice balls with ragù or butter and ham. In Palermo they are «arancine», feminine and round; in Catania «arancini», masculine and cone-shaped."
      },
      {
        "nome": "Pasta alla Norma",
        "testo": "Pasta with tomato, fried eggplant and salted ricotta. It is the dish of Catania."
      },
      {
        "nome": "Palermo street food",
        "testo": "Chickpea panelle, sfincione, bread with spleen. Eaten standing in the markets."
      },
      {
        "nome": "Cannoli and cassata",
        "testo": "The cannolo should be filled on the spot, with ricotta; the cassata is a ricotta and marzipan cake. Found in historic pastry shops."
      },
      {
        "nome": "Granita with brioche",
        "testo": "Granita of lemon, almond, pistachio or mulberry, with a brioche col tuppo: the summer breakfast. It is made with water, sugar and fruit, not with cream."
      },
      {
        "nome": "Pasta con le sarde and sea urchins",
        "testo": "In Palermo pasta with sardines, wild fennel and raisins; in Syracuse sea urchins in season, eaten with bread."
      }
    ],
    attenzioni: [
      "You need a car almost everywhere, but Palermo, Catania, Ortigia and Taormina have limited traffic zones with cameras: ask the hotel where to leave it and avoid fines.",
      "Extreme heat in July and August, which can exceed 40 degrees inland and at shadeless archaeological sites: water, a hat, visits at dawn or sunset.",
      "Etna: above a certain altitude a guide is mandatory and access depends on the volcano's activity and the weather. Check the park's notices before leaving.",
      "Pickpockets in the markets and the centers of Palermo and Catania: bag in front, phone in pocket.",
      "Travel times are longer than expected on inland state roads: allow extra time beyond what the map says.",
      "Tourist tax in the main cities: paid at the hotel, check the municipality's amount."
    ],
    gite: [
      {
        "nome": "Aeolian Islands (Lipari and Vulcano)",
        "distanza": "about 1 hour by hydrofoil from Milazzo",
        "come": "By car or bus to Milazzo port, then hydrofoil to Vulcano and Lipari. Sailings are frequent in summer; in winter they are few and weather-dependent.",
        "testo": "Seven volcanic islands: on Vulcano you climb the crater and try the mud baths, Lipari has its castle and archaeological museum. A day gives you a taste, but it is worth staying overnight."
      },
      {
        "nome": "Erice",
        "distanza": "15 km from Trapani, with a cable car from the lower town",
        "come": "Cable car from Trapani (when running) or by car on a road of hairpin bends.",
        "testo": "A medieval village 750 metres above Trapani, with paved lanes, the Castle of Venus and views over the salt pans and the Egadi Islands. The pastry shops sell the convent almond sweets."
      },
      {
        "nome": "Favignana and the Egadi Islands",
        "distanza": "about 30 minutes by hydrofoil from Trapani",
        "come": "Hydrofoil from Trapani; on the island you get around by rented bike.",
        "testo": "A flat island of tuff quarries and coves of very clear water, such as Cala Rossa and Bue Marino. It is at its best in May-June and September."
      },
      {
        "nome": "Alcantara Gorges",
        "distanza": "about 20 km from Taormina",
        "come": "By car or bus from Taormina and Giardini Naxos.",
        "testo": "A basalt canyon cut by the river through Etna lava flows, with prism-shaped lava columns. You walk in icy water: bring water shoes or waders."
      }
    ],
    faq: [
      {
        "domanda": "How many days do you need to visit Sicily?",
        "risposta": "For one half of the island 7-8 days, for the full loop at least 12-14. On a long weekend, choose one city, Palermo or Catania, and its day trips."
      },
      {
        "domanda": "Eastern or western Sicily?",
        "risposta": "The east for a first visit, for Etna, Syracuse, the Val di Noto baroque and Taormina, with shorter distances. The west for Palermo, Monreale, Segesta and Selinunte, with fewer tourists and lower prices."
      },
      {
        "domanda": "Do you need a car in Sicily?",
        "risposta": "Almost always: trains are slow and cover little. Without a car you can do Palermo with Monreale and Cefalù, or Catania with Syracuse and Taormina, using buses and regional trains."
      },
      {
        "domanda": "When should you go to Sicily?",
        "risposta": "May-June and September-October. July and August are scorching, above 40 degrees inland, crowded and expensive; winter is mild and fine for cities and archaeological sites."
      },
      {
        "domanda": "Do you need to book the Palatine Chapel?",
        "risposta": "It is not compulsory, but an online ticket saves queuing. Hours change with the activities of the Regional Assembly, which sits in the palace: the route including the Royal Palace is closed on Tuesday and Wednesday."
      },
      {
        "domanda": "Can you climb Etna on your own?",
        "risposta": "As far as Rifugio Sapienza and the Silvestri craters, yes, by car. Above a certain altitude a guide is compulsory, and the summit area can close without notice because of volcanic activity."
      }
    ],
    esperienzeSlugs: ['etna'],
    tripSlugs: ['sicilia-itinerario', 'sicilia-completa'],
    imageAlt: "Taormina seen from above with houses on the hillside and the Ionian Sea in the background, Sicily",
    immagine: '/images/italia/sicilia.jpg',
  },
  {
    slug: 'sardegna',
    paeseSlug: 'italia',
    ordine: 9,
    nome: "Sardinia",
    tipologia: ['isole', 'mare', 'trekking'],
    giorniConsigliati: "8-10 days",
    visitataPersonalmente: true,
    introduzione:
      "It's an island with its own language, a prehistoric civilization that left seven thousand stone towers and no other explanation of itself, and a sea that holds up against the Caribbean. And it's also, surprisingly, one of the toughest trekking destinations in Italy.",
    percheAndarci:
      "For the sea (Cala Goloritzé, Cala Mariolu, La Pelosa, the La Maddalena archipelago), and above all because the interior is an entirely different island: the Supramonte, the Gorropu gorge, the nuraghi, the Barbagia villages where Sardinian is spoken and where tourism never arrived.",
    cosaVedere: [
      "The Gulf of Orosei, with Cala Goloritzé, Cala Mariolu and Cala Luna, reachable almost only by sea or on foot",
      "The La Maddalena archipelago and Budelli with its pink beach, now protected and off-limits",
      "Su Nuraxi di Barumini, a UNESCO site, the best-preserved nuragic complex",
      "The Gorropu gorge, among the deepest in Europe, with walls up to five hundred meters",
      "The Barbagia and the Supramonte villages: Orgosolo with its murals, Oliena, Urzulei",
      "Alghero, with its Catalan imprint still in the language, and Neptune's Grotto",
      "The disused mines of the Sulcis-Iglesiente, a geomining heritage site, with Porto Flavia carved into the cliff",
      "The Piscinas dunes on the Costa Verde, among the tallest in Europe, and Carloforte where Ligurian is spoken",
    ],
    cosaFare: [
      "Trekking in the Gorropu gorge, the most impressive thing in the interior (see the dedicated experience page)",
      "Walking down to Cala Goloritzé (the only way by land; see the dedicated experience page)",
      "An inflatable-boat tour of the Gulf of Orosei, to see the coves you can't reach from land",
      "A day in the Barbagia, between Orgosolo and Oliena, to see the island away from the sea",
    ],
    doveDormire:
      "Sardinia is done with two or three bases: the northeast for La Maddalena and the Costa Smeralda, the central-east for the Gulf of Orosei and the Supramonte, the southwest for the Sulcis and the less-visited beaches. The agriturismi of the interior have value for money the coast can only dream of.",
    doveMangiare:
      "Surprisingly, Sardinian cuisine is shepherds' food more than seafood. Porceddu (roast suckling pig) on the spit, pane carasau, culurgiones (ravioli with potato, mint and pecorino, closed like an ear of wheat), malloreddus, pecorino sardo at every aging, and smoked fiore sardo. Mirto as a digestif. Cannonau is the signature wine, Vermentino di Gallura the island's only DOCG. **On the coast you eat fish at tourist prices; twenty kilometers inland you eat better and spend half.**",
    comeArrivare:
      "Flights to Cagliari, Olbia and Alghero, with fares that spike in July and August. **Car ferries from Genoa, Livorno, Civitavecchia and Naples need to be booked months ahead for summer**, and are the most sensible option for those staying more than a week.",
    comeSpostarsi:
      "**A car is a must.** The rail network is minimal and slow, buses connect the main towns but not the beaches. The interior roads of the Supramonte are narrow and winding; many coves are reached only by dirt roads or on foot.",
    periodoMigliore:
      "**May-June and September**, almost always the right answer: sea already warm, normal prices, beaches you can enjoy. July and August are packed and very expensive, with ferries sold out and coves capped. October and April are excellent for the interior and trekking, with the sea out of play.",
    costi:
      "In high season the coast has some of the highest prices in Italy, with the Costa Smeralda out of scale. **Several beaches have capped access with paid reservations** (La Pelosa, Cala Goloritzé, some coves in the Gulf of Orosei), introduced to protect them: check and book before leaving, because without it you don't get in. Rough daily budget per person, sharing a double room and with a hire car: low €70-100, mid €130-190, high over €300.",
    erroriDaEvitare: [
      "Not booking the car ferry for July and August: it sells out months ahead and prices rise drastically",
      "Showing up at a capped beach without a reservation: several coves have limited numbers and paid access, and without it you turn back",
      "Doing only the coast: the interior (Supramonte, Barbagia, Gorropu) is the part nobody expects and the most surprising",
      "Underestimating the trails: those in the Supramonte are tough, poorly marked and without water, and every year there are rescue call-outs",
      "Going in August",
      "Expecting fish as a traditional dish: Sardinian cuisine is pastoral, and the best is in the interior",
    ],
    confronti: [
      {
        titolo: "Chic Sardinia or unexplored Sardinia",
        introduzione:
          "For sixty years Sardinia has lived a double identity: on one side the coast designed in the Sixties by the Aga Khan's consortium, with the prices of a luxury capital; on the other an interior of shepherds, nuraghi and mountains where tourism never arrived. They're two different islands: you can choose, or mix them, which is the most interesting thing.",
        opzioni: [
          {
            nome: "Costa Smeralda and the northeast",
            sintesi: "Porto Cervo, Porto Rotondo, Baja Sardinia and the La Maddalena archipelago: the stretch of coast designed by the consortium in the Sixties, with architecture planned on a drawing board and the highest prices in the Mediterranean.",
            costo: "extremely high in high season, among the most expensive in Europe",
            durata: "4-5 days",
            pro: [
              "The sea is exceptional, and the northeast beaches are among the most beautiful on the island",
              "The **La Maddalena** archipelago is a national park and is toured by boat: Budelli, Spargi, Caprera",
              "International-level services and easy connections from Olbia",
              "The consortium's architecture, however artificial, is carefully studied and in places successful",
            ],
            contro: [
              "Out-of-scale prices in July and August, with restaurants and lodging of a luxury capital",
              "Lots of people and traffic on the coastal roads",
              "It's a landscape built for tourism: there's little that is Sardinian there",
              "Ferries and flights to the northeast in high season cost double",
            ],
            perChi: "Those who come for the sea and the services and accept the price, and those who want to tour La Maddalena by boat.",
          },
          {
            nome: "Interior: Barbagia, Supramonte and Ogliastra",
            sintesi: "The other Sardinia: the Supramonte villages, the nuraghi, the Gorropu gorge, the murals of Orgosolo, the shepherds' sheepfolds and a language that is a real language, not a dialect.",
            costo: "very low, with agriturismi at prices that no longer exist on the coast",
            durata: "4-6 days",
            pro: [
              "The **Gorropu gorge**, among the deepest in Europe, with walls up to five hundred meters",
              "The **nuraghi**: seven thousand dry-stone towers built between 1800 and 1100 BC by a civilization without writing, and it isn't even known with certainty what they were for. Su Nuraxi di Barumini is a UNESCO site",
              "The cuisine is pastoral more than maritime (porceddu, pane carasau, culurgiones, pecorini), and you eat better and at half the price of the coast",
              "You walk half a day without meeting anyone",
              "Tiscali, the nuragic village hidden inside a sinkhole",
            ],
            contro: [
              "Minimal tourist services and no hospitality infrastructure",
              "Narrow, slow roads, with times much longer than estimates",
              "Tough Supramonte trails, poorly marked and without water: every year there are rescue call-outs",
              "No sea within immediate reach",
            ],
            perChi: "Those who have already done the coast, those who hike, those who want to understand what Sardinia is beyond the beaches.",
          },
          {
            nome: "Southwest: Sulcis, Iglesiente and Costa Verde",
            sintesi: "The part almost nobody does: the disused mines (geomining heritage), Porto Flavia carved into the cliff, the Piscinas dunes and the beaches with nobody on them.",
            costo: "low",
            durata: "4-5 days",
            pro: [
              "Northeast-level beaches with a fraction of the people and prices",
              "Mining industrial archaeology: **Porto Flavia**, a port carved inside a cliff dropping into the sea, is one of the most impressive things on the island",
              "The **Piscinas** dunes, among the tallest in Europe, with the desert reaching the sea",
              "Sant'Antioco and San Pietro, with Carloforte where a Ligurian dialect is still spoken",
            ],
            contro: [
              "Fewer services and fewer connections: you arrive from Cagliari and need a car",
              "Some beaches are reachable only by dirt roads",
              "Less \"famous\": for some a flaw, for others the reason to go",
            ],
            perChi: "Those who want top-tier beaches without northeast prices, and those interested in industrial archaeology.",
          },
        ],
        raccomandazione:
          "The formula that pays off most is to **mix them**: four days of coast and three in the interior, which are an hour's drive apart and feel like two countries. Those who have already seen the northeast should go to the **southwest**, which has beaches of the same level, Porto Flavia and the Piscinas dunes, at a fraction of the price. And those who want to understand this island should give at least two days to the **Supramonte**: the nuraghi and Gorropu explain Sardinia far better than any stretch of coast.",
      },
    ],
    miaEsperienza:
      "Sardinia has a perception problem: you associate it with the sea, and the sea is among the most beautiful in the Mediterranean (Cala Goloritzé, with that limestone pinnacle and transparent water, holds up against any comparison). But the surprise lies twenty kilometers from the coast, in the interior, where a fraction of the people arrive. The Gorropu gorge is a fissure between walls that reach five hundred meters, where you walk on boulders as big as cars with a strip of sky above: it looks like an American canyon and it's in the Barbagia. And the nuraghi are the strangest thing in Italy: seven thousand dry-stone towers built between 1800 and 1100 BC by a civilization we know almost nothing about, without writing, and it isn't even clear with certainty what those towers were for. At Barumini you go inside and climb internal stairs in the thickness of the wall. Then there's a practical thing to know: the most beautiful coves have been capped precisely because they were being destroyed, and today without a reservation you don't get in.",
    luoghi: [
      {
        "nome": "Cala Goloritzé",
        "testo": "A small cove of white pebbles under a 143-meter limestone pinnacle, in the Gulf of Orosei, with clear water. It stands up to any Caribbean comparison. Access is regulated to protect it.",
        "come": "On foot from the Golgo plateau, at Baunei, along a trail down through the scrub. Boats can approach, but landing is restricted. Booking is required.",
        "quando": "Early morning, when you walk in the cool and the cove is still empty. May-June and September. Book before leaving: the number of daily accesses is limited.",
        "tempo": "3-4 hours for the descent, a swim and the climb back",
        "costo": "contribution of about €7 per person, parking included, booking required (2026)",
        "lat": 40.10807,
        "lng": 9.6896,
        "consiglio": "Hiking shoes and a liter and a half of water each: the climb back on a summer afternoon is hard."
      },
      {
        "nome": "Gulf of Orosei by boat: Cala Mariolu and Cala Luna",
        "testo": "A series of coves under the cliff, reachable almost only by sea: Cala Luna with its caves, Cala Mariolu with pink and white pebbles, Cala Sisine. From the sea you see a stretch of coast that you cannot see from land.",
        "come": "Rubber boat or boat from Cala Gonone, leaving from the port. The captain decides the route and stops. Book ahead in summer.",
        "quando": "Morning, with calm seas. Trips run from May to October. The water is clearer before noon.",
        "tempo": "A full day",
        "lat": 40.12333,
        "lng": 9.67639,
        "consiglio": "Book a small rubber boat to land in the narrowest coves, where the big boats cannot reach."
      },
      {
        "nome": "La Maddalena archipelago",
        "testo": "A group of islands of pink granite and green water in the northeast: La Maddalena, Caprera with Garibaldi's house, Spargi, Santa Maria. Budelli and the pink beach are now protected and off limits.",
        "come": "Ferry from Palau to La Maddalena, also with the car, a short crossing. For the other islands you need boats or dinghies.",
        "quando": "June and September. In August it is very crowded and boats are scarce.",
        "tempo": "A full day",
        "lat": 41.21424,
        "lng": 9.40833,
        "consiglio": "Book the boat trip early: August spots go fast."
      },
      {
        "nome": "La Pelosa, Stintino",
        "testo": "A beach of white sand and shallow water, facing the Aragonese tower and Piana island. It is among the most photographed in Italy. To protect it, from 15 May to 15 October 2026 entry is by booking only: 1,500 places a day, €3.50 per person (2026), free under 12, checks from 8:00 to 18:00.",
        "come": "By car to Stintino, in the northwest, then on foot from the car parks. Book on the official site spiaggialapelosa.it, up to 4 people per booking: 1,000 of the places open two days before, at 9:00.",
        "quando": "Early morning. June and September, avoiding July and August. With the mistral the sea is rough and the beach partly closed.",
        "tempo": "Half a day",
        "lat": 40.96528,
        "lng": 8.20966,
        "consiglio": "Check the access rules a few days ahead and bring a mat for the sand."
      },
      {
        "nome": "Gorropu Gorge",
        "testo": "A cleft carved by the Rio Flumineddu between limestone walls up to 500 meters high, in the Supramonte. You walk on boulders as big as cars, with a strip of sky overhead. It looks like an American canyon and it is in Barbagia.",
        "come": "By car from Dorgali or Urzulei to Sa Barva, then a long trail to the gorge entrance, with a river crossing. Access may have rules and a ticket: check beforehand.",
        "quando": "Spring and autumn. In summer it is hot and the gorge fills up. After heavy rain the stream can block the way.",
        "tempo": "Half a day, a full day for the long trek",
        "costo": "paid entry to the gorge",
        "lat": 40.21132,
        "lng": 9.51796,
        "consiglio": "Learn the access rules and consider a guide: the trail disappears in the riverbed."
      },
      {
        "nome": "Su Nuraxi di Barumini",
        "testo": "The best-preserved nuragic complex on the island, UNESCO-listed: a Bronze Age central tower surrounded by bastions and a stone village. At Barumini you go inside and climb stairs built into the thickness of the wall.",
        "come": "By car from Cagliari; by train then bus, with limited connections. The visit is guided, with a guide taking the group through the rooms.",
        "quando": "Morning or late afternoon. Hours vary with the season: check the Foundation's site before going.",
        "tempo": "1.5 hours",
        "orari": "Open every day of the year with continuous hours; guided tours only, leaving every 30 minutes and lasting about an hour. One ticket also covers Casa Zapata and the Centro Giovanni Lilliu.",
        "lat": 39.70587,
        "lng": 8.99089,
        "url": "https://www.fondazionebarumini.it/",
        "consiglio": "A nuraghe looks like a pile of stones until you go in: the internal stairs explain how it was built."
      },
      {
        "nome": "Cagliari: Castello and the Bastion of Saint Remy",
        "testo": "Cagliari's upper quarter, enclosed by Pisan walls with the towers of San Pancrazio and the Elephant, the cathedral and narrow lanes. From the Bastion of Saint Remy, a large Art Nouveau terrace, you look over the port, the gulf and the lagoon. In the Cittadella dei Musei is the National Archaeological Museum with the giants of Mont'e Prama.",
        "come": "On foot uphill from the centre or with the city's public lifts.",
        "quando": "Late afternoon for the light on the gulf; the museum in the morning.",
        "tempo": "half a day",
        "costo": "quarter free, museum ticketed",
        "orari": "National Archaeological Museum 8:30am-7:30pm, closed Tuesdays.",
        "lat": 39.21625,
        "lng": 9.11639,
        "consiglio": "At sunset you can see the flamingos of the Molentargius lagoon, a few minutes from the centre."
      },
      {
        "nome": "Alghero and Neptune's Grotto",
        "testo": "Alghero has a Catalan-style centre, with sea bastions and the language still spoken. At nearby Capo Caccia, Neptune's Grotto is a large cave with stalactites and an inner lake.",
        "come": "Alghero by plane or car. For the grotto: a boat from Alghero's port or on foot down the Escala del Cabirol, the long staircase cut into the cliff.",
        "quando": "Morning. The boat does not sail in rough seas. The sunset over Alghero's ramparts is lovely.",
        "tempo": "Half a day for the grotto, a full day with Alghero",
        "costo": "Neptune's Grotto €18 full price (2026); the boat is paid separately",
        "orari": "Daily: Easter to end of September 9am-7pm, until 24 October 9am-5pm, then 10am-3pm. From 12 November to Easter 10am-3pm, closed Thursdays and 25 December. Times refer to the last tour.",
        "lat": 40.56485,
        "lng": 8.16014,
        "url": "https://www.alghero-turismo.it/grotta-di-nettuno",
        "consiglio": "Choose the stairs or the boat according to the sea: if it is rough the grotto may be closed."
      },
      {
        "nome": "Orgosolo and Oliena, Barbagia",
        "testo": "Orgosolo is famous for the political murals on its houses, painted from the 1960s on: peasant struggles, wars, rights. Oliena lies at the foot of the Supramonte, with Cannonau vineyards and a view of Monte Corrasi.",
        "come": "By car from Nuoro, which is close to both. You walk around the villages; the murals are all on the street.",
        "quando": "Morning or late afternoon. In autumn, with Autunno in Barbagia, the villages open houses and workshops to visitors.",
        "tempo": "Half a day each",
        "costo": "free",
        "lat": 40.20471,
        "lng": 9.35263,
        "consiglio": "Respect the people who live in the painted houses: ask before photographing portraits."
      },
      {
        "nome": "Porto Flavia and the Piscinas dunes",
        "testo": "In the Sulcis-Iglesiente, the disused mines form a geo-mining landscape. Porto Flavia is a port dug into the Masua cliff to load minerals onto ships. At Piscinas, on the Costa Verde, the dunes are among the highest in Europe.",
        "come": "By car from Iglesias: Masua is close, Piscinas farther, with a dirt stretch. For Porto Flavia, check beforehand how visits work.",
        "quando": "Spring and autumn. In summer the dunes are scorching.",
        "tempo": "Half a day each",
        "orari": "Porto Flavia by booking only, accompanied, at set times.",
        "lat": 39.33618,
        "lng": 8.40793,
        "consiglio": "Visit the dunes at the end of the day, when the sand has lost its heat."
      },
      {
        "nome": "Tharros and the Sinis peninsula",
        "testo": "The ruins of a Phoenician and later Roman city on the tip of the Sinis, with columns still standing in front of the sea and the Spanish tower of San Giovanni. Around it lie lagoons with flamingos and the quartz beaches of Is Arutas and Mari Ermi. The Cabras museum displays the Mont'e Prama giants found nearby.",
        "come": "By car from Oristano or Cabras, about half an hour. Ticket for the archaeological area, separate one for the Cabras museum.",
        "quando": "Early morning or late afternoon; in summer there's no shade at midday.",
        "tempo": "half a day with the museum",
        "lat": 39.87344,
        "lng": 8.44102,
        "consiglio": "At Is Arutas it's forbidden to collect or take away the quartz grains: you risk a fine."
      },
      {
        "nome": "Capo Testa and Valle della Luna",
        "testo": "A granite headland at the northern tip, joined to the mainland by a thin isthmus, with rocks shaped by the wind into odd forms and coves between the boulders. The Valle della Luna is a granite hollow on the west side with small beaches. Across the water, on clear days, you can see Corsica.",
        "come": "About ten minutes by car from Santa Teresa Gallura; paid parking in summer. Valle della Luna is about half an hour's walk along a path.",
        "quando": "Sunset, from the lighthouse.",
        "tempo": "half a day",
        "lat": 41.2406,
        "lng": 9.1481,
        "consiglio": "Closed shoes: among the granite you walk on bare rock."
      },
      {
        "nome": "Bosa",
        "testo": "A town of coloured houses on the bank of the Temo, the island's only navigable river, below the Malaspina castle. The old tanneries by the river and the lanes of Sa Costa take a couple of hours. Malvasia di Bosa wine is made here.",
        "come": "By car from Alghero along the coast road, about an hour, one of the island's finest coastal drives.",
        "quando": "Afternoon, with the light on the houses seen from the bridge.",
        "tempo": "2-3 hours",
        "lat": 40.29896,
        "lng": 8.49779
      },
      {
        "nome": "Nuraghe Santu Antine",
        "testo": "One of the largest and best-preserved nuraghi, in the Logudoro valley of the nuraghi, with a central tower and three towers joined by a bastion. You climb the internal stairs within the walls up to the first floor.",
        "come": "By car on the SS131 between Sassari and Macomer, exit for Torralba.",
        "quando": "On the transfer between north and centre, morning or late afternoon.",
        "tempo": "1 hour",
        "lat": 40.48654,
        "lng": 8.76982,
        "consiglio": "A stop worth the detour for those not going as far as Barumini."
      }
    ],
    programmi: [
      {
        "titolo": "3 days",
        "tappe": [
          "Day 1: Cala Gonone, rubber-boat trip in the Gulf of Orosei.",
          "Day 2: Gorropu Gorge in the morning, Oliena and Orgosolo in the afternoon.",
          "Day 3: Cala Goloritzé on foot from the Golgo, booked."
        ]
      },
      {
        "titolo": "5 days",
        "tappe": [
          "Day 1: arrive in Olbia, ferry from Palau to La Maddalena and a boat trip.",
          "Day 2: from Palau toward Alghero along the coast.",
          "Day 3: Alghero, ramparts and Neptune's Grotto.",
          "Day 4: La Pelosa at Stintino, then toward the center of the island.",
          "Day 5: Su Nuraxi di Barumini and back to Cagliari."
        ]
      },
      {
        "titolo": "7 days",
        "tappe": [
          "Day 1: Cagliari and Su Nuraxi di Barumini.",
          "Day 2: Barbagia, Oliena and Orgosolo.",
          "Day 3: Gorropu.",
          "Day 4: Gulf of Orosei by boat.",
          "Day 5: Cala Goloritzé.",
          "Day 6: Alghero and Neptune's Grotto.",
          "Day 7: Stintino and La Pelosa, flight from Alghero."
        ]
      }
    ],
    zone: [
      {
        "nome": "Northeast: Palau and La Maddalena",
        "perChi": "Those who want sea and the archipelago",
        "testo": "Base for the islands and the beaches of Gallura. The Costa Smeralda is close and expensive. Frequent ferries to La Maddalena. Very crowded in high season.",
        "fascia": "€120-250"
      },
      {
        "nome": "Center-east: Cala Gonone, Dorgali, Baunei",
        "perChi": "Those who want coves and trekking",
        "testo": "Base for the Gulf of Orosei, Gorropu and Goloritzé. Long, winding roads; the inland villages have agriturismi with excellent value.",
        "fascia": "€90-170"
      },
      {
        "nome": "Northwest: Alghero and Stintino",
        "perChi": "Those who want a town and beaches",
        "testo": "Alghero has a lively centre and the airport; Stintino, near La Pelosa, is a drive away. With the mistral the sea changes from one side to the other.",
        "fascia": "€90-170"
      },
      {
        "nome": "Southwest: Sulcis and Costa Verde",
        "perChi": "Those looking for less-visited beaches",
        "testo": "Almost empty beaches and dunes, mines, Carloforte. Farther from everything, you need a car and a few extra days.",
        "fascia": "€70-130"
      }
    ],
    sapori: [
      {
        "nome": "Porceddu",
        "testo": "Roast suckling pig on the spit, with crisp skin and a scent of myrtle. It is the dish of feasts and agriturismo lunches."
      },
      {
        "nome": "Culurgiones",
        "testo": "Ogliastra ravioli with potato, mint and pecorino, sealed in a wheat-ear pattern. Dressed with tomato sauce."
      },
      {
        "nome": "Pane carasau",
        "testo": "Thin, crisp shepherd's bread, eaten with oil or as the base of «pane guttiau»."
      },
      {
        "nome": "Pecorino sardo and fiore sardo",
        "testo": "Sheep's cheeses at every stage of aging, the fiore sardo also smoked. Buy them from the producers."
      },
      {
        "nome": "Cannonau and Vermentino",
        "testo": "Cannonau is the signature red, from the vineyards of Oliena and Jerzu. Vermentino di Gallura is the island's only DOCG."
      },
      {
        "nome": "Mirto",
        "testo": "The berry liqueur, drunk cold at the end of a meal. The home-made kind is sweeter."
      }
    ],
    attenzioni: [
      "Some beaches and coves have regulated access, sometimes with booking (for example La Pelosa, booking from 15 May to 15 October and €3.50 in 2026, and Cala Goloritzé): check the season's rules before going.",
      "Taking away sand, pebbles and shells is forbidden: fines are heavy and there are checks at ports and airports.",
      "Car ferries for summer are booked months ahead and prices rise in July and August.",
      "Treks such as Gorropu and Goloritzé: it is hot in summer, you need plenty of water, proper shoes, and after storms the streams can block the way.",
      "Summer fires: open flames and barbecues are banned in the scrub, and roads can close. Respect the municipalities' bans.",
      "Narrow, winding inland roads with sheep and blind bends: allow more time than your navigator suggests and fill up before entering the Supramonte."
    ],
    gite: [
      {
        "nome": "Carloforte, San Pietro island",
        "distanza": "30-40 minutes by ferry",
        "come": "Ferries from Portovesme (about 40 minutes) or Calasetta (about half an hour); with a car, book ahead in summer.",
        "testo": "The town where Ligurian is spoken, with coloured houses and green shutters, basalt columns, Cala Fico and saltpans with flamingos. It can be toured in a day by car or scooter."
      },
      {
        "nome": "Nora and Chia",
        "distanza": "about 45 minutes from Cagliari",
        "come": "By car towards Pula; Nora to Chia about 20 minutes.",
        "testo": "The Phoenician-Roman city of Nora, with its theatre and mosaics by the sea, and then the dunes and beaches of Chia and Tuerredda. In high season Tuerredda requires booking and paid parking."
      },
      {
        "nome": "Asinara island",
        "distanza": "by boat from Stintino",
        "come": "Boats and licensed operators from Stintino or Porto Torres; on the island you get around by tourist train, bike, 4x4 or on foot.",
        "testo": "A national park on an island that was a penal colony for a century, with white donkeys, coves and the old prison outposts. It's a day trip."
      }
    ],
    faq: [
      {
        "domanda": "How many days do you need for Sardinia?",
        "risposta": "A week to do one part of the island well, eight to ten days to combine coast and interior. With less time, choose between north, east and south."
      },
      {
        "domanda": "North or south of Sardinia?",
        "risposta": "The north-east has La Maddalena and the Costa Smeralda, the priciest. The east, with the Gulf of Orosei and the Supramonte, mixes sea and hiking. The south-west is the least visited and cheapest."
      },
      {
        "domanda": "Do you need a car in Sardinia?",
        "risposta": "Yes: public transport links the towns but not the beaches and inland villages. In summer, book a hire car early or bring your own by ferry."
      },
      {
        "domanda": "Which beaches have capped numbers?",
        "risposta": "Among the best known: La Pelosa, Cala Goloritzé, Cala Brandinchi, Lu Impostu and Tuerredda in high season, with booking and often paid parking. The rules change every year: check the municipalities' websites before you go."
      },
      {
        "domanda": "How do you get to Cala Goloritzé?",
        "risposta": "On foot from the Golgo plateau above Baunei: about an hour and a quarter down and longer back up, with booking. By boat you can get close, but not land on the beach."
      },
      {
        "domanda": "When is the best time for Sardinia?",
        "risposta": "June and September: warm sea, fewer people and lower prices than July and August. Spring and autumn are right for hiking inland."
      }
    ],
    esperienzeSlugs: ['gorropu', 'cala-goloritze'],
    tripSlugs: ['sardegna-due-anime'],
    imageAlt: "The Costa Smeralda seen from above with Mediterranean scrub, inlets and islands in the background, Sardinia",
    immagine: '/images/italia/sardegna.jpg',
  },
  {
    slug: 'isole-minori',
    paeseSlug: 'italia',
    ordine: 10,
    nome: "The Smaller Islands",
    tipologia: ['isole', 'mare', 'natura'],
    giorniConsigliati: "4-7 days per archipelago",
    visitataPersonalmente: true,
    introduzione:
      "Besides the two big ones, Italy has some sixty inhabited islands spread over eight archipelagos, and each is a world of its own: active volcanoes in the Aeolians, black rock and bush-trained vines in Pantelleria, tuff and caves in the Pontine Islands, the seabed of the Tremiti in the only marine park of the Adriatic.",
    percheAndarci:
      "They've kept a scale the mainland coast has lost: you get around on foot or by boat, few people live there in low season and several are still car-free. Each has a character all its own, and choosing them at random is the best way to end up in the wrong place.",
    cosaVedere: [
      "Stromboli, with the eruption visible from the sea or from the viewing point, and the Sciara del Fuoco",
      "Salina, Filicudi and Alicudi, the Aeolians that aren't Lipari and Panarea",
      "Pantelleria, with the dammusi, the Pantesco gardens and Lake Specchio di Venere",
      "Capri with the Faraglioni and the Blue Grotto, Ischia with its natural hot springs, Procida with Marina Corricella",
      "Ponza and Palmarola, with colored tuff and sea caves",
      "The Tremiti, the only archipelago in the Adriatic, with the seabed of the protected marine area",
      "Elba and the Tuscan Archipelago, the largest marine park in Europe",
      "Lampedusa with the Spiaggia dei Conigli, and Favignana with the tuff quarries and the tonnara",
    ],
    cosaFare: [
      "Climbing to see Stromboli's activity, with a guide mandatory beyond a certain altitude",
      "Diving or snorkeling at the Tremiti and Ustica, the first marine protected area established in Italy",
      "A night swim in Lake Specchio di Venere in Pantelleria, with the thermal mud",
      "Going around an island by boat, which on the smaller islands is almost always the best way to see it",
    ],
    doveDormire:
      "On the smaller islands the supply is necessarily limited and sells out in high season: you book months ahead for July and August. The dammusi in Pantelleria, the Aeolian houses in Salina and the alberghi diffusi (scattered hotels) are the formulas most in keeping with the places.",
    doveMangiare:
      "Each archipelago has its own identity: capers, malvasia and blue fish in the Aeolians; capers, passito and Pantesco pesto in Pantelleria; rabbit alla ischitana on Ischia, a land dish on an island; fish and tuna in all its preserves on Favignana. The general rule is that on the smaller islands **fish is expensive and land cooking is cheap and often better**.",
    comeArrivare:
      "Ferries and hydrofoils from mainland ports, with **frequencies that collapse in low season** and runs that get canceled in rough seas: it's the variable that conditions everything. Pantelleria and Lampedusa have airports; Elba does too, but with few connections. For the Aeolian Islands fly to Catania and continue by bus to Milazzo; for the Egadi go to Trapani; for Capri, Ischia and Procida to Naples; for Ponza to Anzio, Formia or Terracina.",
    comeSpostarsi:
      "On foot, by scooter, by boat. **Several islands limit or ban cars from landing in summer** and on some (Panarea, Alicudi, Filicudi) there are almost no cars. Bringing your own vehicle is almost always pointless and often impossible.",
    periodoMigliore:
      "June and September are the ideal window: warm sea, full connections, prices not yet out of scale. **July and August are to be avoided** everywhere on the smaller islands: supply is saturated, prices multiply and already-small places fill up. From November to March many islands almost completely shut down, with reduced ferries and closed lodgings.",
    costi:
      "Ferries weigh more than you'd think, and with a car in tow they double. In high season, lodging on the best-known islands (Capri, Panarea, Ponza) reaches the prices of a European capital. Budget: about €70-90 a day per person with a simple B&B in a double room, trattoria meals and ferries. Mid-range: €130-180 with a hotel, a boat trip and fish dinners. High: over €300 with a boutique hotel in Capri, Panarea or Ponza in high season.",
    erroriDaEvitare: [
      "Planning tight ferry connections: **in rough seas runs get canceled**, and being stuck an extra day is the rule",
      "Choosing the island by reputation instead of character: Capri and Panarea in August are glamorous and extremely crowded, and anyone looking for peace has the wrong address",
      "Bringing the car: almost always useless, often banned, always expensive",
      "Going in low season without checking what's open: from November to March several islands have two restaurants and a ferry now and then",
      "Underestimating water: many smaller islands have water problems and water arrives by tanker ship, so it must be used without waste",
    ],
    confronti: [
      {
        titolo: "Which Italian archipelago to choose",
        introduzione:
          "Italy's smaller islands are often treated as a single block, while in geology, character, prices and crowds they're separate worlds. Here's how they break down.",
        opzioni: [
          {
            nome: "Aeolian Islands (Sicily)",
            sintesi: "Seven volcanic islands north of Sicily, a UNESCO site, with two active volcanoes: Stromboli, which erupts continuously, and Vulcano.",
            costo: "medium-high, with Panarea out of scale and Alicudi and Filicudi very cheap",
            durata: "5-7 days to do at least three",
            pro: [
              "Two active volcanoes: Stromboli is one of the few in the world in permanent eruption and can be seen from the sea at night",
              "The seven islands are very different from one another: you can go from glamorous Panarea to Alicudi, where there are no roads and you get around on foot or with mules",
              "Frequent inter-island connections in high season",
              "Capers, malvasia and a strong island cuisine",
            ],
            contro: [
              "Extremely crowded in July and August, with Panarea and Lipari saturated",
              "Connections depend on the sea: with a libeccio wind you stay put",
              "In winter life shrinks to the minimum",
            ],
            perChi: "Those who want volcanoes and variety, and those willing to move between several islands in one trip.",
          },
          {
            nome: "Pantelleria",
            sintesi: "A volcanic island closer to Africa than to Sicily, with no sand beaches, with lava-stone dammusi and bush-trained vines recognized as UNESCO intangible heritage.",
            costo: "medium-high, but without mass tourism",
            durata: "5-7 days",
            pro: [
              "It looks like no other Italian island: black rock, constant wind, terraces and Pantesco gardens (the circular walls that protect a single tree)",
              "Lake Specchio di Venere, with thermal mud, and the natural steam caves",
              "Passito and capers of the highest level",
              "Less mass tourism, with a clientele that comes back",
            ],
            contro: [
              "No sand beaches: you enter the water from the rocks, and it's not for everyone",
              "Wind is a constant and can be strong",
              "You need a car, and connections from the mainland are less frequent",
            ],
            perChi: "Those seeking an island of character rather than beaches, and those who love wine.",
          },
          {
            nome: "Gulf of Naples: Capri, Ischia, Procida",
            sintesi: "Three islands very close to one another and completely different: Capri vertical and glamorous, Ischia thermal and large, Procida small and colorful.",
            costo: "from very high (Capri) to moderate (Procida)",
            durata: "3-5 days",
            pro: [
              "Accessibility: you reach them in under an hour from Naples, even as a day trip",
              "Ischia has natural hot springs, with sources already used by the Greeks",
              "Procida has remained a fishing village and is the least touristy of the three",
              "Capri off-season, without the day-trippers, is a different island",
            ],
            contro: [
              "Capri in high season is unlivable and very expensive: tens of thousands of day visitors arrive",
              "Ischia is large and partly heavily built up",
              "Little sense of a remote island: they're in sight of the mainland",
            ],
            perChi: "Those already in Naples, those with few days, those looking for hot springs (Ischia).",
          },
          {
            nome: "Pontine Islands: Ponza and Palmarola",
            sintesi: "Islands of colored tuff halfway between Rome and Naples, with cliffs, sea caves and a sea that competes with the best of the Tyrrhenian.",
            costo: "high in high season, above all because of the Roman crowds that fill them",
            durata: "4-5 days",
            pro: [
              "The yellow and red tuff creates a unique coastline, with caves and natural arches",
              "Palmarola, uninhabited, is considered by many the most beautiful island in the Tyrrhenian",
              "Very close to Rome: you can reach them in a day",
            ],
            contro: [
              "In August they're Rome's seaside, and you feel it: extremely crowded and expensive",
              "Limited services and few lodgings",
              "Off-season connections shrink a lot",
            ],
            perChi: "Those coming from central Italy who want an exceptional sea without going to Sicily.",
          },
          {
            nome: "Tremiti and the Tuscan Archipelago",
            sintesi: "The Tremiti, the only archipelago in the Adriatic and a protected marine area; the Tuscan Archipelago with Elba, the largest marine park in Europe.",
            costo: "medium, quite a bit lower than the southern Tyrrhenian",
            durata: "3-5 days",
            pro: [
              "The Tremiti have the best seabed in the Adriatic and are tiny: you get around on foot",
              "Elba combines sea, mountains (Monte Capanne), Napoleonic history and mines",
              "More moderate prices and mostly Italian tourism",
              "Great for diving and snorkeling",
            ],
            contro: [
              "Sea less spectacular than the southern Tyrrhenian",
              "The Tremiti in August are tiny and crowded",
              "Elba is large and partly heavily built up",
            ],
            perChi: "Those coming from the center-north, divers, families, those who want to spend less.",
          },
        ],
        raccomandazione:
          "For variety and character, **the Aeolians** remain the strongest choice, as long as you go in June or September and include at least one smaller island like Salina or Filicudi. **Pantelleria** if you're after an island that looks like nothing else and don't need sand. **Procida** if you're in Naples and short on time. And one rule applies to all: in August, on Italy's smaller islands, you pay triple to be among triple the people.",
      },
    ],
    miaEsperienza:
      "On the smaller islands, going in June or in August means finding two different places: they're small, with a finite number of beds, restaurants and boats, and when the August load arrives they stop working the way they do the rest of the year. Of them all, the strongest memory is Stromboli seen from the sea at night: you sit on a boat with the engine off in front of the Sciara del Fuoco, in the dark, and every few minutes the crater spits incandescent material that rolls down the slope to the water. No special effects: it's a volcano doing what it has done for millennia, with an inhabited village below. The other surprise is Pantelleria, the Italian anti-island: no sand, wind always, black rock, and a viticulture in which the vines are grown in pits dug into the ground to protect them from the wind, a technique declared intangible heritage by UNESCO. You go there to understand what it means to grow something in a hostile place.",
    luoghi: [
      {
        "nome": "Stromboli",
        "testo": "A volcano island with near-continuous eruptions from the crater, visible every few minutes. Below the Sciara del Fuoco sits the village, with few inhabitants. The strongest memory for me was seeing it from the sea at night, engine off in front of the Sciara, as the crater throws incandescent material down to the water.",
        "come": "Hydrofoil from Milazzo or from Lipari and the other Aeolian islands. On the island you walk and use Ape taxis. Above the free altitude you need authorised volcano guides.",
        "quando": "The climb is governed by ordinances that change with the volcano's activity: the maximum altitude, access to the summit and the guide requirement should be checked with the Comune di Lipari or the authorised guides before booking. June and September, with calm seas, for boat trips.",
        "tempo": "1 full day, better one night",
        "costo": "Trips with an authorised guide from about €30 per person; the boat trip below the Sciara is paid separately",
        "orari": "Under the 2025 ordinance you can climb alone up to 290 metres and with a guide up to 400: the limit changes with the volcano's activity, so check the one in force",
        "lat": 38.7939,
        "lng": 15.2111,
        "consiglio": "In the evening have dinner on Stromboli and go out by boat in the dark: you do not need the summit to see the explosions. Headlamp, hiking shoes and a sweater even in September."
      },
      {
        "nome": "Salina",
        "testo": "The second largest of the Aeolian Islands, two twin volcanic cones covered in green, with malvasia vineyards and capers. It has villages like Malfa and Pollara, where 'Il postino' was filmed, and trails on Monte Fossa delle Felci.",
        "come": "Hydrofoil from Milazzo or Lipari; in high season landings at Santa Marina and Rinella. On the island there are few buses and a scooter is best.",
        "quando": "June and September. In summer the sunset from Pollara is crowded; better early morning.",
        "tempo": "1-2 days",
        "lat": 38.559,
        "lng": 14.8359,
        "consiglio": "Try the sunset from Pollara and the malvasia passito at a winery. In August connections are full."
      },
      {
        "nome": "Lago Specchio di Venere, Pantelleria",
        "testo": "A thermal lake in the crater of an extinct volcano, with warm water on the shore and mud used for baths. From above it is heart-shaped, just above the road to Bukkuram. Pantelleria is closer to Africa than to Sicily: black rock, wind and bush vines grown in pits dug in the ground, a technique recognized by UNESCO.",
        "come": "You need a car or scooter from Pantelleria town. You get there by flight from Trapani, Palermo and Catania, or by sea from Trapani by ferry or hydrofoil; in rough seas sailings are cancelled.",
        "quando": "Spring and autumn for walking, June and September for swimming. The island is very windy. The mud and swim in the lake are nicer in the morning.",
        "tempo": "2-3 hours",
        "costo": "Free entry",
        "url": "https://www.parconazionalepantelleria.it/",
        "lat": 36.8158,
        "lng": 11.9862,
        "consiglio": "If you do the mud bath, take off jewelry and rinse in the lake before leaving. Bring rock shoes: there are no sand beaches."
      },
      {
        "nome": "Dammusi, Pantelleria gardens and Montagna Grande",
        "testo": "Dammusi are domed lava-stone houses built to resist wind and heat. Pantelleria gardens are circular stone walls protecting a single citrus tree. Montagna Grande is the island's peak, with trails in the woods.",
        "come": "Inland roads to drive by car or scooter. Trails start from the road to Montagna Grande.",
        "quando": "Spring and autumn. Summer is scorching by day and sirocco days make trails difficult.",
        "tempo": "half a day",
        "url": "https://www.parconazionalepantelleria.it/",
        "lat": 36.7807,
        "lng": 12.005,
        "consiglio": "The local wineries do passito tastings: book. Bush vines are seen mostly in the south."
      },
      {
        "nome": "Capri: Faraglioni and the Blue Grotto",
        "testo": "The three Faraglioni are rocks over 100 meters high to the south-east, best seen from a boat. The Blue Grotto is visited in small rowing boats from Marina Grande but stays closed in rough seas. In summer Capri is overrun by day-trippers.",
        "come": "Hydrofoil or ferry from Naples and Sorrento. On the island you use buses and the funicular, then walk.",
        "quando": "May, June and September; off season Capri is another island. The Blue Grotto can be visited in calm seas, early morning.",
        "tempo": "1 day, better 2 with a night",
        "costo": "Hydrofoil from Naples over €25 each way. Blue Grotto about €18-19 between rowing boat and ticket, plus the boat transfer from Marina Grande",
        "lat": 40.5419,
        "lng": 14.2531,
        "consiglio": "To escape the crowd, go around the island by boat early in the morning and then go up to Anacapri. In the afternoon the Faraglioni are better in backlight."
      },
      {
        "nome": "Procida: Marina Corricella and Terra Murata",
        "testo": "The smallest and least expensive of the three islands in the Gulf of Naples. Marina Corricella is a fishermen's harbor with painted houses, Terra Murata the upper village with the abbey of San Michele Arcangelo.",
        "come": "Ferry or hydrofoil from Naples (Molo Beverello and Calata Porta di Massa) or Pozzuoli. On the island you walk and minibuses run.",
        "quando": "All year, but from May to September. In July and August day boats bring many people.",
        "tempo": "1 day",
        "lat": 40.7583,
        "lng": 14.0167,
        "consiglio": "Go down to Corricella by the stairway and eat in one of the places on the quay."
      },
      {
        "nome": "Ponza and Palmarola",
        "testo": "Ponza is an island of yellow tuff, with caves and coves. Palmarola, uninhabited, has cliffs and natural arches, and is reached by fishermen's boats from Ponza. The sea is among the clearest of the Tyrrhenian.",
        "come": "Ferry or hydrofoil from Anzio, Formia or Terracina. On the island you walk or take the bus; boat trips are booked at the harbour.",
        "quando": "June and September. In August Ponza fills up with the Rome crowd.",
        "tempo": "1-2 days",
        "lat": 40.9075,
        "lng": 12.9525,
        "consiglio": "The boat tour is the best way: leave early and stop for a swim at Palmarola. Chiaia di Luna is often closed because of landslide risk."
      },
      {
        "nome": "Tremiti Islands",
        "testo": "Italy's only archipelago in the Adriatic, with San Domino and San Nicola and a marine protected area. San Domino has pine woods, coves and caves. San Nicola has the fortified abbey with a 360-degree view.",
        "come": "Ferries and hydrofoils from Termoli, Vieste, Peschici, Rodi Garganico and Ortona; from Termoli the crossing is the shortest.",
        "quando": "June and September. In winter connections are reduced.",
        "tempo": "1-2 days",
        "lat": 42.1167,
        "lng": 15.5,
        "consiglio": "Snorkel with a local operator: the area is protected and boat access is regulated."
      },
      {
        "nome": "Favignana",
        "testo": "An island of the Egadi, flat in the east, with tuff quarries and the large former Florio plant for processing tuna. The island has turquoise sea at Cala Rossa and Lido Burrone.",
        "come": "Hydrofoil from Trapani or Marsala. On the island you rent a bike: distances are short.",
        "quando": "May, June and September. Early in the morning the coves are empty.",
        "tempo": "1 day",
        "costo": "Hydrofoil from Trapani from about €12 each way, more in high season",
        "lat": 37.9253,
        "lng": 12.3289,
        "consiglio": "Bike tour of the quarries, then a tuna dinner. Book the bike in high season."
      },
      {
        "nome": "Ischia and its thermal parks",
        "testo": "The largest island in the Bay of Naples, volcanic, with hot springs used since antiquity and thermal parks with open-air pools. The Aragonese Castle stands on an islet linked by a bridge; in Forio are the La Mortella Gardens.",
        "come": "Ferry or hydrofoil from Naples or Pozzuoli. On the island, local buses and taxis.",
        "quando": "April to October, when the thermal parks are open.",
        "tempo": "2-3 days",
        "costo": "Thermal parks with day tickets, about €50 at the Giardini Poseidon in 2026; La Mortella Gardens about €15",
        "orari": "La Mortella Gardens from early April to early November, Tuesday, Thursday, Saturday and Sunday, 9am-7pm",
        "lat": 40.7312,
        "lng": 13.8957,
        "consiglio": "Swimsuit, flip-flops and towel for the baths; for Sorgeto, the bay with hot water in the sea, there are over two hundred steps."
      },
      {
        "nome": "Elba",
        "testo": "The largest island of the Tuscan Archipelago, with sandy and pebble beaches, Monte Capanne and iron mines. In Portoferraio is the Villa dei Mulini, where Napoleon lived during his exile.",
        "come": "Ferry from Piombino, about an hour's crossing, with a car if needed: the island is large.",
        "quando": "June and September; spring for walking.",
        "tempo": "3-5 days",
        "url": "https://www.visitelba.info/",
        "lat": 42.7782,
        "lng": 10.1927
      },
      {
        "nome": "Ustica",
        "testo": "A volcanic island north of Palermo, home to the first marine protected area established in Italy. Its seabed, with caves and walls, is among the best known in the Mediterranean for diving and snorkelling.",
        "come": "Hydrofoil or ferry from Palermo. On the island you walk or rent a scooter.",
        "quando": "June to September for the sea; in rough seas crossings are cancelled.",
        "tempo": "2-3 days",
        "lat": 38.7053,
        "lng": 13.1761
      },
      {
        "nome": "Lampedusa and Rabbit Island",
        "testo": "Italy's southernmost island, already on the African plate. The beach facing Rabbit Island is a nature reserve and a nesting site of the loggerhead turtle, with turquoise water visible from above.",
        "come": "Flight from Palermo or Catania, or ship from Porto Empedocle. From town by scooter to the car park, then 15-20 minutes on foot along a dirt track.",
        "quando": "June and September; from November to March the island shuts down.",
        "tempo": "half a day",
        "costo": "Free access, with compulsory booking in summer and a daily cap",
        "lat": 35.51,
        "lng": 12.5584,
        "consiglio": "There are no bars on the beach: bring water and shade."
      }
    ],
    programmi: [
      {
        "titolo": "3 days",
        "tappe": [
          "Day 1: hydrofoil from Milazzo, arrival at Salina, tour and sunset at Pollara",
          "Day 2: transfer to Stromboli, dinner on the island",
          "Day 3: boat trip towards the Sciara del Fuoco in the dark"
        ]
      },
      {
        "titolo": "4 days",
        "tappe": [
          "Days 1-2: Capri and Procida from the Gulf of Naples",
          "Days 3-4: Ponza and Palmarola with a boat tour"
        ]
      },
      {
        "titolo": "7 days: Egadi and Pantelleria",
        "tappe": [
          "Days 1-2: hydrofoil from Trapani to Favignana, coves by bike and tuff quarries",
          "Day 3: Levanzo and the Grotta del Genovese, by reservation",
          "Day 4: back to Trapani and flight or ferry to Pantelleria",
          "Days 5-6: Specchio di Venere, Montagna Grande and a passito winery",
          "Day 7: boat trip around the island and return, with a margin for the wind"
        ]
      }
    ],
    zone: [
      {
        "nome": "Aeolians: Salina, Lipari or Stromboli",
        "perChi": "those who want several islands in one trip",
        "testo": "Salina is green and quiet, Lipari the most convenient, Stromboli small and spartan. Services depend on the sea and are often cancelled."
      },
      {
        "nome": "Pantelleria",
        "perChi": "those looking for an island of character without sand",
        "testo": "You sleep in dammusi, you need a car. The wind is constant and connection times change with the weather."
      },
      {
        "nome": "Gulf of Naples: Procida",
        "perChi": "those with few days",
        "testo": "Procida costs less than Capri and Ischia, with village life and frequent connections from Naples."
      },
      {
        "nome": "Favignana",
        "perChi": "those with few days, leaving from Trapani",
        "testo": "The widest choice and most affordable prices among the Sicilian islands, half an hour by hydrofoil from Trapani. Everything is reached by bike."
      }
    ],
    sapori: [
      {
        "nome": "Pane cunzato and capers, Aeolians",
        "testo": "Bread dressed with tomato, anchovies, capers, oregano and cheese. The capers of Salina are a Slow Food presidium."
      },
      {
        "nome": "Malvasia delle Lipari",
        "testo": "Sweet white wine from dried grapes, the Malvasia of Salina and Lipari. Drunk at the end of the meal."
      },
      {
        "nome": "Passito di Pantelleria",
        "testo": "Sweet wine from zibibbo grapes grown as bush vines, UNESCO heritage. Tasted in the local wineries, by booking."
      },
      {
        "nome": "Ischia-style rabbit",
        "testo": "A land dish from Ischia: rabbit in a casserole with tomato, garlic and wine. Eaten in the country trattorias."
      },
      {
        "nome": "Favignana tuna",
        "testo": "Bluefin tuna processed for generations in the Florio plant. Tinned or fresh in the harbor restaurants."
      },
      {
        "nome": "Land cooking",
        "testo": "On the minor islands fish is expensive and land cooking is cheap and often better."
      }
    ],
    attenzioni: [
      "In July and August the minor islands are saturated and prices multiply: book lodging and ferries months ahead or go in June and September.",
      "Rough seas block hydrofoils and ferries: do not plan tight connections with flights or trains on the same day.",
      "Stromboli: the climb is regulated by an ordinance that changes with the volcano's activity (permitted altitude, guide requirement): check it first. Anyone who ignores it risks fines and danger.",
      "Many islands limit or ban cars landing in summer: bringing the car is almost always pointless and expensive.",
      "Fresh water is scarce and arrives by tanker ships: use it sparingly.",
      "Off season (November-March) many businesses are closed and connections reduced: check what is open before leaving."
    ],
    gite: [
      {
        "nome": "Procida from Naples",
        "distanza": "about 40 minutes by hydrofoil",
        "come": "Hydrofoil or ferry from Molo Beverello, Calata Porta di Massa or Pozzuoli",
        "testo": "The smallest island in the bay can be walked in a day: Corricella, Terra Murata and a beach in the afternoon."
      },
      {
        "nome": "Favignana from Trapani",
        "distanza": "about 30 minutes by hydrofoil",
        "come": "Hydrofoil from Trapani harbour, bike hire on arrival",
        "testo": "Cala Rossa, Cala Azzurra and the tuff quarries in a day, with the last evening hydrofoil back."
      },
      {
        "nome": "Vulcano from Milazzo",
        "distanza": "about an hour by hydrofoil",
        "come": "Hydrofoil from Milazzo harbour",
        "testo": "The climb to the Gran Cratere, about an hour on foot, with views over all the Aeolian Islands, then a swim at Porto di Levante."
      },
      {
        "nome": "Ponza from Rome",
        "distanza": "about 70 km to Anzio, then about an hour and a half by hydrofoil",
        "come": "Rome-Anzio train and hydrofoil, in summer",
        "testo": "It can be done in a day with a boat trip around the island, but one night also allows Palmarola."
      }
    ],
    faq: [
      {
        "domanda": "What is the best month for Italy's smaller islands?",
        "risposta": "June and September: warm sea, full schedules and prices not yet at August levels. In July and August accommodation and ferries must be booked months ahead."
      },
      {
        "domanda": "Do I need a car on the islands?",
        "risposta": "Hardly ever: several islands restrict cars in summer and are explored on foot, by bike or by scooter. The exceptions are Pantelleria and Elba, which are large."
      },
      {
        "domanda": "How do I get to the Aeolian Islands?",
        "risposta": "Fly to Catania, then a direct bus to Milazzo harbour (about 2 hours, about €13) and a hydrofoil to the islands. In summer there are also hydrofoils from Naples and Palermo."
      },
      {
        "domanda": "Can you climb Stromboli?",
        "risposta": "Yes, within the altitude set by the Lipari municipality's ordinance: under the 2025 rules, alone up to 290 metres and with an authorised guide up to 400. The explosions are also clearly visible from the sea at night."
      },
      {
        "domanda": "Can Capri be done as a day trip?",
        "risposta": "Yes, but in high season you share it with thousands of day visitors. Arrive on the first hydrofoil, take the boat trip straight away and, if possible, stay one night."
      },
      {
        "domanda": "What happens if the sea is rough?",
        "risposta": "Hydrofoils and ferries may not sail, sometimes for days. Avoid booking a flight or train on the same day you return from the island."
      }
    ],
    esperienzeSlugs: [],
    tripSlugs: ['eolie-in-vela', 'isole-siciliane', 'costiera-e-isole'],
    imageAlt: "The Isola dei Conigli in Lampedusa surrounded by clear turquoise water",
    immagine: '/images/italia/isole-minori.jpg',
  },
  {
    slug: 'italia-inesplorata',
    paeseSlug: 'italia',
    ordine: 11,
    nome: "Unexplored Italy",
    tipologia: ['borghi', 'natura', 'cammini'],
    giorniConsigliati: "4-7 days per area",
    visitataPersonalmente: true,
    introduzione:
      "The country has fifty-nine UNESCO sites and millions of visitors concentrated on about ten places. Meanwhile there are entire regions where tourism never arrived: Molise, which became a meme for exactly that reason, the Lucanian Apennines, the mountains of Friuli, the Sibillini, the Calabrian interior. These are the areas where Italy still costs what it cost twenty years ago.",
    percheAndarci:
      "It's the only part of the country where you can walk an entire day without meeting anyone, eat with twenty euros and talk with the people who live there instead of those who work there. And many of these places are being depopulated: either you see them now or you don't see them anymore.",
    cosaVedere: [
      "Molise: Campobasso and Isernia, the tratturi of the transhumance (UNESCO intangible heritage), Pietrabbondante with its Samnite theater, the coast of Termoli",
      "The Lucanian Apennines and the Pollino, the largest national park in Italy, with its Bosnian pines (pini loricati)",
      "The Sibillini Mountains and the Marche interior, with villages rebuilt after the 2016 earthquake",
      "Carnia and the Natisone Valleys in Friuli, with stone houses and a Slovenian and Germanic border culture",
      "Aspromonte and Greek Calabria, where Grecanico is still spoken",
      "Val Grande in Piedmont, the largest wilderness area in Italy: no roads, no inhabited villages",
      "The inland Cilento, with its villages and the Vallo di Diano, and the Murge with the gravine",
      "The walking routes: the Via degli Dei, the Cammino di San Benedetto, the Via Francigena in the south",
    ],
    cosaFare: [
      "Walking a stretch of the Via degli Dei or another route, sleeping in hostels and parishes (see the dedicated experience page)",
      "Village patron-saint festivals, which in inland Italy remain the main event of the year",
      "Eating in a village trattoria with no menu, where you ask what there is",
      "Walking a stretch of tratturo, the grassy tracks a hundred meters wide on which flocks have moved for centuries",
    ],
    doveDormire:
      "Agriturismi, alberghi diffusi (a formula born in Friuli and spread to depopulating villages) and family B&Bs. Prices are those that no longer exist in the rest of Italy: fifty to seventy euros for two people with breakfast is the norm.",
    doveMangiare:
      "It's the best part. In inland Italy the cuisine is still tied to the land and the seasons, something that elsewhere has become a slogan: handmade pasta with a different name every twenty kilometers, locally raised meats, cheeses from small producers, wild greens. **A full meal with wine runs between twenty and thirty euros**, and often there's no written menu. The flip side: outside meal hours you don't eat, and on Sunday evening and Monday many places are closed.",
    comeArrivare:
      "**A car is a must, no exceptions.** Regional trains reach the provincial capitals and everything stops there; intercity buses have runs designed for students, so two in the morning and two in the afternoon, and nothing on weekends. Useful airports are Rome and Naples for Molise, Tuscia and Cilento, Bari for Basilicata, Lamezia and Reggio for Calabria, Venice and Trieste for Friuli: that is where to pick up a rental car.",
    comeSpostarsi:
      "You need your own car. The interior roads are narrow, winding and in places in poor condition: add a third to the times maps estimate. Fuel in small villages may not be available: fill up when you can, not when you need to.",
    periodoMigliore:
      "May-June and September-October. Summer in the inland center-south is scorching; winter in the Apennines brings snow and closed roads, with several villages going into hibernation. Patron-saint festivals cluster between June and September and that's when the villages fill up again, because the emigrants come back.",
    costi:
      "It's the part of Italy where you spend the least, by far. Admission almost everywhere free or symbolic, lodging and restaurants at prices that no longer exist on the coast or in the cities. Budget: about €50-70 a day per person with a B&B or farm stay in a double room and trattoria meals. Mid-range: €90-130 with an albergo diffuso, a rental car and dinners with wine. High: over €180 with the boutique places in restored villages.",
    erroriDaEvitare: [
      "Counting on public transport: here it's no use",
      "Arriving in a village at three in the afternoon and looking for food: in inland Italy you eat between twelve thirty and two, and then they close",
      "Taking connectivity for granted: in many inland valleys there's no signal, and offline maps are a serious precaution",
      "Underestimating distances and roads: sixty kilometers of inland state road can mean two hours",
      "Expecting tourist services: here there are no information offices, audio guides or signs in English, and that is exactly the appeal",
      "Going in August expecting it to be empty: in August the villages fill with those who emigrated and come back, and it's the liveliest time of the year, beautiful but not quiet",
    ],
    confronti: [
      {
        titolo: "Where nobody goes: five off-route Italys",
        introduzione:
          "Little-visited areas aren't all alike: some are remote because of geography, others because of depopulation, others because they never had an image to sell. They vary quite a bit in accessibility, landscape and what you find there.",
        opzioni: [
          {
            nome: "Molise",
            sintesi: "The smallest and least-visited region in Italy, with the transhumance tratturi, Samnite sites, a stretch of Apennines and sixty kilometers of coast.",
            costo: "the lowest in Italy",
            durata: "4-5 days",
            pro: [
              "The tratturi, grassy tracks up to a hundred meters wide on which flocks moved for centuries: transhumance is UNESCO intangible heritage",
              "Pietrabbondante, with a second-century BC Samnite theater in a spectacular setting and nobody around",
              "Prices and hospitality of an Italy that no longer exists elsewhere",
              "Accessible: it's two hours from Rome and Naples",
            ],
            contro: [
              "It has no postcard \"star attraction\", which is the reason nobody goes",
              "Tourist services almost nonexistent",
              "You need a car and you need to accept that the schedule will be thin",
            ],
            perChi: "Those who want Italy unfiltered and don't need famous monuments.",
          },
          {
            nome: "Lucanian Apennines and Pollino",
            sintesi: "The largest national park in Italy, straddling Basilicata and Calabria, with Bosnian pines (pini loricati) and the Albanian-speaking Arbëreshë villages.",
            costo: "very low",
            durata: "5-7 days",
            pro: [
              "Serious, little-visited mountains, with peaks above two thousand meters",
              "The pini loricati, which grow only here and in the Balkans, clinging to the rocks",
              "The Arbëreshë villages, founded by Albanian refugees in the fifteenth century, where their own language is still spoken",
              "Close to Matera, which can be added",
            ],
            contro: [
              "Long, slow roads, distances you feel",
              "Trails less maintained than in the Alps",
              "Very few services at altitude",
            ],
            perChi: "Those who hike and want mountains without crowds, and those interested in linguistic minorities.",
          },
          {
            nome: "Carnia and the Natisone Valleys (Friuli)",
            sintesi: "The mountains of Friuli, with a border culture among Italian, Friulian, Slovenian and German, and the sites of the Great War.",
            costo: "low by Alpine standards",
            durata: "4-6 days",
            pro: [
              "Alps without the Alpine prices and crowds",
              "Cultural layers you don't find elsewhere, with four languages in a few valleys",
              "The sites of the Great War, from Monte Cavallo to the trenches",
              "Mountain cooking with frico, alpine-pasture cheese and Friulian wines a short distance away",
            ],
            contro: ["Rainy climate: Friuli is among the rainiest areas of Italy", "Distances from the big cities", "Some passes closed in winter"],
            perChi: "Those who love the mountains but don't want to pay Dolomites prices, and those interested in border history.",
          },
          {
            nome: "Val Grande (Piedmont)",
            sintesi: "The largest wilderness area in Italy, between Lake Maggiore and Switzerland: no roads, no inhabited villages, abandoned alpine pastures reclaimed by the forest.",
            costo: "low, but it requires self-sufficiency",
            durata: "2-4 days of trekking",
            pro: [
              "It's the only place in Italy where you can walk for days without meeting anyone and without roads",
              "Very close to Lake Maggiore, so easy to reach",
              "History of the partisan resistance and of mountain abandonment",
            ],
            contro: [
              "**Not for beginners**: poorly marked trails, basic bivouacs, no serviced huts, no phone signal",
              "Complete self-sufficiency needed: water, food, navigation",
              "Every year there are rescue call-outs for people who underestimated it",
            ],
            perChi: "Experienced, self-reliant hikers. It's not a stroll and shouldn't be treated as one.",
          },
          {
            nome: "Aspromonte and Greek Calabria",
            sintesi: "The tip of the peninsula, with Aspromonte National Park, abandoned villages like Pentedattilo and Roghudi, and communities where Grecanico is still spoken.",
            costo: "very low",
            durata: "5-7 days",
            pro: [
              "Grecanico, a Greek language that survived from antiquity, still spoken by a few hundred people",
              "Spectacular abandoned villages, emptied by landslides and floods and left where they were",
              "A landscape that goes from the sea to eighteen hundred meters in twenty kilometers",
              "The Riace Bronzes in Reggio, among the few original Greek bronzes in the world",
            ],
            contro: [
              "Very slow interior roads, in poor condition in places",
              "Minimal tourist services",
              "Scorching summer on the coast",
            ],
            perChi: "Those who want to push to where Italy ends, and those interested in endangered cultures.",
          },
        ],
        raccomandazione:
          "The most accessible and least demanding is **Molise**, two hours from Rome, which asks nothing of you. For the mountains, **Carnia** in the north and **Pollino** in the south, both at a fraction of the price of the famous Alps. **Val Grande** only for those who hike seriously and are self-reliant. **Aspromonte** is the farthest and the most surprising, but you have to factor in a long trip. And one thing holds for all of them: here a car is indispensable.",
      },
    ],
    miaEsperienza:
      "In unexplored Italy you grasp how concentrated tourism is in this country: fifty million people a year spread over about ten cities and coasts, and two hours from those same cities there are valleys where you walk half a day without meeting anyone. More than the scenery, beautiful but not extraordinary compared with the Alps, what stands out is the relationship with the people who live there. In a village of three hundred inhabitants in the Apennines nobody tries to sell you anything, because there's no market: they ask where you're from, and the answer interests them. You eat in trattorias with no menu where you ask what there is and three courses arrive for twenty-five euros with the house wine. The flip side you need to know: there are no flexible hours, no connection, no information office, and anyone arriving at three in the afternoon looking for lunch finds everything closed. And you can't ignore why these places are empty: they're being depopulated. There are villages with more empty houses than occupied ones and an average age above sixty. Seeing them now means seeing them while they're still there.",
    luoghi: [
      {
        "nome": "Pietrabbondante and Samnite Molise",
        "testo": "The Samnite sanctuary of Pietrabbondante, high up in Alto Molise, has a theater-temple from the second century BC with stone seats and the main temple. Around it stretch empty hills crossed by the tratturi, the transhumance routes recognized by UNESCO.",
        "come": "By car from Isernia or Campobasso. There is no useful public transport. Self-guided, with panels.",
        "quando": "Spring and autumn. Check opening hours and days with the town hall or the Soprintendenza before leaving, especially off season.",
        "tempo": "1-2 hours, plus a tour of the villages",
        "lat": 41.75,
        "lng": 14.3833,
        "consiglio": "Combine the visit with lunch in a village trattoria, arriving early: after lunchtime the kitchen closes."
      },
      {
        "nome": "Termoli",
        "testo": "A small seaside town with the old village on the promontory, the Swabian castle and the trabucchi, the ancient fishing machines on stilts. It is the port from which ferries leave for the Tremiti Islands.",
        "come": "Train on the Adriatic line or the A14 motorway. The old town is walkable from the station.",
        "quando": "May-June and September. In August it fills with Italian holidaymakers.",
        "tempo": "half a day",
        "lat": 42.0028,
        "lng": 14.9947,
        "consiglio": "Eat brodetto alla termolese in one of the places at the port, and walk the seafront at sunset."
      },
      {
        "nome": "Pollino National Park",
        "testo": "The largest park in Italy, between Basilicata and Calabria, with peaks over 2,000 meters and Bosnian pines, centuries-old trees that grow at high altitude only here and in a few places in the Balkans. Trails start from the passes of Colle Impiso and Piano di Ruggio.",
        "come": "By car only. From Terranova di Pollino or San Severino Lucano. Navigate with a map or trail app; mountain shoes needed.",
        "quando": "June-September for the altitude, October for the colors. From November to May snow and closed roads.",
        "tempo": "1-2 days",
        "lat": 39.9311,
        "lng": 16.1261,
        "consiglio": "Fill the tank and bring food: in mountain villages shops close early. The weather changes fast above 1,800 meters."
      },
      {
        "nome": "Sibillini Mountains and Castelluccio di Norcia",
        "testo": "A park with peaks over 2,000 meters and the Piano Grande plateau of Castelluccio, known for the flowering of lentils and wild flowers. The 2016 earthquake hit many villages: today they are partly rebuilt.",
        "come": "By car from Norcia or from the Marche. Some roads may be closed for landslides or works: check.",
        "quando": "The flowering concentrates between late May and July. On flowering weekends the Piano fills up with cars.",
        "tempo": "1 day",
        "url": "https://www.sibillini.net/",
        "lat": 42.8288,
        "lng": 13.2077,
        "consiglio": "Visit on a weekday and early in the morning for the best light, and do not walk among the flowering fields."
      },
      {
        "nome": "Carnia and the Friuli valleys",
        "testo": "Alpine valleys with stone houses, villages like Sauris and Forni di Sopra and a border culture between Friulian, German and Slovenian. The albergo diffuso was born here, using the houses of emptied villages.",
        "come": "By car from Udine towards Tolmezzo. The valleys are explored by car and on short walks.",
        "quando": "June-September for trails, winter for snow. Friuli is among the rainiest areas of Italy.",
        "tempo": "2-3 days",
        "lat": 46.4654,
        "lng": 12.7087,
        "consiglio": "Try Sauris ham and mountain-pasture cheese, and ask the tourist office about trails."
      },
      {
        "nome": "Val Grande",
        "testo": "One of the largest wilderness areas in Italy, with no roads or inhabited villages, between Lake Maggiore and Switzerland. There are abandoned alpine pastures retaken by the forest and poorly marked trails. Not for beginners.",
        "come": "Access starts from Cicogna, Premosello and the Val d'Ossola. You need self-sufficiency, maps and water: the bivouacs are essential and there is no signal.",
        "quando": "Late spring to autumn. After rain the trails can be impassable.",
        "tempo": "2-4 days of trekking",
        "url": "https://www.parcovalgrande.it/",
        "lat": 46.0292,
        "lng": 8.4594,
        "consiglio": "Ask the park authority for information before leaving and tell someone your route. Every year there are rescues for those who underestimate the area."
      },
      {
        "nome": "Aspromonte and Pentedattilo",
        "testo": "A national park that rises from the sea to almost 2,000 metres in a few kilometres. Pentedattilo is a ghost village at the foot of a hand-shaped rock; Roghudi and Gallicianò are Grecanic communities, where Grecanico, a dialect of Greek origin, survives.",
        "come": "By car from Reggio Calabria. Inland roads are slow and rough in places.",
        "quando": "Spring and autumn. Summer is scorching on the coast.",
        "tempo": "2-3 days",
        "lat": 37.9542,
        "lng": 15.7611,
        "consiglio": "At the Archaeological Museum of Reggio Calabria you see the Riace Bronzes: do it on the day of arrival or departure."
      },
      {
        "nome": "Via degli Dei",
        "testo": "A walk of about 130 km from Bologna to Florence following the ancient Roman road across the Apennines. You sleep in hostels and guesthouses and walk 4-5 days, with climbs and stairways.",
        "come": "Train to Bologna for the start, return by train from Florence. The route is marked; hostels to be booked.",
        "quando": "April-June and September-October. In summer the heat and in winter the mud.",
        "tempo": "4-5 days",
        "url": "https://www.viadeglidei.it/",
        "consiglio": "Book beds in advance and carry little weight: the stages are long."
      },
      {
        "nome": "Civita di Bagnoregio",
        "testo": "The medieval village on a crumbling spur of tuff in Tuscia, reachable only by a long footbridge. Inside are a square, the church of San Donato and a few inhabited houses.",
        "come": "By car to Bagnoregio, park and walk to the bridge. There are local buses from Orvieto.",
        "quando": "Early morning or late afternoon, outside weekends: groups arrive in the middle of the day.",
        "tempo": "2 hours",
        "costo": "Entry ticket about €5 per person",
        "url": "https://www.civitadibagnoregio.it/",
        "lat": 42.6278,
        "lng": 12.1139
      },
      {
        "nome": "Padula Charterhouse and the Vallo di Diano",
        "testo": "The Charterhouse of San Lorenzo is one of the largest monastic complexes in Europe, with a huge cloister and a spiral stone staircase. It lies in the Vallo di Diano, in inland Cilento, a UNESCO site.",
        "come": "By car from the A2 motorway, Padula-Buonabitacolo exit.",
        "quando": "All year; in summer in the morning, as the Vallo gets very hot.",
        "tempo": "2-3 hours",
        "lat": 40.3372,
        "lng": 15.6519
      },
      {
        "nome": "Craco",
        "testo": "A Basilicata village abandoned after a landslide in the 1960s, with the Norman tower at the top and empty houses along the ridge. It has been the set of many films.",
        "come": "By car from Matera in about an hour. The old town can only be visited on guided tours, with a helmet.",
        "quando": "Spring and autumn; in summer avoid the middle of the day.",
        "tempo": "2 hours",
        "lat": 40.3786,
        "lng": 16.44
      }
    ],
    programmi: [
      {
        "titolo": "2 days",
        "tappe": [
          "Day 1: Pietrabbondante and lunch in a village trattoria",
          "Day 1 evening: Isernia or an agriturismo",
          "Day 2: Termoli, old village and trabucchi, then the sea"
        ]
      },
      {
        "titolo": "3 days",
        "tappe": [
          "Day 1: Pollino, trail to the Bosnian pines",
          "Day 2: Lucanian villages and dinner in a trattoria",
          "Day 3: Castelluccio or Aspromonte, depending on the direction of the trip"
        ]
      }
    ],
    zone: [
      {
        "nome": "Agriturismi and alberghi diffusi",
        "perChi": "those who want low prices and real food",
        "testo": "Prices are much lower than in tourist areas. You need a car and a booking: many places close between November and March."
      },
      {
        "nome": "Provincial capitals (Isernia, Campobasso, Reggio Calabria)",
        "perChi": "those arriving by train",
        "testo": "Convenient as a base for regional trains, but not very interesting. From there you take the car for the villages."
      },
      {
        "nome": "Village B&Bs",
        "perChi": "those who want to talk to the locals",
        "testo": "Few beds, family hospitality. Ask where to eat: often there is no written menu."
      }
    ],
    sapori: [
      {
        "nome": "Cavatelli and handmade pasta",
        "testo": "In inland Italy fresh pasta changes name every twenty kilometers. Eaten in village trattorias, often without a menu."
      },
      {
        "nome": "Caciocavallo and small-production cheeses",
        "testo": "Mountain-pasture and family dairy cheeses, from Molise to Carnia."
      },
      {
        "nome": "Frico of Carnia",
        "testo": "Cheese and potatoes cooked in a pan until a golden crust. A Friulian mountain dish."
      },
      {
        "nome": "Peperoni cruschi of Senise",
        "testo": "Dried and fried crunchy peppers, typical of Basilicata and the Pollino area."
      },
      {
        "nome": "Castelluccio lentils",
        "testo": "Small lentils grown on the Sibillini plateau, eaten in soup."
      }
    ],
    attenzioni: [
      "A car is essential: public transport reaches the provincial capitals and then stops. Allow more time than the maps estimate.",
      "People eat lunch early and dinner early; on Sunday evening and Monday many places are closed. In mid-afternoon you won't find anything.",
      "Phone signal is missing in many valleys: download offline maps and fill the tank when you can.",
      "Val Grande and the high Pollino are environments for experienced hikers: changing weather, few huts, rescue far away.",
      "In August the villages fill with emigrants coming back: it is the liveliest period, not the quietest.",
      "After the 2016 earthquake some roads and villages of the Sibillini have closures: check the park authority's notices."
    ],
    gite: [
      {
        "nome": "Craco from Matera",
        "distanza": "about 55 km, an hour's drive",
        "come": "By car",
        "testo": "The ghost village of Basilicata on a guided tour, which can be combined with the Aliano badlands on the same day."
      },
      {
        "nome": "The Tremiti Islands from Termoli",
        "distanza": "about an hour and a half by boat",
        "come": "Ferry or hydrofoil from Termoli harbour",
        "testo": "The only archipelago in the Adriatic as a day trip: San Domino for swimming, San Nicola for the fortified abbey."
      },
      {
        "nome": "Civita and Lake Bolsena from Orvieto",
        "distanza": "about 20 km to Bagnoregio",
        "come": "By car, or local bus from Orvieto",
        "testo": "Civita in the morning, before the groups, and the afternoon on the shores of Lake Bolsena."
      },
      {
        "nome": "Padula Charterhouse from Salerno",
        "distanza": "about 100 km, an hour and a quarter",
        "come": "By car along the A2",
        "testo": "The great cloister of the charterhouse and the villages of the Vallo di Diano, with a detour to Teggiano."
      }
    ],
    faq: [
      {
        "domanda": "Is a car really necessary?",
        "risposta": "Yes. Regional trains reach the provincial towns and buses have few runs, timed for students and almost none at weekends. Without a car you see very little."
      },
      {
        "domanda": "When is the best time to go?",
        "risposta": "May-June and September-October. Summer inland in central and southern Italy is scorching, and in winter some Apennine roads close for snow."
      },
      {
        "domanda": "How much does eating cost?",
        "risposta": "In a village trattoria a full meal with wine usually costs between 20 and €30. Often there is no written menu and you ask what's available."
      },
      {
        "domanda": "Is Val Grande suitable for everyone?",
        "risposta": "No. It is an area without roads or inhabited villages, with poorly marked trails, basic bivouacs and no phone signal: it is for experienced, self-sufficient hikers."
      },
      {
        "domanda": "How long is the Via degli Dei?",
        "risposta": "About 130 km from Bologna to Florence, usually 4-5 days of walking with nights in hostels and guesthouses to book in advance."
      }
    ],
    esperienzeSlugs: ['cammini-italia'],
    tripSlugs: [],
    imageAlt: "Civita di Bagnoregio perched on its tuff spur, reachable only by the long pedestrian bridge, in the Tuscia",
    immagine: '/images/italia/italia-inesplorata.jpg',
  },
  {
    slug: 'rotte-dei-vini',
    paeseSlug: 'italia',
    ordine: 12,
    nome: "On the Routes of the Great Wines",
    tipologia: ['enogastronomia', 'paesaggi', 'itinerari'],
    giorniConsigliati: "4-6 days per route",
    visitataPersonalmente: true,
    introduzione:
      "Italy is the world's largest wine producer and has over five hundred catalogued native grape varieties, more than any other country. Three wine landscapes are UNESCO sites: Langhe-Roero and Monferrato, the Prosecco hills of Conegliano and Valdobbiadene, and the Coast as a cultural landscape. And almost every major appellation has a surrounding territory you can drive in a few days.",
    percheAndarci:
      "Here wine is the best pretext for seeing agricultural landscapes built over centuries: the terraces of Valtellina, the hills of the Langhe, the dry-stone walls of Etna. And in the cellar you talk with the people who make the wine, something that happens far less in France.",
    cosaVedere: [
      "The Langhe and Roero, a UNESCO site, with Barolo, Barbaresco, Alba and the white truffle",
      "Valpolicella and Soave, with the Venetian villas and the drying lofts where the Amarone grapes are dried",
      "The Prosecco hills between Conegliano and Valdobbiadene, a UNESCO site, with Cartizze",
      "Chianti Classico, Montalcino and Montepulciano, with abbeys and walled villages",
      "Etna, with the contrade on the volcano's slopes and the ungrafted vines that survived phylloxera",
      "Collio and the Colli Orientali in Friuli, for the whites and the macerated wines",
      "Valtellina, with its sheer terraces and dry-stone walls",
      "Irpinia and Vulture, the two great reds of the south: Taurasi and Aglianico del Vulture",
    ],
    cosaFare: [
      "Cellar visit and tasting, booking in advance (see the dedicated experience page)",
      "Going at harvest time, between late August and October, when the cellars are at work",
      "The Alba white truffle fair, in autumn, when the Langhe are at their best and fill up",
      "Walking among the vineyards: almost every area has marked trails among the vines",
    ],
    doveDormire:
      "Agriturismi and wine resorts in the wine areas are the right formula, and in many cases they're the wineries themselves. In the Langhe and Chianti prices are high in season; in Irpinia, Vulture and Valtellina you spend a fraction for similar quality.",
    doveMangiare:
      "Each route has its own cuisine, which is why the theme works: in the Langhe tajarin, vitello tonnato, raw meat and truffle; in Valpolicella risotto all'Amarone and boiled meats; in Tuscany bistecca and pici; on Etna pasta alla Norma and fish from the Ionian; in Valtellina pizzoccheri and bresaola. **The best way to eat in these areas is at the osterie affiliated with the consortia**, which have complete local wine lists at cellar prices.",
    comeArrivare:
      "By car, always. Wine areas are hills with scattered villages, and public transport is of little use. The reference airports and stations are Turin and Milan for Piedmont, Verona for the Veneto, Florence for Tuscany, Catania for Etna, Trieste for Friuli.",
    comeSpostarsi:
      "By car, with a serious issue: **whoever drives doesn't taste**. The alternatives are to hire a driver, use the shuttle services that several areas offer, or arrange the visits so that the driver tastes and spits, as professionals do.",
    periodoMigliore:
      "**September and October**, during the harvest: the cellars are in full swing, the vineyards change color and the fairs are on the calendar. April-June is the second window, with greenery and fewer people. From November to March many small wineries reduce visits, and in August several close.",
    costi:
      "Cellar tastings usually cost between 15 and €40 per person depending on the wines and the welcome, often deducted from a purchase. In the best-known areas (Barolo, Montalcino) guided visits of historic wineries cost more; in emerging areas you pay much less or nothing. Budget: about €80-110 a day per person with a farm stay in a double room, one tasting and an osteria. Mid-range: €150-200 with two wineries, lunch and dinner with wine. High: over €350 with a wine resort, a driver and historic wineries.",
    erroriDaEvitare: [
      "**Showing up at a winery without an appointment**: it's mistake number one. Wineries are farms with working hours, and almost all receive only by reservation, often a few days ahead",
      "Planning more than two or three wineries a day: after the third you no longer taste anything with attention, and the day becomes a collection of stamps",
      "Not solving the question of who drives before you leave: penalties for drunk driving in Italy are severe and there are checks in wine areas",
      "Going in August: many wineries close or reduce hours, and the people working are on vacation or preparing for the harvest",
      "Stopping only at the famous appellations: the Langhe and Montalcino are expensive and crowded, while Irpinia, Vulture, Valtellina and Etna offer the same level with a fraction of the visitors",
      "Buying at a wine shop what you can buy at the winery: at the estate the price is the production price and you talk with the person who made it",
    ],
    confronti: [
      {
        titolo: "Which wine route to choose",
        introduzione:
          "There are over four hundred Italian appellations, but the routes that work as a trip, with landscape, visitable wineries and food to match within a drivable radius, are about ten. They vary enormously in price, crowds and type of wine.",
        opzioni: [
          {
            nome: "Langhe and Roero (Piedmont)",
            sintesi: "A UNESCO site: Barolo, Barbaresco, Barbera and Dolcetto on marl hills, with Alba at the center and the white truffle in autumn.",
            costo: "the most expensive route in Italy, with Barolo and Barbaresco at international levels",
            durata: "4-5 days",
            pro: [
              "The highest winemaking level in Italy, with Nebbiolo among the great grape varieties of the world",
              "UNESCO landscape of hills planted with vines to the horizon",
              "Piedmontese cuisine is among the best in the country: tajarin, raw meat, plin, truffle in season",
              "Wineries set up for visitors, with well-organized visits",
            ],
            contro: [
              "Expensive on everything: wineries, lodging, restaurants",
              "In autumn, during the truffle fair, it's saturated and prices double",
              "It's the most visited route and you feel it",
            ],
            perChi: "Those who want the best and have the budget, and those who put food on the same level as wine.",
          },
          {
            nome: "Valpolicella, Soave and the Prosecco hills (Veneto)",
            sintesi: "Three zones close to one another behind Verona: Amarone with its drying lofts, Soave, and the Prosecco hills, a UNESCO site.",
            costo: "medium",
            durata: "3-5 days",
            pro: [
              "Three very different appellations within a few dozen kilometers",
              "The Amarone drying lofts, where grapes dry for months on racks: a technique you only see here",
              "The Prosecco hills are a UNESCO landscape, with slopes farmed by hand",
              "Very close to Verona, Lake Garda and Venice: easy to fit in",
            ],
            contro: [
              "The Prosecco zone has undergone very intensive viticulture, and in places it shows",
              "Less \"remote\" than the others: you're always near busy roads",
              "Classic Valpolicella is small and in high season the best wineries fill up",
            ],
            perChi: "Those with few days, those combining wine with Verona and Garda, those who want to see different techniques.",
          },
          {
            nome: "Chianti Classico, Montalcino and Montepulciano (Tuscany)",
            sintesi: "Sangiovese in three expressions, between Florence and Siena, with abbeys, walled villages and cypresses.",
            costo: "high, with Montalcino at Langhe levels",
            durata: "4-6 days",
            pro: [
              "The most photographed landscape in Italy, and not by chance",
              "It combines with Florence and Siena without long transfers",
              "Brunello di Montalcino and Chianti Classico are appellations with wineries very well organized for visits",
              "The abbeys (Sant'Antimo, San Galgano) add something extra to the trip",
            ],
            contro: [
              "The most touristy route of all: in high season the Chianti roads are busy",
              "High prices, with many places designed for high-end international tourism",
              "Less variety: it's almost all Sangiovese",
            ],
            perChi: "First-timers, those combining wine and art cities, those who want the postcard landscape.",
          },
          {
            nome: "Etna (Sicily)",
            sintesi: "The contrade on the volcano's slopes, with Nerello Mascalese and Carricante grown between 400 and 1,000 meters on lava soils, often with ungrafted vines.",
            costo: "medium, with some wineries of international level",
            durata: "3-4 days",
            pro: [
              "The **ungrafted vines**: Etna is one of the few areas in Europe that phylloxera never reached, and there are pre-phylloxera vines over a hundred years old",
              "The concept of the contrada, which works like Burgundy's crus: different soils and altitudes a few hundred meters apart",
              "A landscape you don't find elsewhere: lava-stone terraces with the smoking volcano above",
              "It combines with Taormina, Catania and the sea",
            ],
            contro: [
              "Wineries are scattered over a wide territory and the slope roads are slow",
              "A fast-growing area: some operations are very commercial",
              "In summer it's very hot at low altitudes",
            ],
            perChi: "Those who look for wines of character and a territory unlike any other in Italy.",
          },
          {
            nome: "Collio and Colli Orientali (Friuli)",
            sintesi: "The home of the great Italian whites, straddling the Slovenian border, with Friulano, Ribolla Gialla and the school of macerated wines.",
            costo: "medium, very accessible for the level",
            durata: "3-4 days",
            pro: [
              "The best whites in Italy, internationally recognized",
              "The school of **orange wines**, that is whites macerated on the skins, was born right here and in Slovenia",
              "Gentle landscape of hills straddling a border you cross without noticing",
              "Prices far more humane than the Langhe for the same quality",
            ],
            contro: ["Less spectacular landscape", "Far from the major tourist routes", "Little high-end lodging"],
            perChi: "Those who drink whites, those interested in macerated wines, those who want quality without paying for fame.",
          },
          {
            nome: "Irpinia and Vulture (Campania and Basilicata)",
            sintesi: "The great reds of the south: Taurasi in Irpinia and Aglianico del Vulture on the slopes of an extinct volcano, plus Fiano and Greco di Tufo for the whites.",
            costo: "the lowest of all the routes",
            durata: "4-5 days",
            pro: [
              "Aglianico is one of the great Italian grape varieties and costs a fraction of Nebbiolo or Sangiovese of equal level",
              "Areas almost without tourism: you visit the winery talking with the owner",
              "The Vulture has cellars dug into the tuff and an unexpected volcanic landscape",
              "Very low prices for lodging and restaurants",
            ],
            contro: [
              "Little organization for visitors: many wineries receive guests but aren't set up for tourism",
              "Slow interior roads",
              "Limited lodging",
            ],
            perChi: "Those who have already done the famous routes and want to drink just as well while spending a third.",
          },
          {
            nome: "Valtellina (Lombardy)",
            sintesi: "Mountain Nebbiolo, grown on sheer terraces held up by hundreds of kilometers of dry-stone walls.",
            costo: "medium-low",
            durata: "2-3 days",
            pro: [
              "The most impressive terraced landscape in Italy: dry-stone walls built by hand on very steep slopes",
              "Heroic viticulture in the full sense: it's worked by hand because no vehicle can climb",
              "Sforzato, made from dried grapes, is a mountain wine with no equivalent",
              "It combines with the mountains and with pizzoccheri",
            ],
            contro: ["A small area with few visitable wineries", "The valley floor is busy and not very pretty", "Less variety than the other routes"],
            perChi: "Those who love the mountains and want to see what heroic viticulture means.",
          },
        ],
        raccomandazione:
          "As a first route: the **Langhe**, because the level is the highest and the food matches, accepting the price and going in September instead of during the truffle fair. If budget matters, **Irpinia and Vulture** give almost the same for a third, with the only sacrifice being organized hospitality. For something unlike any other part of Italy, **Etna**, with its pre-phylloxera vines. For whites, **Collio** without a doubt. And whichever route you choose: **you book at the winery, you don't just show up**, and you solve the question of who drives first.",
      },
    ],
    miaEsperienza:
      "Wine routes are the best way to see agricultural Italy instead of monumental Italy, and one mundane thing changes everything: booking. A winery is a farm with work to do: those who arrive without an appointment usually find the gate closed, while those who write an email three days earlier are received by the producer in person, who has an hour for you. The second thing I understood concerns the relationship between fame and value: the Langhe are extraordinary and cost accordingly, but on Etna there are ungrafted vines over a hundred years old (phylloxera never reached that lava soil), and in Irpinia you drink an Aglianico that holds up against reds costing four times as much, in cellars where you walk in and the owner is there racking wine. The most serious practical problem, which nobody addresses when planning, is who drives: you visit wineries in hilly areas, you taste, and the temptation to pretend nothing is wrong is strong. The serious solutions are two: taste and spit, as professionals do, or pay for a driver.",
    luoghi: [
      {
        "nome": "Barolo and La Morra (Langhe)",
        "testo": "The hills of Barolo, a UNESCO site with Langhe-Roero and Monferrato, are covered in nebbiolo vineyards. The village of Barolo has the Falletti castle and La Morra the lookout over the sea of hills. Here wine is the pretext for an agrarian landscape built over centuries.",
        "come": "By car from Alba. Wineries receive visitors by appointment: write a few days ahead. Many roads are narrow and steep.",
        "quando": "September-October for the harvest, or April-June with the green. In August many wineries close.",
        "tempo": "1 day, 2 wineries",
        "costo": "WiMu, the wine museum in the Falletti castle, about €12; winery tastings about €20-40",
        "url": "https://www.wimubarolo.it/",
        "lat": 44.6167,
        "lng": 7.9333,
        "consiglio": "Book one winery in the morning and one in the afternoon. After the third you taste nothing with care."
      },
      {
        "nome": "Alba and the white truffle",
        "testo": "Capital of the Langhe, with the international white truffle fair in autumn, when the city fills up. It has towers, arcades and shops of chocolate and hazelnuts.",
        "come": "From Turin by train with a change, but the car is easier. In town you walk.",
        "quando": "October-November for the truffle. Outside the fair Alba is quieter.",
        "tempo": "half a day",
        "url": "https://www.fieradeltartufo.org/",
        "lat": 44.7,
        "lng": 8.0333,
        "consiglio": "At the fair truffle prices are high: ask for the weight and price before ordering, and prefer restaurants with seasonal truffle."
      },
      {
        "nome": "Valpolicella (Veneto)",
        "testo": "Hills north-west of Verona where Amarone is made: the grapes dry for months in the fruttaie before pressing. Venetian villas and Romanesque parish churches dot the villages of Fumane and San Pietro in Cariano.",
        "come": "By car or taxi from Verona. Wineries receive visitors by appointment.",
        "quando": "September-October for the harvest, January-February for the pressing of the dried grapes.",
        "tempo": "1 day",
        "costo": "Winery tastings about €20-40 per person, often deducted from purchases",
        "url": "https://www.consorziovalpolicella.it/",
        "lat": 45.5167,
        "lng": 10.8833,
        "consiglio": "If the driver does not drink, a taxi from Verona to the wineries is a simple solution."
      },
      {
        "nome": "Prosecco hills between Conegliano and Valdobbiadene",
        "testo": "UNESCO-listed since 2019: rows of vines on steep hills, with the Prosecco Superiore road between villages and osterie. Cartizze is the most prized vineyard, a small area of hills above Valdobbiadene.",
        "come": "By car from Treviso or by train to Conegliano. By bike you can ride among the vines.",
        "quando": "Spring and autumn. Not in August: it is hot and many wineries are closed.",
        "tempo": "1 day",
        "costo": "Winery tastings about €20-40 per person, often deducted from purchases",
        "url": "https://www.prosecco.wine/",
        "lat": 45.9163,
        "lng": 12.0142,
        "consiglio": "The osterias of Valdobbiadene serve sparkling Prosecco with cured meats: have lunch there after the winery visit."
      },
      {
        "nome": "Chianti Classico (Tuscany)",
        "testo": "The area between Florence and Siena with Greve, Castellina, Radda and Gaiole. The Gallo Nero is the consortium's mark. Parish churches, castles and farms alternate with vines and olive groves.",
        "come": "By car from Florence or Siena. The Chiantigiana road runs through the villages.",
        "quando": "April-June and September-October. In summer there are many coach tours.",
        "tempo": "1-2 days",
        "costo": "Tastings about €20-40, more at the historic estates; steak is priced by weight",
        "url": "https://www.chianticlassico.com/",
        "lat": 43.5833,
        "lng": 11.3167,
        "consiglio": "Sleep in an agriturismo and visit small wineries: often the producer himself welcomes you."
      },
      {
        "nome": "Montalcino and Brunello",
        "testo": "A medieval village with the fortress and the Brunello cellars, pure sangiovese. The Romanesque Abbey of Sant'Antimo is a few kilometers away among olive trees.",
        "come": "By car from Siena. Montalcino is walkable, the wineries are scattered around it.",
        "quando": "Spring and autumn. Book wineries well ahead.",
        "tempo": "1 day",
        "costo": "Winery tastings about €20-40 per person, often deducted from purchases",
        "url": "https://www.consorziobrunellodimontalcino.it/",
        "lat": 43.0592,
        "lng": 11.4892,
        "consiglio": "Visit the Abbey of Sant'Antimo early in the morning, when it is quiet and the light slants into the naves."
      },
      {
        "nome": "Etna (Sicily)",
        "testo": "Contrade on the slopes of the volcano, with own-rooted nerello mascalese vines, spared by phylloxera. Some are over a hundred years old. Tastings are in lava-stone cellars.",
        "come": "By car from Catania, on winding, slow roads. Base yourself in Linguaglossa, Castiglione di Sicilia or Randazzo.",
        "quando": "September-October for the harvest, but Etna is lovely in spring too.",
        "tempo": "1-2 days",
        "costo": "Winery tastings about €20-40 per person, often deducted from purchases",
        "lat": 37.8828,
        "lng": 15.1225,
        "consiglio": "Ask to see the old vines: you understand why the lava soil saved the vines from the parasite."
      },
      {
        "nome": "Collio and Colli Orientali (Friuli)",
        "testo": "Hills on the Slovenian border, famous for white wines: ribolla gialla, friulano, malvasia. Many estates make skin-macerated wines, called orange.",
        "come": "By car from Gorizia or Cormons, which are close by. The wineries are small and family-run.",
        "quando": "Spring and autumn. In summer there is more sun.",
        "tempo": "1-2 days",
        "costo": "Winery tastings about €20-40 per person, often deducted from purchases",
        "url": "https://www.collio.it/",
        "lat": 45.95,
        "lng": 13.4667,
        "consiglio": "Cross the Slovenian border for lunch in a gostilna: a short distance away the cuisine changes."
      },
      {
        "nome": "Irpinia and Vulture (Campania and Basilicata)",
        "testo": "Two great reds of the south: Taurasi in Irpinia and Aglianico del Vulture, both from aglianico. In Irpinia also the whites Fiano di Avellino and Greco di Tufo. Zones with few tourists and low prices.",
        "come": "Only by car from Avellino or Potenza. Few wineries have facilities for visitors.",
        "quando": "September-October. Very hot summer.",
        "tempo": "2 days, one per zone",
        "lat": 41.0,
        "lng": 14.95,
        "consiglio": "Here you often find yourself in the cellar where the owner is racking wine: that is the moment to ask questions."
      },
      {
        "nome": "Valtellina (Lombardy)",
        "testo": "Terraced vineyards supported by hundreds of kilometers of dry-stone walls on steep slopes, for mountain nebbiolo, here called chiavennasca. Sforzato is made from dried grapes.",
        "come": "Train from Milan to Tirano or Sondrio. Getting between wineries needs a car.",
        "quando": "September-October. In summer the valley floor is hot and busy.",
        "tempo": "1-2 days",
        "lat": 46.1697,
        "lng": 9.87,
        "consiglio": "Walk a stretch of the Via dei Terrazzamenti, the path among the walls, before or after tastings."
      },
      {
        "nome": "Grinzane Cavour Castle",
        "testo": "The castle where Camillo Benso di Cavour lived, among the vineyards between Alba and Barolo, now home to the Piedmont regional wine shop and a museum on the history of the Langhe. From the terraces the whole UNESCO landscape is visible.",
        "come": "By car from Alba in about 10 minutes. Parking below the castle.",
        "quando": "All year; in autumn it hosts the world white truffle auction.",
        "tempo": "1 hour",
        "costo": "Ticket about €8",
        "orari": "Daily from 10am, until 7pm from April to October and until 6pm the rest of the year",
        "lat": 44.6532,
        "lng": 7.995
      },
      {
        "nome": "Barbaresco",
        "testo": "The village that gives its name to the other great Nebbiolo of the Langhe, on a hill above the Tanaro. The medieval tower can be climbed and the regional wine shop is in a deconsecrated church.",
        "come": "By car from Alba in about 15 minutes. Wineries receive by appointment.",
        "quando": "September-October and spring.",
        "tempo": "half a day",
        "costo": "Winery tastings about €20-40 per person, often deducted from purchases",
        "lat": 44.7167,
        "lng": 8.0833
      },
      {
        "nome": "Montepulciano and Vino Nobile",
        "testo": "A Renaissance hill town above Val d'Orcia, with stone palaces and cellars dug under the old town, where Vino Nobile ages. The church of San Biagio, just outside the walls, is also worth seeing.",
        "come": "By car from Siena in about an hour; park outside the walls and walk up.",
        "quando": "Spring and autumn.",
        "tempo": "half a day",
        "costo": "Winery tastings about €20-40 per person, often deducted from purchases",
        "lat": 43.1,
        "lng": 11.7833,
        "consiglio": "It can be combined with Montalcino and Pienza on the same day."
      }
    ],
    programmi: [
      {
        "titolo": "1 day",
        "tappe": [
          "Morning: winery in Barolo, by booking",
          "Lunch: osteria with Piedmontese dishes",
          "Afternoon: second winery in La Morra and viewpoint",
          "Evening: in Alba, aperitivo and dinner"
        ]
      },
      {
        "titolo": "2 days",
        "tappe": [
          "Day 1: Barolo, La Morra and lunch in an osteria",
          "Day 2: Barbaresco and Alba",
          "The driver tastes and spits, or you hire a driver"
        ]
      },
      {
        "titolo": "3 days",
        "tappe": [
          "Days 1-2: as above",
          "Day 3: Roero and Monferrato, or Lake Orta",
          "Back to Turin, with the Susa Valley as an alternative"
        ]
      }
    ],
    zone: [
      {
        "nome": "Alba and surroundings",
        "perChi": "those who want food and truffle",
        "testo": "A small town, a handy base for the Langhe, but expensive in October. Slow trains, the car is better."
      },
      {
        "nome": "Agriturismi among the vines",
        "perChi": "those looking for quiet",
        "testo": "You sleep in the wineries themselves, with a view. You need a car and a booking, in high season prices rise."
      },
      {
        "nome": "Verona or Siena",
        "perChi": "those who tie wine to a city",
        "testo": "You sleep in the city and go to the wineries by car: great if you like monuments, but no hills in the evening."
      },
      {
        "nome": "Etna: Linguaglossa and Castiglione di Sicilia",
        "perChi": "those doing the volcano route",
        "testo": "Villages on the north slope, among the Nerello Mascalese contrade. Farm stays and wineries with rooms, an hour from Catania and half an hour from Taormina."
      }
    ],
    sapori: [
      {
        "nome": "Tajarin and raw meat",
        "testo": "The thin egg pasta of the Langhe and raw meat chopped with a knife. Eaten in all the osterias of Alba."
      },
      {
        "nome": "Vitello tonnato",
        "testo": "Piedmontese starter: cold veal with tuna sauce and capers."
      },
      {
        "nome": "Risotto all'Amarone",
        "testo": "A Valpolicella dish of risotto cooked in Amarone wine."
      },
      {
        "nome": "Bistecca and pici",
        "testo": "Florentine steak in Chianti; handmade pici in Montalcino and Montepulciano."
      },
      {
        "nome": "Pasta alla Norma",
        "testo": "Pasta with tomato, fried aubergine and salted ricotta, typical of Catania and Etna."
      },
      {
        "nome": "Pizzoccheri",
        "testo": "Buckwheat tagliatelle with cabbage, potatoes and cheese: a Valtellina dish."
      }
    ],
    attenzioni: [
      "Showing up at a winery without an appointment is mistake number one: many wineries receive only by booking, often a few days ahead.",
      "The driver does not taste: penalties for drunk driving are severe and there are checks in the wine zones. Plan a driver, taxi or shuttle.",
      "No more than two or three wineries a day, otherwise you lose taste and safety.",
      "In August many wineries close or reduce visits, while at harvest they fill up.",
      "In the famous zones (Barolo, Montalcino) lodging and tasting prices are high: consider Irpinia, Vulture, Valtellina and Etna.",
      "Buying at the winery costs less than at the wine shop and you speak to the person who made the wine."
    ],
    gite: [
      {
        "nome": "Pollenzo and Bra",
        "distanza": "about 15 km from Alba",
        "come": "By car",
        "testo": "The Savoy estate with the University of Gastronomic Sciences and the Wine Bank, then Bra, where Slow Food was born, for its raw sausage."
      },
      {
        "nome": "Lake Garda: Bardolino and Lazise",
        "distanza": "about 25 km from Valpolicella",
        "come": "By car or bus from Verona",
        "testo": "An afternoon by the lake, with Bardolino and Chiaretto in the wineries on the Verona shore."
      },
      {
        "nome": "San Galgano Abbey",
        "distanza": "about 35 km from Siena",
        "come": "By car",
        "testo": "The roofless Gothic abbey in the fields and, on the hill beside it, the Montesiepi rotunda with the sword in the stone."
      },
      {
        "nome": "Taormina from Etna",
        "distanza": "about 30 km from Castiglione di Sicilia",
        "come": "By car",
        "testo": "The ancient theatre with the volcano in the background and Corso Umberto, best in the morning before the crowds."
      }
    ],
    faq: [
      {
        "domanda": "Do winery visits need booking?",
        "risposta": "Yes, almost always. Wineries are working farms and receive by appointment: write or call a few days ahead, earlier at harvest time."
      },
      {
        "domanda": "How much does a tasting cost?",
        "risposta": "Usually between 20 and €40 per person, often deducted if you buy bottles. Historic wineries in Barolo and Montalcino cost more, lesser-known areas much less."
      },
      {
        "domanda": "When should I go?",
        "risposta": "September and October, at harvest time, or April to June. In August many wineries close or cut back on visits."
      },
      {
        "domanda": "What about the driver?",
        "risposta": "In Italy the limit is 0.5 grams per litre, zero for those who have held a licence for under three years, and there are checks in wine areas. Taste and spit, or hire a driver or a taxi."
      },
      {
        "domanda": "How many wineries can I visit in a day?",
        "risposta": "Two, three at most: one in the morning and one in the afternoon, with lunch in an osteria in between. Beyond that you taste without paying attention."
      },
      {
        "domanda": "Which route is cheapest?",
        "risposta": "Irpinia and Vulture: top-level Aglianico, wineries where the owner often receives you, and accommodation at a fraction of Langhe or Chianti prices."
      }
    ],
    esperienzeSlugs: ['degustazione-cantina'],
    tripSlugs: ['rotte-dei-vini-itinerario'],
    imageAlt: "Vine-covered hills around Castellina in Chianti with a farmhouse among the cypresses, Tuscany",
    immagine: '/images/italia/rotte-dei-vini.jpg',
  },
  {
    slug: 'torino',
    paeseSlug: 'italia',
    ordine: 13,
    nome: "Turin",
    tipologia: ['città d\'arte', 'musei', 'gastronomia'],
    giorniConsigliati: "2-3 days, plus the Langhe or the Susa Valley",
    visitataPersonalmente: true,
    introduzione:
      "It was the first capital of Italy, built on a Roman and then Baroque grid, with eighteen kilometers of arcades that let you cross it without ever getting rained on. It has the most important Egyptian museum in the world after Cairo, the Mole, the most improbable symbol ever adopted by a city, and a coffee and vermouth culture that was born here.",
    percheAndarci:
      "It's the most underrated major Italian city. It doesn't have the mass tourism of Florence or Venice, it has internationally ranked museums, it's wonderful on foot and you eat and drink as in few others, with the Alps at the end of the streets on clear days.",
    cosaVedere: [
      "The Egyptian Museum, second in the world only to Cairo's in importance of its collection",
      "The Mole Antonelliana with the National Cinema Museum and the panoramic elevator through the central void",
      "The Royal Palace, the Royal Museums and the Armory, with Guarini's restored Chapel of the Holy Shroud",
      "The Basilica of Superga on the hill, with the Savoy tombs and the Grande Torino memorial",
      "The Reggia di Venaria, a UNESCO site, with its gardens",
      "The Roman Quadrilateral and Porta Palazzo, the largest open-air market in Europe",
      "The historic cafés: the bicerin, vermouth and the aperitivo ritual were born here",
    ],
    cosaFare: [
      "The Egyptian Museum at opening, with at least three hours available",
      "Going up the Mole in the elevator that crosses the void of the dome, an experience in itself",
      "An aperitivo in a historic café, in Turin a ritual with precise rules for two centuries",
      "Going up to Superga on the historic rack tram, and taking the loop around the hill",
      "The Porta Palazzo market in the morning, the largest open-air market in Europe",
    ],
    doveDormire:
      "The center inside the Baroque quadrilateral is very convenient and you can walk everywhere. San Salvario, behind Porta Nuova, has the best prices and evening life. The Roman Quadrilateral for atmosphere. The city is well served by the metro and trams: location matters less than in Rome or Naples.",
    doveMangiare:
      "Piedmontese cuisine is among the richest in Italy: agnolotti del plin, vitello tonnato, raw meat chopped with a knife, bagna càuda (in winter, and eaten in a group), finanziera for the brave. Then there's the sweet and drinking side, which in Turin is identity: the **bicerin** (coffee, chocolate and milk cream, served in layers in the glass), the gianduiotto, grissini, born here, and **vermouth**, invented in Turin in the eighteenth century. The aperitivo with buffet has been done here for two centuries.",
    comeArrivare:
      "High-speed rail: Torino Porta Nuova and Porta Susa are in the city, an hour from Milan and four and a half from Rome. **Caselle** airport is 16 km out: the Arriva bus reaches Porta Susa and Porta Nuova in 45-50 minutes for €7.50 (€1 more on board), every 15-30 minutes; the Flibco bus runs direct to Porta Nuova in about 30 minutes, from €3.99 online; the SFM A train reaches Torino Dora in about 20 minutes; taxis charge a maximum of about €40 to the centre.",
    comeSpostarsi:
      "On foot under the arcades, which cover the center for kilometers. Automatic metro (one line) and one of the most extensive tram networks in Italy. **Watch out for the central ZTL**, active on weekdays with cameras.",
    periodoMigliore:
      "April-June and September-November. Winter is cold and foggy but the city works very well and the museums are empty; summer is muggy and in August Turin empties. In November there's the Salone del Gusto in even-numbered years and the truffle fair in Alba an hour away.",
    costi:
      "The Egyptian Museum has a modest ticket for its caliber; the **Torino+Piemonte Card** covers dozens of museums and pays off from two days up. For lodging and restaurants the city costs quite a bit less than Milan. Rough daily budget per person, sharing a double room: low €60-90, mid €120-170, high over €250.",
    erroriDaEvitare: [
      "Giving the Egyptian Museum one hour: it takes at least three, and it's the most important Egyptian collection in the world after Cairo's",
      "Skipping the hill: Superga and the scenic loop are half the city's character and almost no visitor goes up",
      "Driving into the center without knowing the ZTL",
      "Treating it only as a stopover on the way to the Langhe: Turin holds up for two full days",
      "Expecting a \"postcard\" city: Turin is rigorous, geometric and a little severe, and people like it for that",
    ],
    miaEsperienza:
      "Turin is the major Italian city that arrives like a gift: nobody tells you to go, then you go and it holds up for two full days without effort. The centerpiece is the Egyptian Museum, and it's enormous: the second Egyptian collection in the world after Cairo, with whole statues, papyri and the tomb of Kha and Merit reconstructed with all the grave goods found intact. It takes three hours, and that's not a figure of speech. The Mole, on the other hand, is the most absurd thing: born as a synagogue, never used as one, turned into the symbol of the city, and today a cinema museum with a transparent-cabin elevator that rises through the void of the dome, above the heads of visitors lying on sofas watching film clips. Then there's the part almost nobody does, the hill: you take the rack tram and go up to Superga, where the Savoy tombs are and, at the back, the wall the Grande Torino plane crashed into in 1949. And in the evening the aperitivo, far from the Milanese fashion: the historic cafés with marble counters where you drink a vermouth made a hundred meters away.",
    luoghi: [
      {
        "nome": "Museo Egizio",
        "testo": "One of the most important Egyptian collections outside Cairo, born in 1824 from the nucleus gathered by consul Drovetti. The piece not to miss is the tomb of Kha and Merit, found intact in 1906 with all its grave goods. Then the Temple of Ellesiya, the Gallery of the Kings and the Papyrus of the Gold Mines.",
        "come": "Right in the centre, on foot from Piazza Castello or Piazza San Carlo. Tickets must be bought online, with a time slot. Audioguide or app to understand the pieces.",
        "quando": "Open every day: Monday 9-14, Tuesday-Friday and Sunday 9-18:30, Saturday 9-20; on some days there are special evening openings, on the website. Early morning or Saturday evening to avoid the crowds. The Historic Rooms have been temporarily closed since 12 December 2025: see the notice on the website.",
        "tempo": "3 hours, better 4",
        "costo": "€18 full price (2026)",
        "orari": "Monday 9am-2pm; Tuesday-Friday and Sunday 9am-6:30pm; Saturday 9am-8pm. Open every day.",
        "lat": 45.06833,
        "lng": 7.68444,
        "url": "https://www.museoegizio.it/",
        "consiglio": "Book the time slot online, especially on weekends and long weekends. Keep the Gallery of the Kings for the end, when your legs are tired."
      },
      {
        "nome": "Mole Antonelliana and the National Cinema Museum",
        "testo": "Started in 1863 as a synagogue and never used as one, it is the symbol of the city. Inside is the cinema museum, laid out in a spiral around the central hall, with reclining red armchairs in the middle. The glass panoramic lift rises through the void to the little temple at the top.",
        "come": "On via Montebello, on foot from Piazza Castello. Museum, lift or combined ticket, with a time slot.",
        "quando": "On clear days the lift sells out: book ahead. Check the website for works or reduced opening.",
        "tempo": "2-3 hours with the lift",
        "costo": "museum €18, lift €9, combined €23 (2026); until 8 December 2026 the museum alone is reduced to €16 for everyone while a new exhibition is set up",
        "orari": "Museum and lift 9am-7pm, closed Tuesdays. The ticket office closes an hour earlier; the last lift down is ten minutes before closing.",
        "lat": 45.06898,
        "lng": 7.69324,
        "url": "https://www.museocinema.it/",
        "consiglio": "The combined ticket pays off if you do everything. On a clear day you can see Monviso behind the Alpine arc."
      },
      {
        "nome": "Royal Museums and the Chapel of the Holy Shroud",
        "testo": "Royal Palace, Royal Armory, Galleria Sabauda and Guarini's Chapel of the Holy Shroud, with its dome of stacked hexagons, reopened after the restoration that followed the 1997 fire. The Shroud is not on display: you see the chapel, not the cloth.",
        "come": "In Piazza Castello, entrance from the courtyard. One ticket for the whole complex. You can walk around alone, the rooms have clear panels.",
        "quando": "Open Thursday to Tuesday, 9-19, closed on Wednesdays. On the first Sunday of the month entry is free with no booking: tickets are only issued at the ticket office on the day.",
        "tempo": "3 hours",
        "costo": "€15 full price (2026)",
        "orari": "Thursday to Tuesday 9am-7pm. Closed Wednesdays.",
        "lat": 45.0727,
        "lng": 7.686,
        "url": "https://museireali.cultura.gov.it/",
        "consiglio": "Two hours are enough for the Royal Palace, Armory and chapel: the Galleria Sabauda is for lovers of old paintings."
      },
      {
        "nome": "Palazzo Madama",
        "testo": "In the middle of Piazza Castello stands a building with two faces: at the back a medieval castle built on a Roman gate, at the front Juvarra's Baroque façade with its grand staircase. It was the seat of the first Senate of the Kingdom of Italy. Today it houses the Civic Museum of Ancient Art, with paintings, sculpture, ceramics and goldwork from the Middle Ages to the 18th century.",
        "come": "On Piazza Castello, on foot from the centre. Juvarra's staircase can be seen just by stepping into the entrance hall.",
        "quando": "Morning or early afternoon. It pairs with the Royal Museums, across the square.",
        "tempo": "1 hour 30 minutes",
        "costo": "€10 full price, €5 for the garden only (2026)",
        "orari": "Monday and Wednesday to Sunday 10am-6pm; closed Tuesdays. The ticket office closes an hour earlier.",
        "lat": 45.07094,
        "lng": 7.68578,
        "url": "https://www.palazzomadamatorino.it/",
        "consiglio": "Climb the tower when it's open: the view over Piazza Castello and Via Po is among the best in the centre."
      },
      {
        "nome": "Piazza San Carlo and Via Roma",
        "testo": "Turin's \"drawing room\": a Baroque square enclosed by arcades, with the twin churches of Santa Cristina and San Carlo on one side and the equestrian statue of Emanuele Filiberto, the \"caval 'd brons\", in the middle. Some of the city's historic cafés are under the arcades. Via Roma links it to Porta Nuova station, with shops under the arches.",
        "come": "On foot from Porta Nuova along Via Roma, ten minutes, or from Piazza Castello.",
        "quando": "Morning for a coffee, evening for aperitivo.",
        "tempo": "30 minutes, longer with a café stop",
        "costo": "free",
        "lat": 45.0677,
        "lng": 7.68257
      },
      {
        "nome": "Turin Cathedral",
        "testo": "The city's only Renaissance church, from the late 15th century, in white marble, with a brick bell tower beside it. Behind the altar opens Guarini's Chapel of the Holy Shroud, visited from the Royal Museums. The Shroud is kept here in a case and is not on view, except during special exhibitions.",
        "come": "On Piazza San Giovanni, behind the Royal Palace. Free entry outside services.",
        "quando": "Morning, together with the Royal Museums and Porta Palatina, five minutes away.",
        "tempo": "20 minutes",
        "costo": "free entry",
        "lat": 45.07339,
        "lng": 7.68522
      },
      {
        "nome": "Roman Quadrilateral and Porta Palazzo",
        "testo": "The oldest part of the city, with the Roman orthogonal grid and the first-century Porta Palatina, with its towers still standing. Nearby is Porta Palazzo, one of the largest open-air markets in Europe.",
        "come": "On foot from Piazza Castello. The market is in Piazza della Repubblica.",
        "quando": "Market in the morning, Monday to Saturday. In the evening the Quadrilateral is the aperitivo district.",
        "tempo": "2 hours",
        "costo": "free entry",
        "lat": 45.07559,
        "lng": 7.683,
        "consiglio": "At the market you can also buy the day's fruit and the spices from the North African stalls. Watch your pockets in the crowd."
      },
      {
        "nome": "Historic cafés and bicerin",
        "testo": "Turin invented the bicerin: coffee, chocolate and milk cream in layers, not to be stirred. You drink it in a glass at Caffè Al Bicerin, open since 1763, or in one of the cafés of Piazza San Carlo and the Galleria Subalpina. The vermouth aperitivo ritual was born here too.",
        "come": "All in the center, on foot. Caffè Al Bicerin is in Piazza della Consolata, small and with few tables.",
        "quando": "Bicerin in the morning or afternoon, vermouth from 6 pm. At Al Bicerin there is often a queue on weekends.",
        "tempo": "1 hour per stop",
        "costo": "you pay for what you order",
        "lat": 45.07624,
        "lng": 7.67898,
        "consiglio": "The bicerin is not stirred: you drink it in layers, and each sip changes."
      },
      {
        "nome": "Basilica di Superga and the rack tram",
        "testo": "Juvarra's basilica on the hill east of the Po, with the Savoy tombs in the crypt. At the back is the Grande Torino memorial, where the plane crashed in 1949. From the terrace you see the city and the Alps.",
        "come": "Historic rack railway from Sassi station, reached by GTT public transport from the centre, with hourly departures. On Wednesdays the railway does not run.",
        "quando": "Departures from Sassi every hour from 10:00 to 18:00, last ride down from Superga at 18:30; updated times on the GTT website. A clear day, ideally the afternoon for the light on the Alps.",
        "tempo": "2-3 hours including the ride",
        "costo": "rack railway: €4 single and €6 return on weekdays, €6 and €9 on Saturdays and holidays (2026)",
        "orari": "Rack railway: departures from Sassi every hour 10am-6pm, last descent from Superga 6:30pm. Not running on Wednesdays.",
        "lat": 45.08062,
        "lng": 7.76737,
        "url": "https://www.gtt.to.it/cms/turismo/sassisup",
        "consiglio": "A walk along the ridge behind the basilica costs nothing and gives the best view. The return ticket is better value than two singles."
      },
      {
        "nome": "Reggia di Venaria",
        "testo": "Savoy hunting residence, a UNESCO site, with Juvarra's Galleria Grande, the Chapel of Sant'Uberto and the gardens. The complex is huge and also hosts exhibitions.",
        "come": "About ten kilometres from Turin, reached by train, bus or car: connections on the official site. Booking a timed entry is recommended.",
        "quando": "Open Tuesday to Sunday, closed on Mondays; hours for the palace, exhibitions and gardens change through the year. The gardens and park are fine in uncertain weather, but the rooms need a free day.",
        "tempo": "half a day, a full day with the gardens",
        "costo": "Palace and Gardens €18 full price, Gardens only €6 (2026)",
        "orari": "Closed Mondays except public holidays. Palace: Tuesday-Friday 9:30am-5pm, Saturday, Sunday and holidays 9:30am-6:30pm; Gardens 9:30am-5pm. Last entry an hour before closing (winter hours 2026).",
        "lat": 45.13528,
        "lng": 7.62528,
        "url": "https://www.lavenaria.it/",
        "consiglio": "It needs a full morning: give it an extra day rather than squeezing it between the Egyptian Museum and the Mole."
      },
      {
        "nome": "National Museum of the Risorgimento and Palazzo Carignano",
        "testo": "Palazzo Carignano, by Guarini, has an undulating brick façade unlike anything else in the city. Inside is the Risorgimento museum, Italy's largest on the subject, with the chamber of the first Subalpine Parliament preserved as it was. For anyone who wants to understand why Turin was the first capital.",
        "come": "On Piazza Carignano, next to the Egyptian Museum.",
        "quando": "Afternoon, after the Egyptian Museum. Closed Mondays.",
        "tempo": "1 hour 30 minutes",
        "orari": "Tuesday to Sunday 10am-6pm.",
        "lat": 45.06901,
        "lng": 7.68559,
        "url": "https://www.museorisorgimentotorino.it/",
        "consiglio": "Even without going into the museum, the façade is best seen from the square."
      },
      {
        "nome": "National Automobile Museum (MAUTO)",
        "testo": "One of the oldest car museums in the world, in Fiat's home city. It tells the story of the car from steam carriages to Formula 1, with about two hundred original vehicles in a modern layout. It holds the interest of non-enthusiasts too.",
        "come": "Corso Unità d'Italia 40, along the Po south of the centre. Metro to Lingotto, then about ten minutes on foot.",
        "quando": "Afternoon or a rainy day. On Mondays it closes at 2pm.",
        "tempo": "2 hours",
        "orari": "Monday 10am-2pm; Tuesday to Sunday 10am-7pm. The ticket office closes an hour earlier.",
        "lat": 45.03185,
        "lng": 7.67139,
        "url": "https://www.museoauto.com/",
        "consiglio": "It pairs with the Lingotto, the former Fiat factory with the test track on its roof, a few minutes away."
      },
      {
        "nome": "Monte dei Cappuccini and Parco del Valentino",
        "testo": "On the hill above the Po, the Monte dei Cappuccini gives the classic view with the Mole and the Alps behind. Lower down, the Parco del Valentino follows the river and holds the Borgo Medievale, a nineteenth-century reconstruction done with philological rigor.",
        "come": "On foot from Piazza Vittorio Veneto, with a short climb. The Valentino is to the south, along the Po.",
        "quando": "Clear day, better in the late afternoon. The park is always open.",
        "tempo": "2 hours",
        "costo": "free",
        "lat": 45.05958,
        "lng": 7.69745,
        "consiglio": "Go up in the late afternoon light, then walk down towards the river."
      }
    ],
    programmi: [
      {
        "titolo": "1 day",
        "tappe": [
          "Morning: Egyptian Museum, booked ahead, at least 3 hours.",
          "Lunch: agnolotti del plin in a trattoria in the centre.",
          "Afternoon: Piazza Castello, Royal Museums and the Chapel of the Holy Shroud (not Wednesdays), then the cathedral.",
          "Evening: bicerin or vermouth on Piazza San Carlo, aperitivo in the Quadrilatero."
        ]
      },
      {
        "titolo": "2 days",
        "tappe": [
          "Day 1: as above.",
          "Day 2 morning: Porta Palazzo and the Quadrilatero, then the Mole with museum and lift (not Tuesdays).",
          "Afternoon: rack railway to Superga (not Wednesdays) or Monte dei Cappuccini and the Valentino.",
          "Evening: Piedmontese dinner, tajarin or vitello tonnato, in San Salvario."
        ]
      },
      {
        "titolo": "3 days",
        "tappe": [
          "Days 1 and 2: as above.",
          "Day 3 morning: Reggia di Venaria with its gardens (not Mondays).",
          "Afternoon: Palazzo Madama (not Tuesdays) or the Automobile Museum.",
          "Evening: bagna càuda in winter, otherwise a vermouth in a historic café."
        ]
      }
    ],
    zone: [
      {
        "nome": "Historic center, between Piazza Castello and Piazza San Carlo",
        "perChi": "those who want to walk everywhere",
        "testo": "You walk under the arcades, with museums and cafés a few minutes away. Hotels cost more, evenings are quiet. It is walkable from Porta Nuova station.",
        "fascia": "€110-200"
      },
      {
        "nome": "San Salvario",
        "perChi": "those looking for lower prices and nightlife",
        "testo": "The district behind Porta Nuova, with bars and restaurants. Noisier at weekends and late at night, walkable from the centre.",
        "fascia": "€70-130"
      },
      {
        "nome": "Roman Quadrilateral",
        "perChi": "those looking for atmosphere",
        "testo": "Ancient alleys, aperitivos and bars. Very lively and noisy in the evening, close to Porta Palazzo.",
        "fascia": "€90-170"
      }
    ],
    sapori: [
      {
        "nome": "Agnolotti del plin",
        "testo": "Small pasta stuffed with meat, pinched by hand, also served in a napkin with no sauce. Found in the Piedmontese trattorias of the center."
      },
      {
        "nome": "Vitello tonnato and raw meat",
        "testo": "Typical starters: vitello tonnato with tuna and caper sauce, and raw meat chopped with a knife with oil and lemon."
      },
      {
        "nome": "Bicerin",
        "testo": "Coffee, chocolate and milk cream in three layers. At Caffè Al Bicerin and in the historic cafés."
      },
      {
        "nome": "Gianduiotto",
        "testo": "Chocolate made with Piedmontese hazelnuts, born in the nineteenth century when cocoa was scarce. In all the chocolate shops of the center."
      },
      {
        "nome": "Vermouth",
        "testo": "Invented in Turin in the eighteenth century. Drunk in the historic cafés and in the bars of the Quadrilateral with the aperitivo."
      },
      {
        "nome": "Bagna càuda",
        "testo": "Hot sauce of garlic, anchovies and oil in which raw and cooked vegetables are dipped. A winter dish, eaten in a group."
      }
    ],
    attenzioni: [
      "The central ZTL has cameras and weekday hours: do not drive in without checking the times on the city's website. Better to park outside or in an underground garage.",
      "The Egyptian Museum and the Mole are visited with an online ticket for a time slot: on weekends and long weekends the slots run out. Book a few days ahead.",
      "The Royal Museums are closed on Wednesday and the Superga tram is stopped the same day. The Reggia di Venaria closes on Monday.",
      "The Shroud is not on display, except in extraordinary expositions: anyone going to Turin to see it will be disappointed. You visit Guarini's chapel.",
      "At Porta Palazzo and on crowded public transport, watch out for pickpockets.",
      "A tourist tax is charged in Turin: check the amount on the city's website or with the hotel."
    ],
    gite: [
      {
        "nome": "Sacra di San Michele",
        "distanza": "about 40 km",
        "come": "By car towards the Susa Valley, up to the car park below the abbey. By train to Sant'Ambrogio di Torino, then about an hour and a half's climb on foot.",
        "testo": "The abbey perched on top of Monte Pirchiriano, the symbol of Piedmont, with the Staircase of the Dead cut into the rock and views over the valley and the Alps."
      },
      {
        "nome": "Alba and the Langhe",
        "distanza": "about 1 hour by car",
        "come": "By car via the A6 and the Asti-Cuneo motorway; by train changing at Bra, slower. The hills need a car.",
        "testo": "The UNESCO wine hills: Alba with its medieval towers, Barolo, La Morra with its lookout over the vineyards. In autumn there's the International White Truffle Fair."
      },
      {
        "nome": "Stupinigi Hunting Lodge",
        "distanza": "about 10 km",
        "come": "GTT city bus from the centre, or about twenty minutes by car.",
        "testo": "The Savoy hunting lodge designed by Juvarra, with an elliptical central hall and a bronze stag on the dome. It is one of the UNESCO Savoy residences."
      }
    ],
    faq: [
      {
        "domanda": "How many days do you need in Turin?",
        "risposta": "Two full days for the Egyptian Museum, the Mole, the Royal Museums and the hill. A third gives time for the Reggia di Venaria or a trip to the Langhe."
      },
      {
        "domanda": "Do you need to book the Egyptian Museum?",
        "risposta": "Yes, it's best to buy a timed ticket online: the ticket desk only sells what's left, and at weekends places run out."
      },
      {
        "domanda": "Is the Torino+Piemonte Card worth it?",
        "risposta": "For two days or more with at least three or four museums, usually yes. For a single day with the Egyptian Museum and the Mole, check it against the individual ticket prices."
      },
      {
        "domanda": "Can you see the Shroud in Turin?",
        "risposta": "No, except during the special exhibitions announced by the diocese. You can visit Guarini's Chapel of the Holy Shroud, inside the Royal Museums."
      },
      {
        "domanda": "Which museums close on which day?",
        "risposta": "The Royal Museums and the Superga railway on Wednesdays, the Mole and Palazzo Madama on Tuesdays, the Reggia di Venaria on Mondays. The Egyptian Museum is open daily, on Mondays mornings only."
      },
      {
        "domanda": "Turin or the Langhe as a base?",
        "risposta": "Turin for the city and the museums, without a car. For wine, hills and truffles, better to sleep in Alba or a Langhe village, with a car."
      }
    ],
    esperienzeSlugs: ['museo-egizio'],
    tripSlugs: ['torino-2-giorni'],
    imageAlt: "The Royal Gardens and the rooftops of Turin seen from the top of the Mole Antonelliana",
    immagine: '/images/italia/torino.jpg',
  },
  {
    slug: 'costiera-amalfitana',
    paeseSlug: 'italia',
    ordine: 14,
    nome: "Amalfi Coast",
    tipologia: ['mare', 'paesaggi', 'trekking'],
    giorniConsigliati: "4-5 days",
    visitataPersonalmente: true,
    introduzione:
      "Fifty kilometers of sheer coastline between Sorrento and Salerno, a UNESCO site as a **cultural landscape**, that is for the way people terraced it with lemons and vines on impossible slopes. Thirteen towns clinging to the rock, linked by a state road that is both the most beautiful and the most cursed in Italy.",
    percheAndarci:
      "Such a close relationship between mountain and sea doesn't exist elsewhere in the Mediterranean: you go from six hundred meters of altitude to the sea in two kilometers as the crow flies. And above the road, on the trails, there's a completely different coast from the one the tour buses see.",
    cosaVedere: [
      "Positano, vertical and photogenic, which you walk down and climb back up with your legs",
      "Amalfi with the Cathedral and the Cloister of Paradise, and Ravello with Villa Cimbrone and Villa Rufolo",
      "The **Path of the Gods** (Sentiero degli Dei), from Bomerano to Nocelle: the coast seen from above",
      "The Valle delle Ferriere above Amalfi, with giant ferns that survived from the Ice Age",
      "The Fjord of Furore and the Emerald Grotto",
      "Atrani, the smallest municipality in Italy by area, two hundred meters from Amalfi and with nobody in it",
      "Cetara, a fishing village with its colatura di alici, and Vietri with its ceramics",
    ],
    cosaFare: [
      "The Path of the Gods, the best thing on the Coast (see the dedicated experience page)",
      "Getting around by ferry instead of by car: in summer it's the only sensible choice",
      "The Scala Fenicia or the Lemon trails between Maiori and Minori, which almost nobody does",
      "An evening in Ravello, which sits four hundred meters above the coast and is another world compared with the bottom",
    ],
    doveDormire:
      "**Sleeping in Naples or Salerno and taking day trips costs a fraction** of staying in Positano or Amalfi in season. For those who want to stay on the coast: Praiano and Minori have far more human prices than Positano and Amalfi, with the same coast. Ravello is something else: higher, quieter, more expensive.",
    doveMangiare:
      "Blue fish, not noble fish: here the tradition is that of the fishermen. The **colatura di alici di Cetara**, heir to Roman garum, is used on spaghetti with garlic, oil and parsley and must not be cooked. Then scialatielli with seafood, mozzarella in myrtle leaves and lemons: the Amalfi sfusato is huge and is eaten even in salads. Limoncello is everywhere and almost always industrial: the good one is bought from producers. **On the seafront in Positano and Amalfi you pay for the location**, not the dish.",
    comeArrivare:
      "You land at **Naples Capodichino**: the Alibus reaches Molo Beverello, for ferries and hydrofoils, in about 35-45 minutes for €5; the Curreri bus goes direct to Sorrento in 75-90 minutes, about €10, with few runs between 9am and 7:30pm. From Sorrento SITA buses continue along the coast. By train, best to arrive at **Salerno**, on the high-speed line: from there the ferry to Amalfi runs in season, about €9-15 one way. Driving is not recommended.",
    comeSpostarsi:
      "**The ferry beats the car and the bus in every season.** The Amalfi state road is a two-lane road with narrow lanes, hundreds of hairpin turns and no parking: in summer it's a continuous jam, with queues of hours. SITA buses are cheap and scenic but full. **In high season on some stretches there are alternating license plate days**: it's worth finding out beforehand. The scooter is the alternative for those who feel up to it.",
    periodoMigliore:
      "**May-June and September-early October.** July and August are saturated, with the state road blocked and prices at their peak. From November to March the coast empties: beautiful and silent, with many places closed and the sea out of play. April and October are excellent for the trails.",
    costi:
      "Among the most expensive areas in Italy in high season. The Path of the Gods is free; Villa Cimbrone and Villa Rufolo in Ravello have modest tickets; ferries cost a few euros a ride and are the best investment of the trip. Rough daily budget per person in high season, sharing a double room: low €100-140, mid €180-260, high over €400.",
    erroriDaEvitare: [
      "**Coming by car in July or August.** It's the mistake that ruins the most vacations on the Coast: the state road is blocked, parking costs absurd amounts where it exists, and you spend the day in line",
      "Sleeping in Positano or Amalfi without knowing that in Praiano or Minori you spend half with the same coast",
      "Doing only the bottom: Ravello sits at four hundred meters and the trails above the road are another coast",
      "Stopping at Positano and Amalfi and skipping Atrani, which is two hundred meters from Amalfi, is the smallest municipality in Italy and has nobody in it",
      "Doing the Path of the Gods in the wrong direction: from Bomerano to Nocelle it's downhill, the other way it's uphill all the way",
      "Cooking the colatura di alici, which should be added raw",
    ],
    miaEsperienza:
      "The Coast has a problem called state road 163: a two-lane road, very narrow, carved into the rock, with buses passing each other with their mirrors folded in, and in summer a continuous queue from Sorrento to Salerno. Anyone who comes by car in August spends the vacation standing still, and that alone is enough to ruin one of the most beautiful places in the Mediterranean. The solution is mundane and almost nobody uses it: **the ferry**. It costs a few euros, connects all the towns and you arrive from the sea, which is also the right way to look at this coast: the towns were built to be seen from there. The second thing that changes the trip is going up. Above the road there's a coast of trails, terraces and mule tracks that linked the towns before the state road existed: the **Path of the Gods** runs five hundred meters above the sea with Positano below and Capri on the horizon, takes three hours, is free and only a tiny fraction of the people crowding the seafront go. From up there you also understand why it's a UNESCO site: those lemon terraces on forty-percent slopes were built by someone, by hand, over the centuries.",
    luoghi: [
      {
        "nome": "Positano",
        "testo": "The most photographed town on the coast: pastel houses stacked up a ravine that drops to the Spiaggia Grande. You walk down from the road through stairs and shops, and walk back up with your legs.",
        "come": "From Amalfi by ferry or SITA bus along the coast road. Driving is not advisable: parking is scarce and expensive.",
        "quando": "Early morning or after 5 pm, when day-trippers leave. July and August are packed.",
        "tempo": "3-4 hours",
        "lat": 40.62829,
        "lng": 14.48427,
        "consiglio": "For swimming, Fornillo beach, west of the Spiaggia Grande, is less crowded and reached on foot along the seaside path."
      },
      {
        "nome": "Amalfi: Duomo and Chiostro del Paradiso",
        "testo": "The Duomo di Sant'Andrea sits at the top of a flight of steps above the harbor square, with a mosaic facade and a Byzantine bronze door. Next to it is the 13th-century Chiostro del Paradiso, with interlaced Arab-style arches. Amalfi was a maritime republic before Pisa and Genoa.",
        "come": "From the ferry pier it is a few minutes on foot. The ticket covers the cloister, the Basilica of the Crucifix and the museum; the cathedral is entered from the stairway.",
        "quando": "Hours and days change with religious services. Best in the morning, before the tour buses.",
        "tempo": "1 hour",
        "lat": 40.63474,
        "lng": 14.60305,
        "consiglio": "Climb the steps and turn around: the square seen from above is the best photo in town."
      },
      {
        "nome": "Ravello: Villa Rufolo and Villa Cimbrone",
        "testo": "Ravello sits high above the coast and moves at another pace: silence, gardens and viewpoints. Villa Rufolo, from the 13th century, has the Moorish tower and the garden over the void where the music festival is held. Villa Cimbrone has the Terrace of Infinity, with statues looking out to sea.",
        "come": "From Amalfi by SITA bus, or on foot via the Scala Fenicia (a path with many steps). The two villas are linked on foot through the centre.",
        "quando": "Villa Rufolo is open daily, with longer hours in season. After 5 pm the light on the Belvedere is best. The festival changes closing times.",
        "tempo": "half a day",
        "costo": "Villa Rufolo €8 full price, tickets on site only (2026); Villa Cimbrone has a separate ticket",
        "orari": "Villa Rufolo daily 9am-5pm, last entry 4:30pm (hours from 3 November 2026; longer in season).",
        "lat": 40.64867,
        "lng": 14.61269,
        "url": "https://www.fondazioneravello.com/villa-rufolo/",
        "consiglio": "Check prices on the villas' official sites before you go, and see them in this order: Rufolo in the morning, Cimbrone at sunset."
      },
      {
        "nome": "Sentiero degli Dei",
        "testo": "One of the finest scenic walks on the coast, from Bomerano (Agerola) to Nocelle, at mid-height, with Positano and Capri on the horizon. It is about 8 km, between 630 and 30 metres above sea level, and takes three to four hours, mostly downhill.",
        "come": "SITA bus from Amalfi to Bomerano, then walk to Nocelle. From Nocelle a long staircase goes down to Positano, or you stop and take the bus.",
        "quando": "Spring and autumn. In summer start at dawn: the path has little shade.",
        "tempo": "3-4 hours plus the descent to Positano",
        "costo": "free",
        "lat": 40.6297,
        "lng": 14.53836,
        "consiglio": "Do it from Bomerano to Nocelle, not the other way round: it's all downhill and the sea is in front of you. Hiking shoes and water."
      },
      {
        "nome": "Atrani",
        "testo": "A village of fewer than a thousand people, right next to Amalfi, squeezed into a gorge with its square opening onto the sea under an arch. White houses, stepped lanes, the church of the Maddalena. Hardly anyone stops.",
        "come": "On foot from Amalfi along the coast road and then down the steps, or through the underpass near the pier.",
        "quando": "All day. In the evening, after the day-trippers have left, it is very quiet.",
        "tempo": "1 hour",
        "costo": "free",
        "lat": 40.6369,
        "lng": 14.60754,
        "consiglio": "An aperitivo in the square, with local kids playing football under the arch."
      },
      {
        "nome": "Praiano",
        "testo": "A long, scattered village on the coast between Positano and Amalfi, quieter and cheaper than both. It has small coves reachable on foot or by boat, such as Marina di Praia, and the church of San Gennaro with its majolica dome. From here the whole coast is visible as far as Positano.",
        "come": "SITA bus along the coast road from Positano or Amalfi; in season also by ferry. The village is steep and you get around on foot by stairs.",
        "quando": "Afternoon for a swim in a cove, sunset for the view of Positano.",
        "tempo": "half a day",
        "lat": 40.61111,
        "lng": 14.53333,
        "consiglio": "For a swim, Marina di Praia: a small beach at the bottom of a gorge, with boats and few beach clubs."
      },
      {
        "nome": "Furore and its fjord",
        "testo": "Furore is a village scattered over a deep ravine: the Fiordo is a cleft in the rock with a small pebble beach under a bridge on the coast road. The village is known for its murals and terraced vineyards on the rock.",
        "come": "SITA bus from Amalfi or Positano to Furore, then a staircase goes down to the Fiordo. By boat from Amalfi with water taxis.",
        "quando": "Calm sea is needed to go down safely; avoid windy days. Late morning for the light on the ravine.",
        "tempo": "1-2 hours",
        "lat": 40.62139,
        "lng": 14.54944,
        "consiglio": "Arrive by sea in peak periods, to avoid the stalled road and the staircase in the midday heat."
      },
      {
        "nome": "Emerald Grotto",
        "testo": "A sea cave at Conca dei Marini, where light enters through an underwater opening and turns the sea green. It's visited in a rowing boat inside, past stalactites and a submerged ceramic nativity scene.",
        "come": "From the coast road you go down by lift or by stairs; in season there are boats from Amalfi.",
        "quando": "Only with a calm sea; the green light is strongest around midday.",
        "tempo": "1 hour",
        "lat": 40.61492,
        "lng": 14.56759
      },
      {
        "nome": "Paper Museum, Amalfi",
        "testo": "A historic paper mill at the end of the Valle dei Mulini, where handmade cotton-rag paper was produced using the stream's water. You see the vats, presses and hammers still in working order, and at the end you try making a sheet.",
        "come": "On foot from the cathedral, walking up the main street towards the valley for about ten minutes.",
        "quando": "Any time, even when the sea is rough.",
        "tempo": "45 minutes",
        "lat": 40.63972,
        "lng": 14.59968,
        "consiglio": "It pairs with the start of the Valle delle Ferriere, which begins just above."
      },
      {
        "nome": "Valle delle Ferriere",
        "testo": "A damp gorge above Amalfi where rare ferns survive, relics of colder eras. The trail follows the Canneto stream among the remains of old ironworks and paper mills. It is a nature reserve.",
        "come": "From Amalfi walk up a trail, or start from Pontone (Scala). The loop needs hiking shoes.",
        "quando": "All year; cool and shaded in summer. After heavy rain it can be slippery or have closed sections.",
        "tempo": "3 hours",
        "lat": 40.6495,
        "lng": 14.5742,
        "consiglio": "A good outing on hot days or when the sea is rough and the coast is not pleasant."
      },
      {
        "nome": "Cetara",
        "testo": "A tuna and anchovy fishing village toward Salerno, far from the crowds. This is where colatura di alici is made, heir of Roman garum. The little harbor and beach belong to a real town.",
        "come": "SITA bus from Amalfi or Salerno; ferry in season. You can walk round it in an hour.",
        "quando": "All year. Lunch is the right time, with restaurants full of locals.",
        "tempo": "2 hours",
        "lat": 40.64756,
        "lng": 14.70091,
        "consiglio": "Buy the colatura straight from a producer, in a sealed bottle, and take it home."
      },
      {
        "nome": "Vietri sul Mare",
        "testo": "The first village on the coast coming from Salerno, famous for painted ceramics: workshops, façades and the dome of the church of San Giovanni Battista are covered in majolica. It is smaller and quieter than the others, with a beach at the Marina.",
        "come": "SITA bus or regional train from Salerno, a few minutes; in season also by ferry.",
        "quando": "Morning, when the workshops are open.",
        "tempo": "2 hours",
        "lat": 40.67222,
        "lng": 14.72778,
        "consiglio": "Buy ceramics in workshops where you can see the painting: a bit more expensive, but made on the spot."
      }
    ],
    programmi: [
      {
        "titolo": "1 day",
        "tappe": [
          "Arrive in Amalfi by ferry from Salerno or Positano, before the coaches.",
          "Cathedral and Cloister of Paradise, then a walk to Atrani.",
          "Lunch in Amalfi away from the seafront.",
          "SITA bus to Ravello in the afternoon, Villa Rufolo and Villa Cimbrone.",
          "Ferry back before evening."
        ]
      },
      {
        "titolo": "2 days",
        "tappe": [
          "Day 1: Path of the Gods from Bomerano to Nocelle, down to Positano, swim and dinner.",
          "Day 2: ferry Positano-Amalfi, cathedral, Paper Museum and Atrani.",
          "Ravello in the afternoon, back by bus or on foot down the steps to Atrani.",
          "Dinner in Cetara if staying near Salerno."
        ]
      },
      {
        "titolo": "3 days",
        "tappe": [
          "Day 1: Positano and Praiano, swim at Marina di Praia.",
          "Day 2: Path of the Gods, then Furore and the Emerald Grotto if the sea is calm.",
          "Day 3: Amalfi and the Valle delle Ferriere in the morning, Ravello at sunset.",
          "Optional: half a day in Cetara and Vietri sul Mare for the ceramics."
        ]
      }
    ],
    zone: [
      {
        "nome": "Praiano",
        "perChi": "anyone who wants the coast at half the price",
        "testo": "Quieter and cheaper than Positano, with coves reachable on foot. The village is long and steep: wear good shoes. You reach the ferries on foot or by bus.",
        "fascia": "€150-300"
      },
      {
        "nome": "Positano and Amalfi",
        "perChi": "those who want to be in the middle and can spend",
        "testo": "Convenient for everything, but expensive and very crowded in high season. Staying here also means noise and stairs with luggage.",
        "fascia": "€250-500"
      },
      {
        "nome": "Ravello",
        "perChi": "anyone seeking quiet and viewpoints",
        "testo": "High up and calm, it empties in the evening. It costs more and you take the bus down to the sea. Great for a day or two of calm."
      },
      {
        "nome": "Salerno",
        "perChi": "tight budgets and those arriving by train",
        "testo": "Much cheaper lodging and a high-speed train station. The ferry to the coast leaves from here; you lose the charm of sleeping by the sea."
      }
    ],
    sapori: [
      {
        "nome": "Colatura di alici di Cetara",
        "testo": "Amber liquid obtained from salting anchovies, heir of Roman garum. Used on spaghetti with garlic, oil and parsley, raw, at the end of cooking."
      },
      {
        "nome": "Scialatielli ai frutti di mare",
        "testo": "Wide fresh long pasta, often with clams, mussels and shellfish. Found along the whole coast, better in places a bit away from the harbor."
      },
      {
        "nome": "Delizia al limone",
        "testo": "A dessert of soaked sponge and lemon cream, born on the Sorrento peninsula and found all along the coast. The local lemon, the sfusato amalfitano, is large and not very acidic."
      },
      {
        "nome": "Mozzarella nella mortella",
        "testo": "Mozzarella wrapped in myrtle leaves, typical of the nearby Cilento and also found on the coast. Eaten fresh, at room temperature."
      },
      {
        "nome": "Limoncello",
        "testo": "Everywhere and often industrial: the good stuff is bought from producers, who often let you taste."
      }
    ],
    attenzioni: [
      "The coast road SS163 can be blocked for hours in high season, and in some periods there are odd/even plate restrictions: take the ferry. Check the current orders before you leave.",
      "Ferries stop in rough seas: keep a plan B (SITA bus) and don't leave the last run to chance.",
      "Car parks are very expensive and garage spaces cost like a hotel room: leave the car in Salerno or a lot outside the coast.",
      "Water taxis and taxis do not always display fares: agree the price before getting in.",
      "Paths like the Sentiero degli Dei need proper shoes and water; the staircase down to Positano is long and steep.",
      "Many towns charge a tourist tax, payable in cash or at your lodging."
    ],
    gite: [
      {
        "nome": "Pompeii",
        "distanza": "about 40 minutes by train from Salerno",
        "come": "Regional train from Salerno to Pompei, or the Circumvesuviana from Sorrento to Pompei Scavi.",
        "testo": "The Roman city buried by Vesuvius in AD 79, with streets, frescoed houses, baths and the forum. It needs a full day, and it's best to go in at opening time."
      },
      {
        "nome": "Paestum",
        "distanza": "about 40 km from Salerno",
        "come": "Regional train from Salerno to Paestum station, then a few minutes on foot; by car along the coast.",
        "testo": "Three Doric temples of Magna Graecia among the best preserved in the world, standing in a meadow, with the museum of the Tomb of the Diver. It pairs with buffalo mozzarella from the dairies on the plain."
      },
      {
        "nome": "Capri",
        "distanza": "by ferry from Positano or Amalfi, in season",
        "come": "Direct ferries and hydrofoils in season from Positano and Amalfi; year-round from Sorrento and Naples.",
        "testo": "The Faraglioni, the Piazzetta, Monte Solaro by chairlift and a boat trip round the island. A day trip covers the essentials, but the island is at its best for those who stay the night."
      }
    ],
    faq: [
      {
        "domanda": "How many days do you need for the Amalfi Coast?",
        "risposta": "Three days for Positano, Amalfi, Ravello and the Path of the Gods without rushing. With four or five you can add Capri or Pompeii."
      },
      {
        "domanda": "Do you need a car on the Amalfi Coast?",
        "risposta": "No, and it's better not to have one: the coast road jams in high season and parking costs as much as a hotel. Ferries and SITA buses cover everything."
      },
      {
        "domanda": "Where to stay on the coast to spend less?",
        "risposta": "Praiano, Minori or Maiori cost much less than Positano and Amalfi. Salerno is the cheapest base, with the morning ferry to Amalfi."
      },
      {
        "domanda": "Is the Path of the Gods difficult?",
        "risposta": "From Bomerano to Nocelle it's almost all downhill, about three hours, fine for anyone who walks regularly. You need hiking shoes and water; the final stairway down to Positano is the hardest part."
      },
      {
        "domanda": "Positano or Amalfi as a base?",
        "risposta": "Amalfi is more central for ferries and buses, handy for Ravello and Atrani. Positano is more scenic but pricier and all stairs."
      },
      {
        "domanda": "Do the ferries run all year?",
        "risposta": "The coastal routes are mainly seasonal, roughly spring to October, and stop when the sea is rough. Out of season, the SITA buses remain."
      }
    ],
    esperienzeSlugs: ['sentiero-degli-dei'],
    tripSlugs: ['costiera-e-isole'],
    imageAlt: "The pastel-colored houses of Positano climbing the hill above the beach with boats pulled up on the sand, Amalfi Coast",
    immagine: '/images/italia/costiera-amalfitana.jpg',
  },
  {
    slug: 'isole-golfo-napoli',
    paeseSlug: 'italia',
    ordine: 15,
    nome: "Capri, Ischia and Procida",
    tipologia: ['isole', 'mare', 'terme'],
    giorniConsigliati: "4-5 days to do at least two",
    visitataPersonalmente: true,
    introduzione:
      "Three islands less than an hour from Naples and completely different from one another: Capri vertical, glamorous and very expensive; Ischia large, green and thermal, with springs already used by the Greeks; Procida tiny, colorful and still a fishing village.",
    percheAndarci:
      "You can reach them in a day from Naples, and the contrast among the three, a few miles apart, is the most interesting thing: you can go from the glamour of Capri to Marina Corricella in Procida, where people hang out their laundry, in the same afternoon.",
    cosaVedere: [
      "Capri: the Faraglioni, the Blue Grotto, Tiberius's Villa Jovis, Monte Solaro with the chairlift from Anacapri",
      "The Sentiero dei Fortini and the Scala Fenicia on Capri, which almost nobody does",
      "Ischia: the Aragonese Castle on a small island, the Cavascura hot springs carved into the rock, Monte Epomeo",
      "The Bay of Sorgeto on Ischia, where boiling thermal springs flow straight into the sea",
      "Procida: Marina Corricella with its colorful houses, Terra Murata, the Chiaiolella",
      "The Phlegraean Fields on the mainland, with the Solfatara and submerged Baia",
    ],
    cosaFare: [
      "Capri **sleeping there**, because the island changes completely when the day visitors leave",
      "A thermal bath at Sorgeto on Ischia, where you dig a hole in the gravel and sit in the hot water",
      "Taking the chairlift up Monte Solaro and walking down the Scala Fenicia",
      "Going around Procida by bike or on foot, which takes half a day",
      "Going around the island by boat, which on Capri is the only way to see the grottoes and the Faraglioni up close",
    ],
    doveDormire:
      "Capri is very expensive in high season; Anacapri costs quite a bit less and is quieter. Ischia has the widest and cheapest offering of the three, with its thermal hotels. Procida is the most accessible and the least touristy. **Many people base themselves in Naples or Sorrento and go for the day**: it's the cheapest choice, but the worst for Capri.",
    doveMangiare:
      "Insalata caprese and torta caprese were born on Capri, the latter with almonds and no flour. On Ischia the dish to look for is **coniglio all'ischitana**, a land dish on an island: rabbits were raised in pits dug into the tuff, and island cooking is more peasant than seafaring. On Procida you eat fish and buy the local lemon, huge, used in salads. **On the main squares you pay for the location**: two alleys away you eat better and spend half.",
    comeArrivare:
      "You land at **Naples Capodichino**: the Alibus reaches **Molo Beverello**, where hydrofoils leave for Capri, Ischia and Procida, in about 35-45 minutes for €5; the fixed-fare taxi costs about €24 and must be requested before you get in. Ferries leave from **Calata Porta di Massa**, next to Beverello. For Procida and Ischia there are also departures from **Pozzuoli**, closer and less chaotic, and for Capri from **Sorrento**.",
    comeSpostarsi:
      "On Capri **don't bring a car** (in high season it's banned for non-residents) and you get around by funicular, bus and open-top taxis. On Ischia you need buses or a scooter, because the island is large. Procida is done on foot or by bike.",
    periodoMigliore:
      "**May-June and September.** In July and August Capri receives tens of thousands of day visitors and is unlivable. Ischia works in winter too thanks to the hot springs, and is the only one of the three with a long season.",
    costi:
      "Capri is among the most expensive places in Italy. Ischia has normal prices, Procida low. Ferries cost a few euros; the Blue Grotto requires a ticket plus the little rowboat, with long lines and access suspended when the sea is rough. Rough daily budget per person in high season, sharing a double room: low €80-120 (Procida, Ischia), mid €150-230, high over €400 (Capri).",
    erroriDaEvitare: [
      "**Doing Capri as a day trip in August**: you arrive with thousands of people, you queue for the funicular, you walk single file in the Piazzetta and you leave. Those who sleep there see another island after six in the evening",
      "Going to the Blue Grotto without checking the sea: with swell, access is suspended, and the line can be hours for five minutes inside",
      "Bringing the car to Capri, where it's banned, or to Procida, where it's useless",
      "Choosing Ischia thinking it's a cheaper Capri: it's larger, greener, more rural, and its reason for being is the hot springs",
      "Skipping Procida because \"it's small\": it's the only one of the three that has remained a real town",
    ],
    confronti: [
      {
        titolo: "Capri, Ischia or Procida: which to choose",
        introduzione:
          "They're a few miles from one another and are treated as interchangeable, when they're three different trips in cost, pace and reason for going.",
        opzioni: [
          {
            nome: "Capri",
            sintesi: "Vertical, glamorous, with the Faraglioni, Villa Jovis and Monte Solaro. It's the most famous island in the Mediterranean and behaves accordingly.",
            costo: "very high, among the highest in Italy",
            durata: "1-2 days, better with an overnight stay",
            pro: [
              "The landscape lives up to the fame: the Faraglioni and the coast from Punta Carena are spectacular",
              "After six in the evening, when the day visitors leave, it becomes another island",
              "The Sentiero dei Fortini and the Scala Fenicia are among the most beautiful walks in the Tyrrhenian and very few people go",
              "Anacapri, up high, has a completely different pace from the Piazzetta",
            ],
            contro: [
              "In high season tens of thousands of day visitors arrive: the Piazzetta is impassable",
              "International-capital prices on everything",
              "The Blue Grotto has very long lines for five minutes inside, and closes when the sea is rough",
            ],
            perChi: "Those who accept the price and above all those who sleep there. As a day trip in August it's the worst way to get to know it.",
          },
          {
            nome: "Ischia",
            sintesi: "The largest of the three, green and mountainous, with thermalism as its identity: the springs have been used since the time of the Greeks.",
            costo: "medium, with the widest and most accessible offering of the three",
            durata: "3-4 days",
            pro: [
              "The hot springs are natural, nothing like a spa: at **Sorgeto** the boiling water flows straight into the sea and you dig a hole in the gravel",
              "The Aragonese Castle on a small island linked by a bridge is one of the most beautiful places in the gulf",
              "Large enough to have an agricultural interior: Monte Epomeo, vineyards, hill towns",
              "Long season: it works in winter too thanks to the hot springs",
            ],
            contro: [
              "Heavily built up in some areas, with heavy urban development along the north coast",
              "You need to get around: the island is large and the buses are slow",
              "Less \"postcard\" than the other two",
            ],
            perChi: "Those looking for natural hot springs, those staying more days, those traveling with family, those who want to spend a fair amount.",
          },
          {
            nome: "Procida",
            sintesi: "The smallest, the least touristy, still a fishing village with the colorful houses of Marina Corricella. Italian Capital of Culture in 2022.",
            costo: "the lowest of the three",
            durata: "half a day or one night",
            pro: [
              "It's the only one that remained a real town: people live there, hang out laundry, repair boats",
              "Marina Corricella, with stepped houses of every color, is one of the most beautiful harbors in Italy",
              "You walk around it in half a day and it costs very little",
              "Very close: forty minutes from Naples",
            ],
            contro: [
              "Little to \"do\" in the classic sense: you walk, look, eat",
              "Modest beaches compared with the other two",
              "Since being named Capital of Culture the number of visitors has grown a lot",
            ],
            perChi: "Those with half a day, those who prefer a lived-in town to a stage set, those who want to spend little.",
          },
        ],
        raccomandazione:
          "With just one day: **Procida**, which costs little and never disappoints. With three or four days: **Ischia** as a base, with a day on Procida, twenty minutes by ferry. **Capri** is worth it, but only sleeping there or coming off-season: doing it as a day trip in August means seeing the worst version of the most beautiful place in the gulf.",
      },
    ],
    miaEsperienza:
      "The difference among these three islands shows at six in the evening. On Capri, at that hour, the last hydrofoils leave with the day visitors and the Piazzetta, which at noon is a dense crowd where you can't move, empties out. Only the residents and the few who sleep there remain, the light drops over the Faraglioni, and you understand why for two thousand years this was the most desired island in the Mediterranean. Those who do it as a day trip in August see only the worst part and go home saying it's overrated. Ischia works differently, because it's large and has an economy of its own: the hot springs are a geological resource already used by the Greeks, more than a hotel service. At **Sorgeto** you go down a staircase to a bay where boiling water flows from the seabed and mixes with the sea: you dig a hole in the gravel and sit, for free, with the cold sea two meters away. Procida is the smallest and the most honest: there's nothing to tick off, you walk to Marina Corricella, sit down and look at a fishing harbor with houses of every color, where people actually live.",
    luoghi: [
      {
        "nome": "Faraglioni and the boat trip round Capri",
        "testo": "The three limestone stacks off Capri are the island's symbol, and the right way to see them is from the sea, passing under the arch of the middle one. The boat trip takes a couple of hours and also covers the White Grotto, the Green Grotto and the coast below Anacapri, which you can't see from land.",
        "come": "Shared or private boats from Marina Grande, booked on the pier or the day before. From above, they're seen from the Belvedere di Tragara.",
        "quando": "Morning with a calm sea, April to October.",
        "tempo": "2 hours",
        "lat": 40.54194,
        "lng": 14.25306,
        "consiglio": "Agree the total price and what it includes beforehand: the Blue Grotto is always paid separately."
      },
      {
        "nome": "Piazzetta and Gardens of Augustus, Capri",
        "testo": "The Piazzetta is the heart of Capri town, with its cafés, bell tower and terrace over the bay. Ten minutes' walk away are the Gardens of Augustus, flowered terraces with views of the Faraglioni and of Via Krupp, the hairpin path cut into the rock that runs down to Marina Piccola.",
        "come": "Funicular from Marina Grande to the Piazzetta, tickets at the station; then on foot along Via Vittorio Emanuele and Via Federico Serena.",
        "quando": "Early morning or after 5pm, when the day visitors leave.",
        "tempo": "1-2 hours",
        "costo": "Piazzetta free, Gardens of Augustus ticketed",
        "lat": 40.5475,
        "lng": 14.24333,
        "consiglio": "Via Krupp is often closed by rockfalls: check locally before planning to walk down to Marina Piccola."
      },
      {
        "nome": "Monte Solaro and the Scala Fenicia",
        "testo": "Capri's highest point, 589 metres, reached from Anacapri by chairlift. From the top you see both gulfs, Naples and Salerno together. Below, the Phoenician Steps, 921 steps over about 1.7 km, are the old route between Marina Grande and Anacapri.",
        "come": "Chairlift from the square in Anacapri. To come down on foot you can take the Scala Fenicia, in comfortable shoes.",
        "quando": "Morning, with clear air. The chairlift stops in strong wind.",
        "tempo": "2-3 hours",
        "lat": 40.54444,
        "lng": 14.22389,
        "consiglio": "Go up by chairlift and walk back: the descent is long but the last stretch, between the stone walls, is the best."
      },
      {
        "nome": "Villa Jovis",
        "testo": "The remains of the villa where Emperor Tiberius spent the last years of his reign, on the edge of a cliff above the sea, at the top of Monte Tiberio. Cisterns, terraces and the layout of the residence remain.",
        "come": "On foot from Capri, uphill along via Longano, partly between houses and then between dry-stone walls. No transport.",
        "quando": "Early morning for the cool; opening hours and days should be checked beforehand, they change with the season.",
        "tempo": "2 hours round trip",
        "lat": 40.55823,
        "lng": 14.26263,
        "consiglio": "Bring water: there are few places to refresh on the way up."
      },
      {
        "nome": "Grotta Azzurra, Capri",
        "testo": "A sea cave in Anacapri where light comes in through an underwater opening and turns the water deep blue. You enter only by small rowing boats, lying down, through a low gap.",
        "come": "From Marina Grande by boat to the entrance, or by bus from Anacapri and then on foot to the boatmen's ticket office. You board the little boat and pay on the spot.",
        "quando": "Morning and early afternoon, with calm seas. With swell access is suspended, and in winter closures are frequent.",
        "tempo": "1-2 hours with the queue, 5 minutes inside",
        "costo": "the rowing boat and the entry are paid on the spot: ask for the total before getting in",
        "lat": 40.56102,
        "lng": 14.20542,
        "consiglio": "Look at the sea before leaving Marina Grande: if it's rough, ask whether the cave is open before paying for a boat trip."
      },
      {
        "nome": "Villa San Michele, Anacapri",
        "testo": "The house the Swedish doctor Axel Munthe built in the late 19th century on the ruins of a Roman villa, at the top of the Phoenician Steps. It has rooms full of finds, a colonnaded pergola and an Egyptian sphinx looking out over the bay. The garden is one of the island's finest.",
        "come": "Bus to Anacapri from Capri or Marina Grande, then a few minutes on foot from the square.",
        "quando": "Morning, before or after the Monte Solaro chairlift.",
        "tempo": "1 hour",
        "costo": "ticketed",
        "lat": 40.55722,
        "lng": 14.225
      },
      {
        "nome": "Sentiero dei Fortini",
        "testo": "A coastal path on the western side of Anacapri, among old forts and dry-stone walls, with the sea below and almost nobody around. It ends near Punta Carena and its lighthouse.",
        "come": "From Anacapri by bus to Punta Carena, then on foot along the coast toward the Grotta Azzurra. Closed shoes.",
        "quando": "Spring, autumn and late afternoon in summer. At noon there is no shade.",
        "tempo": "1.5-2 hours",
        "costo": "free",
        "lat": 40.54988,
        "lng": 14.20239,
        "consiglio": "End with sunset at Punta Carena: from the lighthouse the sun drops into the sea with no one in front of you."
      },
      {
        "nome": "Procida: Marina Corricella and Terra Murata",
        "testo": "Corricella is a tiered fishing village with houses of a thousand colors around the little harbor. Above it, Terra Murata is the high, fortified part of the island, with the abbey of San Michele and a viewpoint. Procida is small and can be covered in half a day.",
        "come": "Ferry or hydrofoil from Naples or Pozzuoli. From the Marina Grande harbour you walk or take the minibus up to Terra Murata.",
        "quando": "All year. Late afternoon and evening are best, with fishermen at work.",
        "tempo": "half a day",
        "costo": "free",
        "lat": 40.76162,
        "lng": 14.02905,
        "consiglio": "Go down to Corricella by the Terra Murata staircase and eat fish at the little harbor under the houses."
      },
      {
        "nome": "Castello Aragonese, Ischia",
        "testo": "A rock islet linked to Ischia Ponte by a causeway, with a fortified castle that over the centuries held a whole town, churches and a monastery. From the top you see the island's coast.",
        "come": "On foot from Ischia Ponte across the bridge. There is a panoramic lift to go up.",
        "quando": "Open all year with changing hours; the best light is late afternoon.",
        "tempo": "2-3 hours",
        "costo": "€15 full price (2026)",
        "orari": "Daily from 9am to sunset; the last ticket is sold an hour and a half before closing. Closed for maintenance from early January to early March.",
        "lat": 40.73162,
        "lng": 13.96493,
        "url": "https://www.castelloaragoneseischia.com/",
        "consiglio": "The tour is long and uphill: start early and stop in the gardens halfway."
      },
      {
        "nome": "Baia di Sorgeto, Ischia",
        "testo": "A small pebble bay where hot springs flow straight into the sea. You dig a hole in the gravel and sit in the warm water, with the cold sea two meters away. Entry to the bay is free.",
        "come": "From Panza (Forio) a steep staircase goes down to the bay; alternatively a boat from Sant'Angelo. Bus from Forio or Ischia Porto to Panza.",
        "quando": "Morning or late afternoon. In summer it is crowded; in winter it still works thanks to the hot water.",
        "tempo": "2-3 hours",
        "costo": "free",
        "lat": 40.70326,
        "lng": 13.87767,
        "consiglio": "Test the water before sitting: some pools are scalding. Bring water shoes and a towel."
      },
      {
        "nome": "La Mortella Gardens, Ischia",
        "testo": "The garden created by the composer William Walton and his wife Susana in a hollow of volcanic rock above Forio. It has tropical plants, water lilies, fountains and an upper section with the Temple of the Sun and sea views. It is among the finest gardens in Italy.",
        "come": "Island bus or taxi to Forio, San Francesco area.",
        "quando": "Morning, on opening days.",
        "tempo": "2 hours",
        "costo": "about €15 (2026)",
        "orari": "Early April to early November, Tuesdays, Thursdays, Saturdays and Sundays only, 9am-7pm.",
        "lat": 40.75306,
        "lng": 13.8725
      },
      {
        "nome": "Monte Epomeo",
        "testo": "Ischia's highest mountain, in the middle of the island, 789 metres, with a green tuff summit. From the viewpoint you see the whole island and the gulf. Along the route there are cellars carved in the rock.",
        "come": "Trail from Fontana (bus from Ischia Porto or Forio) or from Serrara Fontana, uphill. You can also take a minibus for the first stretch.",
        "quando": "Clear morning; avoid windy days or after rain because of slippery tuff.",
        "tempo": "3 hours up and down",
        "costo": "free",
        "lat": 40.73013,
        "lng": 13.89514,
        "consiglio": "Eat something at one of the rock restaurants below the summit, in the island's farmhouse cooking."
      }
    ],
    programmi: [
      {
        "titolo": "1 day",
        "tappe": [
          "First hydrofoil from Naples or Sorrento to Capri.",
          "Boat trip round the island from Marina Grande, with the Faraglioni.",
          "Bus to Anacapri: Monte Solaro chairlift and Villa San Michele.",
          "Late afternoon: Piazzetta and Gardens of Augustus, then the last hydrofoil."
        ]
      },
      {
        "titolo": "2 days",
        "tappe": [
          "Day 1: Capri as above, staying overnight to see the Piazzetta in the evening.",
          "Day 2 morning: Villa Jovis on foot, then the Fortini path or the Blue Grotto if the sea is calm.",
          "Afternoon: ferry to Ischia or back to Naples."
        ]
      },
      {
        "titolo": "3 days",
        "tappe": [
          "Day 1: Capri, with the boat trip and Anacapri.",
          "Day 2: Ischia, Aragonese Castle in the morning, La Mortella Gardens or a thermal park, Sorgeto at sunset.",
          "Day 3: ferry to Procida, Marina Corricella and Terra Murata on foot, back to Naples or Pozzuoli."
        ]
      }
    ],
    zone: [
      {
        "nome": "Anacapri (Capri)",
        "perChi": "those who want Capri without Piazzetta prices",
        "testo": "Costs less than Capri town, is quieter in the evening and has Monte Solaro. A bus goes down to Marina Grande and Capri; late in the evening connections are sparse.",
        "fascia": "€110-250"
      },
      {
        "nome": "Forio and Sant'Angelo (Ischia)",
        "perChi": "thermal baths, sunsets and sea",
        "testo": "Forio, on the west coast, has the sunsets and the evening life. Sant'Angelo, in the south, is a pedestrian village with few cars and coves. Sleeping here means being far from the main port.",
        "fascia": "€90-230"
      },
      {
        "nome": "Marina Corricella (Procida)",
        "perChi": "anyone looking for a real town",
        "testo": "Rooms in the colorful houses by the little harbor, often small and with stairs. Evenings are quiet. You don't arrive by car."
      },
      {
        "nome": "Naples or Sorrento",
        "perChi": "tight budgets and day trips",
        "testo": "You spend less and go by hydrofoil for the day, but Capri as a day trip in August is the worst way to see it."
      }
    ],
    sapori: [
      {
        "nome": "Insalata caprese and torta caprese",
        "testo": "Tomato, mozzarella and basil, born in Capri. The cake is chocolate and almond, with no flour."
      },
      {
        "nome": "Coniglio all'ischitana",
        "testo": "The dish to look for on Ischia: rabbit cooked in a casserole with tomato, wine and herbs, remembering the rabbits raised in pits in the tuff."
      },
      {
        "nome": "Ravioli capresi",
        "testo": "Ravioli filled with caciotta cheese and marjoram, dressed with fresh tomato sauce. Found in the restaurants of Capri and Anacapri."
      },
      {
        "nome": "Limone di Procida",
        "testo": "Huge, fragrant and mildly acidic: eaten even in salads, turned into limoncello and desserts. Bought from growers."
      },
      {
        "nome": "Fish at Corricella",
        "testo": "On Procida the fish is freshly caught and eaten by the little harbor. You spend less than on the other two islands."
      }
    ],
    attenzioni: [
      "Boat tours and boatmen's fares in Capri should be agreed before boarding: ask the total price and what it includes.",
      "The Grotta Azzurra closes in rough seas, and tickets are paid on the spot: don't prepay to anyone who stops you at the port.",
      "In high season non-residents' cars cannot enter Capri: you move by funicular, bus and taxi.",
      "The Capri funicular has long queues at midday in summer: plan the return well ahead of the last hydrofoil.",
      "Ferry strikes and rough seas cancel runs: don't book a flight or train for the same evening you return from the islands.",
      "At Sorgeto the water in some pools is very hot: test it before sitting, especially with children."
    ],
    gite: [
      {
        "nome": "Naples",
        "distanza": "under an hour by hydrofoil",
        "come": "Hydrofoils to Molo Beverello from Capri, Ischia and Procida; from Procida and Ischia also ferries to Pozzuoli.",
        "testo": "The old town with Spaccanapoli, the Veiled Christ, the Archaeological Museum and pizza. From Beverello you can walk to Piazza del Plebiscito."
      },
      {
        "nome": "Pompeii",
        "distanza": "about 30 minutes by train from Sorrento",
        "come": "Hydrofoil to Sorrento, then the Circumvesuviana to Pompei Scavi.",
        "testo": "The Roman city buried by Vesuvius in AD 79. From an island it makes a long day: take the first hydrofoil."
      },
      {
        "nome": "Positano and Amalfi",
        "distanza": "by ferry from Capri, in season",
        "come": "Direct ferries and hydrofoils from Capri to Positano and Amalfi, spring to October.",
        "testo": "The Amalfi Coast seen from the sea, with tiered Positano and Amalfi cathedral. You return on the last afternoon boat."
      }
    ],
    faq: [
      {
        "domanda": "Capri as a day trip, or is it worth staying overnight?",
        "risposta": "A day trip covers the essentials, but between 11am and 5pm the island is packed. With one night you see the Piazzetta empty in the evening and the paths early in the morning."
      },
      {
        "domanda": "Capri, Ischia or Procida: which to choose?",
        "risposta": "Capri for scenery and the sea from the boat trip, Ischia for thermal baths and gardens, Procida for a quiet fishing village. With three days you can do all three."
      },
      {
        "domanda": "Is the Blue Grotto always open?",
        "risposta": "No: when the sea is rough, access is suspended, and in winter that happens often. Boat and entry are paid on the spot; ask for the total first."
      },
      {
        "domanda": "Can you take a car to the islands?",
        "risposta": "On Capri in high season non-residents can't bring a car. On Ischia it's possible, but buses and scooters are enough; Procida is done on foot or by bike."
      },
      {
        "domanda": "How do you get between the islands?",
        "risposta": "Ischia and Procida are linked by frequent ferries in a few minutes. Direct Capri-Ischia sailings run mainly in season; otherwise you go via Naples."
      },
      {
        "domanda": "How many days do you need for the Bay of Naples islands?",
        "risposta": "One per island, preferably two for Ischia, which is big. Four or five days are enough to see all three at an easy pace."
      }
    ],
    esperienzeSlugs: ['sorgeto-ischia'],
    tripSlugs: ['costiera-e-isole'],
    imageAlt: "The coast of Capri seen from above with the Faraglioni and boats moored in the bay",
    immagine: '/images/italia/isole-golfo-napoli.jpg',
  },
  {
    slug: 'eolie',
    paeseSlug: 'italia',
    ordine: 16,
    nome: "Aeolian Islands",
    tipologia: ['isole', 'vulcani', 'vela'],
    giorniConsigliati: "6-7 days to do at least four",
    visitataPersonalmente: true,
    introduzione:
      "Seven volcanic islands north of Sicily, a UNESCO site since 2000 for their geological value: here two types of eruption were studied and named, the **Strombolian** and the **Vulcanian**, which carry the names of these islands in textbooks all over the world. Stromboli is one of the very few volcanoes in the world in permanent eruption for millennia.",
    percheAndarci:
      "They're seven separate worlds a few miles from one another: from glamorous Panarea to Alicudi, where there are no roads and goods still go up by mule. And the best way to tour them, by sailboat, lets you sleep at anchor in front of an erupting volcano.",
    cosaVedere: [
      "Stromboli, with the Sciara del Fuoco and the explosions visible from the sea at night",
      "Vulcano, with the Gran Cratere, the fumaroles and the sulfur mud",
      "Lipari, the largest, with the pumice and obsidian quarries and the Aeolian Archaeological Museum",
      "Salina, the greenest, with two extinct volcanoes, malvasia and capers",
      "Panarea, the smallest and most glamorous, with the prehistoric village of Capo Milazzese",
      "Filicudi and Alicudi, the two most remote: on Alicudi there are no roads, only stairways",
      "The pumice and white sands of Lipari and the underwater thermal waters of Vulcano",
    ],
    cosaFare: [
      "Seeing Stromboli erupt from the sea at night (see the dedicated experience page)",
      "Climbing the Gran Cratere of Vulcano, with the warning that access has been regulated or closed several times due to fumarole activity",
      "Touring the islands **by sailboat**, the way these islands seem made for (see the dedicated experience page)",
      "Walking up Alicudi along the stairways, the only roads on the island",
      "Tasting the Malvasia delle Lipari on Salina, where it's produced",
    ],
    doveDormire:
      "Lipari as a base, for the connections and the widest offering; Salina for quality and calm; Panarea if the budget isn't an issue; Stromboli for the climb and the eruptions. **In high season places sell out**: these are small islands with a finite number of beds. Those who go by sailboat sleep on board and solve the problem.",
    doveMangiare:
      "Aeolian cuisine is humble and from the sea: **pasta alla eoliana** with capers, olives and cherry tomatoes, blue fish, squid, and **pane cunzato**, a slice of bread with tomato, anchovies, capers, oregano and cheese, born as the farmers' meal. **Salina capers** are a Slow Food presidium and are different from all others. To drink, the sweet **Malvasia delle Lipari**, drunk at the end of the meal.",
    comeArrivare:
      "Hydrofoils and ferries from **Milazzo** (the main connection, about an hour to Lipari), Messina, Palermo and in season from Naples. **In rough seas runs get canceled**, and it's the variable that conditions everything: being stuck an extra day is the rule. From **Catania** airport the direct bus to Milazzo harbour takes about 2 hours and costs about €13, with few runs a day to book in high season; from Palermo it's about 2 hours 30 minutes by car.",
    comeSpostarsi:
      "Inter-island ferries and hydrofoils, frequent in high season and sparse in low. On the islands: scooters on Lipari and Salina, nothing on Panarea (only electric carts), **nothing on Filicudi and Alicudi**, where you get around on foot and mules still carry the goods.",
    periodoMigliore:
      "**June and September.** July and August are saturated: these are small islands, and with the August load they stop working the way they do the rest of the year. From November to March many places close and connections shrink to a minimum.",
    costi:
      "Ferries weigh more than you'd think, especially when doing several islands. Panarea has prices from another category; Filicudi and Alicudi are very cheap. The guided climb of Stromboli has a fixed cost and is mandatory beyond a certain altitude. Rough daily budget per person in high season, sharing a double room: low €70-100, mid €130-200, high over €350.",
    erroriDaEvitare: [
      "**Planning tight connections**: in rough seas runs get canceled and you're stuck. Don't book a flight for the same evening you return from the islands",
      "Doing only Lipari and Vulcano because they're the most convenient: Salina, Filicudi and Alicudi are the reason to come this far",
      "Taking the Stromboli climb for granted: **access beyond the altitude limit is regulated by civil protection and changes with the volcano's activity**, and in recent years it has been limited several times. It's worth finding out before you leave",
      "Going in August",
      "Bringing the car: on these islands it's useless and largely impossible",
      "Underestimating water: several islands have water problems and water arrives by tanker ship",
    ],
    confronti: [
      {
        titolo: "Aeolians by sailboat or by ferry?",
        introduzione:
          "The Aeolians can be done in two very different ways, and the choice changes the trip more than any other decision. Besides the means of transport, the place where you sleep, what you see and how much you depend on other people's schedules all change.",
        opzioni: [
          {
            nome: "By sailboat",
            sintesi: "You charter a boat, with a skipper or on your own if you have a boating license, and live aboard for a week, moving between the islands and sleeping at anchor.",
            costo: "a boat for 8-10 people split among the crew often costs less than seven hotel nights each in high season, plus skipper, fuel and shared fund",
            durata: "7 days, the standard charter format",
            pro: [
              "**Stromboli at night from the sea**: you sit at anchor in front of the Sciara del Fuoco with the engine off and watch the explosions. That alone justifies the formula",
              "You reach coves and anchorages inaccessible from land",
              "No dependence on hydrofoil schedules and no lodging problems in high season",
              "With a full crew, the cost per person is competitive with hotels",
              "You sleep at anchor, an experience in itself",
            ],
            contro: [
              "Tight spaces and shared life: with the wrong people, seven days are long",
              "The sea decides: in strong wind you change plans or stay in port",
              "Limited comfort: rationed water, short showers, bunks",
              "You need a skipper if you don't have a boating license, and it must be factored in",
              "Those prone to seasickness find out on day one",
            ],
            perChi: "Groups of friends, those who want to see Stromboli from the sea, those who can't stand depending on hydrofoils.",
          },
          {
            nome: "Land base and ferries",
            sintesi: "You pick a base, usually Lipari or Salina, and do the other islands as day trips by hydrofoil and ferry.",
            costo: "lodging plus inter-island tickets, which add up",
            durata: "5-7 days",
            pro: [
              "Comfort: a fixed bed, a real shower, luggage that stays put",
              "You can change plans according to the weather without consequences",
              "Accessible to everyone, including those prone to seasickness",
              "You get to know the islands where you sleep better, because you live the evening",
            ],
            contro: [
              "**You depend on schedules**: day hydrofoils limit which islands you can reach and force you to leave in the afternoon",
              "In rough seas runs are canceled and you stay put",
              "In high season lodging sells out and prices rise",
              "Stromboli at night from the sea can only be done with organized, scheduled excursions",
            ],
            perChi: "Couples and families, those who don't want to live on a boat, those with flexible schedules.",
          },
        ],
        raccomandazione:
          "For a group with seven days: **sailing**, without hesitation. The cost per person holds up against high-season hotels, lodging and schedule problems disappear, and you get what no land-based formula offers: sitting at anchor in front of Stromboli at night, engine off, watching a volcano explode every few minutes. As a couple or with children, base on **Salina** (prettier and quieter than Lipari) with ferries, factoring in one night on Stromboli.",
      },
    ],
    miaEsperienza:
      "The Aeolians are the Italian archipelago with the highest variety, and the way to understand it is to do four islands instead of two. You go from Panarea, where yachts dock in summer and prices are Costa Smeralda, to Alicudi, which has fewer than a hundred inhabitants, no roads (only stone stairways) and goods that still go up by mule. They're twenty miles apart. But the strongest memory, with no equal in Italy, is Stromboli seen from the sea at night. You stop at anchor in front of the **Sciara del Fuoco**, the bare slope down which the material rolls, you turn off the engine, and you sit in the dark waiting. Every few minutes the crater spits incandescent material that runs down the slope to the water, with a dull sound that arrives a moment later. There's no lighting or organized show: it's a volcano doing this for millennia, with an inhabited village below and the lights of the houses on a few hundred meters from the flow. About the climb on foot, though, let's be clear that **access beyond the altitude limit is regulated and changes with activity**: in recent years it has been limited several times, and it's worth finding out before building a trip around it.",
    luoghi: [
      {
        "nome": "Stromboli e la Sciara del Fuoco",
        "testo": "A volcano in near-continuous eruption for millennia, with an inhabited village at its foot. Every few minutes the crater throws incandescent material that rolls down the Sciara del Fuoco to the sea. The best way to see it is from the water, at night.",
        "come": "Hydrofoil or ferry from Lipari, Milazzo or the other islands. To see it from the sea take an evening boat excursion, or sleep on a sailboat in front of the Sciara with the engine off.",
        "quando": "In the evening and at night, with a calm sea. Boat excursions leave in late afternoon and return after dark.",
        "tempo": "one evening, better a night",
        "lat": 38.79939,
        "lng": 15.20613,
        "consiglio": "Turn off the engine and keep quiet: the sound arrives a moment after the light. Bring a sweater; the sea is cold at night."
      },
      {
        "nome": "Salita a Stromboli",
        "testo": "The climb to the craters is regulated by the authorities: in recent years altitude limits and rules have changed several times with the volcano's activity. Up to a certain altitude you climb without a guide, beyond that an authorized volcanological guide is required, and at the top access is forbidden.",
        "come": "Trails start from the village of Stromboli. Authorized guides run sunset climbs and return in the dark, with helmet and torch.",
        "quando": "Climb in late afternoon to see the explosions in the dark. Book ahead in high season and check the current rules.",
        "tempo": "5-6 hours",
        "costo": "excursions with licensed guides from about €30 per person (2026)",
        "lat": 38.80303,
        "lng": 15.23812,
        "consiglio": "Check the current rule with the Comune di Lipari or local guides: don't build the trip around a climb that may be banned."
      },
      {
        "nome": "Vulcano: Gran Cratere and mud baths",
        "testo": "A crater just under 400 metres high with sulphur fumaroles on the rim, reached on foot from Porto di Levante. Below are the sulphur muds and the sea bubbling with gas near the Faraglioni.",
        "come": "Hydrofoil from Lipari, a short crossing. The trail starts on foot from the harbour. The mud pool is near the harbour, but it has been closed to the public since 2020 pending safety works: check whether it has reopened.",
        "quando": "Early morning for heat and sun. Access to the crater has been regulated or closed several times due to fumarole activity: check beforehand.",
        "tempo": "half a day for the crater, 1 hour for the mud",
        "lat": 38.40202,
        "lng": 14.96196,
        "consiglio": "The mud stains and the smell stays on you: old swimsuit and no silver jewelry. Breathe little near the fumaroles."
      },
      {
        "nome": "Lipari: the Castle and Archaeological Museum",
        "testo": "The biggest island has a castle on the rock overlooking the harbor, with the Museo Archeologico Regionale Eoliano inside. It holds finds from the Neolithic to Greece, including the vase collection and theater masks. Outside are the pumice quarries and the white beaches of Canneto.",
        "come": "You land at Marina Corta and walk up to the Castello. For the pumice quarries, bus or scooter toward Canneto and Acquacalda.",
        "quando": "Morning for the museum, afternoon for the sea. The museum has a closing day: check beforehand.",
        "tempo": "half a day",
        "costo": "Aeolian Archaeological Museum about €7 full price (2026)",
        "lat": 38.46692,
        "lng": 14.95715,
        "consiglio": "Go up to the Quattrocchi viewpoint, on the south side, at sunset: you see Vulcano against the sun."
      },
      {
        "nome": "Salina: Pollara and Fossa delle Felci",
        "testo": "The greenest island, with two twin extinct volcanoes. Pollara is the crater that collapsed into the sea, with a viewpoint and a sheer rock stack. Monte Fossa delle Felci, the highest point of the archipelago, can be climbed in a few hours through woods and caper bushes.",
        "come": "Hydrofoil from Lipari to Rinella or Santa Marina. Around the island by bus or scooter. Pollara is on the west side.",
        "quando": "Spring and early summer for the green; sunset at Pollara. Access to Pollara beach is often limited because of rockfall risk: check.",
        "tempo": "1 day",
        "lat": 38.57708,
        "lng": 14.80949,
        "consiglio": "Taste the Malvasia in one of the wineries and buy capers directly from producers."
      },
      {
        "nome": "Panarea and Capo Milazzese",
        "testo": "The smallest and most fashionable, with white houses and no cars. The prehistoric village of Capo Milazzese, from the Bronze Age, is on a southern headland, with the stone huts still visible. At sea are the islets, including Lisca Bianca.",
        "come": "Hydrofoil from Lipari or Stromboli. From the harbour walk south to Capo Milazzese; luggage travels on electric carts.",
        "quando": "June and September. In summer the evenings are full of yachts and prices rise.",
        "tempo": "half a day",
        "costo": "free",
        "lat": 38.62392,
        "lng": 15.06224,
        "consiglio": "A boat trip round the islets is the right way to see Panarea's sea, but haggle the price."
      },
      {
        "nome": "Quattrocchi lookout, Lipari",
        "testo": "The archipelago's most famous viewpoint, on the road round Lipari to the west. Below are the sea stacks of Pietralunga and Pietramenalda, in front lies Vulcano with its crater and, on clear days, the other islands in a row.",
        "come": "By scooter, car or the round-the-island bus from Lipari town, about ten minutes.",
        "quando": "Sunset.",
        "tempo": "30 minutes",
        "costo": "free",
        "lat": 38.46501,
        "lng": 14.93008
      },
      {
        "nome": "Black Sands Beach, Vulcano",
        "testo": "A long beach of black volcanic sand in the Ponente bay, on the other side of the port from the mud pools. It's the archipelago's only real sand beach, and at sunset it faces the sun going down behind Filicudi and Alicudi.",
        "come": "On foot from Porto di Levante, about ten minutes.",
        "quando": "Afternoon and sunset; in summer the black sand burns at midday.",
        "tempo": "half a day",
        "costo": "free beach, with paid beach clubs",
        "lat": 38.41951,
        "lng": 14.95651
      },
      {
        "nome": "Lingua, Salina",
        "testo": "A fishing hamlet on the south-east tip of Salina, with a lighthouse and a salt lagoon where salt was once harvested. On the seafront people eat granita and pane cunzato looking across to Lipari and Vulcano.",
        "come": "On foot or by bus from Santa Marina Salina, about 3 km along the coast.",
        "quando": "Afternoon for granita, evening for dinner.",
        "tempo": "2 hours",
        "lat": 38.53942,
        "lng": 14.8677
      },
      {
        "nome": "Filicudi: Grotta del Bue Marino and Capo Graziano",
        "testo": "An island with almost no tourism. Capo Graziano has a prehistoric village and a dark rocky coast. The Grotta del Bue Marino is a sea cave reachable by boat, with clear water.",
        "come": "Hydrofoil from Lipari or Salina. On the island you walk; boat taxis tour the caves.",
        "quando": "June and September; rough seas prevent entry to the caves.",
        "tempo": "1 day",
        "lat": 38.55691,
        "lng": 14.58835,
        "consiglio": "Sleep there at least one night: in the evening, when the hydrofoils leave, the island is nearly empty."
      },
      {
        "nome": "Alicudi",
        "testo": "The most remote, round and almost roadless, with few permanent residents. You climb mule tracks and stone stairways; mules still carry goods. From the top you see the whole archipelago.",
        "come": "Hydrofoil from Lipari or Filicudi. From the port you climb on foot, with no vehicles.",
        "quando": "Spring and early autumn. In summer the climb is hard in the heat.",
        "tempo": "1 day or one night",
        "lat": 38.5425,
        "lng": 14.3525,
        "consiglio": "Pack light: luggage goes up on shoulders or by mule. Book lodging well in advance."
      },
      {
        "nome": "Ginostra, Stromboli",
        "testo": "Stromboli's second village, on the south-west side, with a few dozen inhabitants, no roads and a tiny harbour. It can only be reached by sea; white houses climb among prickly pears and capers, and the silence is total.",
        "come": "Scheduled hydrofoils that call at Ginostra, or boats from Stromboli village; in rough seas landing is cancelled.",
        "quando": "June and September, with a calm sea.",
        "tempo": "half a day",
        "lat": 38.78626,
        "lng": 15.19293
      },
      {
        "nome": "Valle Muria beach, Lipari",
        "testo": "A cove of dark pebbles below red and grey cliffs on the west side of Lipari, facing the sea stacks. It's one of the island's most beautiful beaches and stays quiet because the way down is long.",
        "come": "On foot down a steep path from the Pianoconte road, or by boat from Lipari.",
        "quando": "Afternoon, when the sun lights up the bay.",
        "tempo": "half a day",
        "lat": 38.45825,
        "lng": 14.93566,
        "consiglio": "Closed shoes for the descent and water: there isn't always a kiosk on the beach."
      }
    ],
    programmi: [
      {
        "titolo": "2 days",
        "tappe": [
          "Day 1: hydrofoil from Milazzo to Lipari, Castello and Archaeological Museum",
          "Afternoon at Canneto, swim on the pumice beaches",
          "Day 2: morning on Vulcano for the crater and mud, back to Lipari in the afternoon"
        ]
      },
      {
        "titolo": "4 days",
        "tappe": [
          "Day 1: Lipari, Castello and Museum",
          "Day 2: Vulcano in the morning, Salina in the afternoon",
          "Day 3: Panarea as a day trip or by boat, swim at Lisca Bianca",
          "Day 4: Stromboli, evening boat to the Sciara del Fuoco, overnight there"
        ]
      },
      {
        "titolo": "7 days",
        "tappe": [
          "Day 1-2: Lipari and Vulcano",
          "Day 3: Salina with Pollara and Fossa delle Felci",
          "Day 4: Panarea and Capo Milazzese",
          "Day 5: Stromboli, Sciara del Fuoco at night from the sea",
          "Day 6: Filicudi, Grotta del Bue Marino",
          "Day 7: Alicudi or rest, back to Milazzo with margin for weather and hydrofoils"
        ]
      }
    ],
    zone: [
      {
        "nome": "Lipari",
        "perChi": "anyone wanting the most convenient base",
        "testo": "Connections to all the islands, plenty of lodging and restaurants. It is the busiest in summer, but it is the point from which everything is reachable in a day.",
        "fascia": "€80-180"
      },
      {
        "nome": "Salina",
        "perChi": "calm and quality",
        "testo": "Greener and quieter, with villages such as Malfa, Santa Marina and Rinella. Less connected, you use a scooter. Dinner with Malvasia is the reason to stay.",
        "fascia": "€120-250"
      },
      {
        "nome": "Stromboli",
        "perChi": "those who want the volcano",
        "testo": "Low black houses, dark sand beaches, the volcano's noise at night. Small, with few beds and high prices; the climb and the excursions start here.",
        "fascia": "€90-200"
      },
      {
        "nome": "Panarea",
        "perChi": "those who can spend",
        "testo": "A tiny, fashionable island with very high prices in the big-yacht season. You go on foot or by electric cart."
      }
    ],
    sapori: [
      {
        "nome": "Pane cunzato",
        "testo": "A slice of bread with tomato, anchovies, capers, oregano and cheese, born as a farmers' meal. Eaten on every island, often with local products."
      },
      {
        "nome": "Pasta alla eoliana",
        "testo": "Pasta with capers, olives, cherry tomatoes and blue fish. A simple pantry dish."
      },
      {
        "nome": "Capperi di Salina",
        "testo": "A Slow Food Presidium, hand-picked and kept under salt. Different from others for their aroma."
      },
      {
        "nome": "Malvasia delle Lipari",
        "testo": "A sweet passito wine drunk at the end of a meal. Mostly produced on Salina."
      },
      {
        "nome": "Granita",
        "testo": "As across Sicily, but here with brioche for breakfast and in local flavors of coffee, almond and pistachio."
      }
    ],
    attenzioni: [
      "Hydrofoils and ferries are cancelled in rough seas: don't book tight connections and don't book a flight for the evening you return.",
      "The climb to the Stromboli crater and to Vulcano's Gran Cratere is regulated and changes with activity: check current rules before booking.",
      "Lodging and berths sell out in high season: book months ahead for July and August.",
      "Water is scarce and arrives by tanker ship: use it sparingly.",
      "On Vulcano, fumaroles and gas are concentrated near the crater and the mud: stay in marked areas and move away if the air gets heavy.",
      "Boat tours and water taxis: agree on price and duration before boarding."
    ],
    gite: [
      {
        "nome": "Panarea and Stromboli mini-cruise",
        "distanza": "an afternoon and evening by boat from Lipari",
        "come": "Tour boats from Lipari harbour, stopping at Panarea and Stromboli and returning at night after the Sciara del Fuoco.",
        "testo": "The easiest way to see the eruptions without sleeping on Stromboli: you arrive below the Sciara after dark and watch the explosions from the boat."
      },
      {
        "nome": "Capo Milazzo",
        "distanza": "a few kilometres from Milazzo harbour",
        "come": "By car or bus from the harbour, then on foot to the Piscina di Venere.",
        "testo": "Milazzo's protected peninsula, with the path down to the Piscina di Venere, a natural pool among the rocks, and the castle above the town. Handy while waiting for the hydrofoil or arriving the night before."
      },
      {
        "nome": "Tindari",
        "distanza": "about 40 km from Milazzo",
        "come": "By car along the Tyrrhenian coast towards Patti.",
        "testo": "The sanctuary of the Black Madonna on the headland, the ruins of the Greek and Roman city with its theatre, and below them the Marinello lagoons, sand spits that change shape with the storms."
      }
    ],
    faq: [
      {
        "domanda": "How many days do you need for the Aeolian Islands?",
        "risposta": "With four days you can do Lipari, Vulcano, Salina and an evening at Stromboli. With a week you add Panarea, Filicudi and Alicudi, keeping a spare day for the sea."
      },
      {
        "domanda": "Which island to choose as a base?",
        "risposta": "Lipari, for connections to all the others and the choice of lodgings. Salina for calm and food, Stromboli for those who want the volcano at night."
      },
      {
        "domanda": "Can you climb to the crater of Stromboli?",
        "risposta": "Only with licensed guides and up to the altitude set by the order in force, which changes with the volcano's activity. Without a guide you can walk up to the Punta Labronzo Observatory."
      },
      {
        "domanda": "How do you reach the Aeolian Islands from the airport?",
        "risposta": "From Catania the direct bus to Milazzo harbour takes about 2 hours, about €13, then the hydrofoil to Lipari about an hour. Avoid booking a flight that lands after the last useful bus."
      },
      {
        "domanda": "When is the best time for the Aeolian Islands?",
        "risposta": "June and September: warm sea, frequent hydrofoils and lower prices than August. In winter there are few sailings and many places close."
      },
      {
        "domanda": "Do you need transport on the islands?",
        "risposta": "On Lipari and Salina a hired scooter is handy; on Panarea and Stromboli your feet and electric carts are enough. On Filicudi and Alicudi there are no roads for cars."
      }
    ],
    esperienzeSlugs: ['stromboli-notte', 'eolie-in-vela'],
    tripSlugs: ['eolie-in-vela'],
    imageAlt: "The Aeolian Islands seen from the rim of the Gran Cratere of Vulcano, with Lipari and Salina on the horizon",
    immagine: '/images/italia/eolie.jpg',
  },
  {
    slug: 'sicilia-occidentale',
    paeseSlug: 'italia',
    ordine: 17,
    nome: "Western Sicily",
    tipologia: ['archeologia', 'città d\'arte', 'gastronomia'],
    giorniConsigliati: "7-8 days",
    visitataPersonalmente: true,
    introduzione:
      "The other half of the island: the Arab, Norman, Phoenician and Punic one. Palermo with the Palatine Chapel and the Cathedral of Monreale, the temples of Segesta and Selinunte, the salt pans of Trapani and Marsala, Erice seven hundred and fifty meters above the sea, and the Egadi islands out front.",
    percheAndarci:
      "Monreale and the Palatine Chapel are among the masterpieces of the European Middle Ages, built by Norman kings with Arab craftsmen and Byzantine mosaicists, and Palermo's street food has no equivalent in Italy. Segesta and Selinunte, then, have temples almost like Agrigento's with a tenth of the people.",
    cosaVedere: [
      "The **Cathedral of Monreale**, with six thousand square meters of gold mosaics and a cloister where every capital is different",
      "The Palatine Chapel in Palermo, with its Arab muqarnas ceiling on a Norman structure: the Arab-Norman itinerary is a UNESCO site",
      "The markets of Palermo, Ballarò, Vucciria and Capo: street food and theater together",
      "Segesta, with its unfinished Doric temple isolated on a hill and the Greek theater at the top",
      "Selinunte, the largest archaeological park in Europe, with temples by the sea",
      "Erice at 750 meters, almost always covered by fog, and Trapani with its salt pans and windmills",
      "Mozia, the Phoenician island in the Stagnone, with the submerged Punic road and the Giovinetto (Young Man) statue",
      "The Zingaro Reserve and San Vito Lo Capo",
    ],
    cosaFare: [
      "Monreale early in the morning, before the tour buses (see the dedicated experience page)",
      "Touring the Palermo markets while eating: it's the right way to get to know the city",
      "The salt pans of Trapani and Marsala at sunset, when the water turns pink",
      "The crossing to Mozia in the Stagnone, with the boat crossing shallow waters where a Punic road once ran",
      "Trekking in the Zingaro Reserve, the first reserve established in Sicily",
    ],
    doveDormire:
      "Palermo as a base for the first days: the historic center around Ballarò and the Kalsa is the liveliest choice. Then Trapani or Marsala for the west, or San Vito Lo Capo for the sea. Erice for one night, to see it in the evening when the tour buses have gone and the fog remains.",
    doveMangiare:
      "Palermo is the Italian capital of street food: **arancine** (feminine, here), chickpea **panelle**, **sfincione**, crocchè, and **pane con la milza** (spleen sandwich), for the brave, to try at least once at the historic stalls. Then pasta con le sarde, sarde a beccafico, fish couscous at **San Vito Lo Capo** and in Trapani, a direct inheritance of the Arab and North African world. The sweets: cassata, cannoli and frutta martorana. The wine: Marsala in its own zone, Grillo and Catarratto for the whites.",
    comeArrivare:
      "Fly to Palermo Punta Raisi, or Trapani Birgi for low-cost carriers. By ferry from Naples, Genoa and Civitavecchia. **A car is indispensable** for getting around outside Palermo. From Palermo airport the Prestia e Comandè bus reaches the centre in about 50 minutes, about €6; from Trapani Birgi the AST bus reaches the city and the port in about 40 minutes, and taxis have a fixed fare of about €35.",
    comeSpostarsi:
      "Palermo is done on foot in the historic center, with public transport that works poorly. Outside you need a car: highways connect Palermo, Trapani and Marsala, the rest is state road. For the Egadi, hydrofoils from Trapani and Marsala.",
    periodoMigliore:
      "**April-June and September-October.** In summer the west is scorching and the archaeological areas have no shade. Winter is mild and excellent for Palermo and the sites, with the sea out of play. In September there's the Cous Cous Fest at San Vito Lo Capo.",
    costi:
      "For lodging and restaurants it costs quite a bit less than eastern Sicily. Monreale has separate tickets for the cathedral, cloister and terraces; Segesta and Selinunte have modest entrance fees; the markets cost nothing beyond what you eat. Budget: about €60-80 a day per person with a B&B in a double room, street food and trains or buses. Mid-range: €120-160 with a hotel in the old town, a rental car and restaurants. High: over €250 with historic residences, private guides and fish dinners.",
    erroriDaEvitare: [
      "Going to Monreale in the middle of the day, when the tour buses arrive: at eight thirty you're inside with ten people",
      "Judging Palermo by the decay of certain areas and stopping there: it's the most layered city in Italy and asks you to adapt",
      "Skipping Segesta and Selinunte because \"there's already Agrigento\": Segesta has an isolated temple on a hill with nobody around, and Selinunte is the largest archaeological park in Europe",
      "Doing Selinunte at noon in summer: it's vast and without shade",
      "Expecting Erice to be clear: it's at 750 meters and fog covers it for much of the year: it's part of the place",
      "Leaving objects in view in the car in urban areas",
    ],
    miaEsperienza:
      "Western Sicily is the one you do the second time, and in many respects it's the strongest. The **Cathedral of Monreale** holds up against any comparison: a building constructed in the twelfth century by Norman kings, with Arab architects and craftsmen and Byzantine mosaicists, where a Christ Pantocrator almost twenty meters high looks down from an apse entirely covered in gold. Around it, six thousand square meters of mosaics tell the Old and New Testament. Outside there's a cloister with two hundred and twenty-eight small columns, and **every capital is different from the others**. There you understand that Sicily held together all the cultures that conquered it, in the same building and at the same moment. The second thing is Palermo, which asks you to adapt: it's chaotic, in some areas run-down, noisy, and those who get irritated go home saying it's dirty. Those who get into the rhythm discover the markets, which in the morning are a theater, with vendors shouting the abbanniata, a kind of sung call, and where you eat standing up and walking for two euros. And then Segesta: a fifth-century Doric temple, never finished, standing alone on a hill in the middle of nowhere, with the wind. There are twenty people.",
    luoghi: [
      {
        "nome": "Palermo markets: Ballarò, Capo and Vucciria",
        "testo": "Three historic markets in the center, with Arab origins. In the morning they are theater: fish stalls, spices, vegetables, vendors shouting the abbanniata. You eat standing up, walking, spending a few euros.",
        "come": "On foot from the historic center. Ballarò is near Casa Professa and Porta Nuova; the Capo is behind the Teatro Massimo; the Vucciria lies between via Roma and the port.",
        "quando": "Morning, when all the stalls are up. In the afternoon many stalls pack up. Sunday is quieter.",
        "tempo": "2-3 hours",
        "costo": "Free entry; street food costs a few euros a piece",
        "lat": 38.1124,
        "lng": 13.3601,
        "consiglio": "Eat panelle, arancine and sfincione standing, at the stalls where locals queue, not at places with an English menu."
      },
      {
        "nome": "Palazzo dei Normanni and the Cappella Palatina",
        "testo": "The 12th-century royal chapel: walls of gold mosaics, a wooden muqarnas ceiling of Arab workmanship and marble floors. It is one of the most beautiful churches in Italy and part of the Arab-Norman itinerary, a UNESCO site.",
        "come": "From the centre walk towards Porta Nuova. Tickets online on the Fondazione Federico II website; entry with security checks and short queues if you go early.",
        "quando": "Monday-Saturday 8:30-16:30, Sundays and holidays 8:30-12:30 (last-entry times, Fondazione Federico II website). In the morning, at opening. Hours change with services and regional assembly sittings: check beforehand.",
        "tempo": "1.5 hours",
        "costo": "Ticket about €19 for the Palatine Chapel and Royal Apartments",
        "orari": "Monday-Saturday 8.30am-4.30pm, Sundays and holidays 8.30am-12.30pm (last entry)",
        "url": "https://www.federicosecondo.org/",
        "lat": 38.1108,
        "lng": 13.3536,
        "consiglio": "Look up at the ceiling: the muqarnas are painted wood, with scenes of Arab court life."
      },
      {
        "nome": "Duomo di Monreale",
        "testo": "The 12th-century Norman masterpiece: thousands of square metres of gold-ground mosaics, with the great Christ Pantocrator in the apse. Next door the cloister has a colonnade of paired little columns, and every capital is different. The terraces above look over the Conca d'Oro.",
        "come": "AMAT bus 389 from Palermo (piazza Indipendenza or corso Calatafimi). The cloister and the terraces have their own tickets.",
        "quando": "Early morning, before the coaches. Hours vary with services: check beforehand.",
        "tempo": "2 hours",
        "url": "https://www.monrealeduomo.it/",
        "lat": 38.0819,
        "lng": 13.2921,
        "consiglio": "Climb the terraces to see the roof and Palermo; bring a sweater for the cool inside."
      },
      {
        "nome": "Segesta",
        "testo": "A Doric temple of the 5th century BC, never finished, standing alone on a hill in the middle of nowhere, with the wind. Higher up is the Greek theater with a view of the Gulf of Castellammare.",
        "come": "From Palermo by car, on the Palermo-Trapani motorway. The temple is near the entrance; for the theatre there is a shuttle or a walk uphill.",
        "quando": "Morning or late afternoon. In summer there is no shade: avoid midday.",
        "tempo": "2 hours",
        "costo": "Archeopass for Segesta, Selinunte and Gibellina €25.40, valid 7 days (since 2026)",
        "url": "https://www.coopculture.it/",
        "lat": 37.9414,
        "lng": 12.8322,
        "consiglio": "Climb to the theater: at the top you understand why the Greeks built it here."
      },
      {
        "nome": "Selinunte",
        "testo": "The largest archaeological park in Europe: Doric temples by the sea, the acropolis, the city with its streets. Temple E has been rebuilt upright; the others are gigantic heaps of stones fallen in an earthquake.",
        "come": "By car from Trapani or Palermo. Inside the park there is a shuttle; you can also rent a bike.",
        "quando": "Early morning or late afternoon. At midday in summer it is vast and shadeless.",
        "tempo": "3 hours",
        "costo": "Archeopass for Segesta, Selinunte and Gibellina €25.40, valid 7 days (since 2026)",
        "url": "https://www.coopculture.it/",
        "lat": 37.5836,
        "lng": 12.8247,
        "consiglio": "Finish on Marinella beach, a step from the temples."
      },
      {
        "nome": "Erice",
        "testo": "A medieval village 750 meters above Trapani, often wrapped in fog. Cobbled lanes, the Castle of Venus at the top, churches and pastry shops with almond sweets.",
        "come": "By car on a hairpin road from Trapani, or by regular bus. The Trapani-Erice cable car, when running, is the shortest way.",
        "quando": "In the evening, when the tour buses are gone and the fog remains. The fog is part of the place.",
        "tempo": "half a day",
        "url": "https://www.funiviaerice.it/",
        "lat": 38.0369,
        "lng": 12.5864,
        "consiglio": "Sleep there one night to see it empty, and bring a sweater even in summer."
      },
      {
        "nome": "Trapani and Marsala salt pans, Mozia",
        "testo": "The Stagnone lagoon and the salt pans between Trapani and Marsala: flat basins, windmills and mountains of salt. In the middle is Mozia, a Phoenician island with a submerged Punic road and the statue of the Giovinetto, reached by boat.",
        "come": "By car along the Via del Sale. For Mozia, a little boat from the Birgi landing, a few minutes. The salt museum is at Nubia.",
        "quando": "Sunset, when the water turns pink. Mozia: days without strong wind.",
        "tempo": "half a day",
        "costo": "The boat to Mozia and entry to the island with the Whitaker museum are paid separately",
        "url": "https://www.fondazionewhitaker.it/",
        "lat": 37.8683,
        "lng": 12.4686,
        "consiglio": "Stop in Marsala for the wine of the same name: the historic wineries run visits with tastings."
      },
      {
        "nome": "Riserva dello Zingaro",
        "testo": "The first nature reserve created in Sicily, on the coast between Scopello and San Vito Lo Capo: seven kilometers of roadless coast, with pebble coves and clear water, reachable only on foot.",
        "come": "Two entrances: Scopello (south) and San Vito Lo Capo (north). You leave the car in the car parks at the entrance.",
        "quando": "Spring and autumn; in summer start at opening and bring water. Hours and entrances should be checked.",
        "tempo": "half a day or all day",
        "costo": "Entry €5, electronic payment only",
        "orari": "After the 2025 fire the reserve reopened in stages in 2026, first from Scopello and then from San Vito too: check which entrances and trails are open",
        "url": "https://www.riservazingaro.it/",
        "lat": 38.1042,
        "lng": 12.7908,
        "consiglio": "Water shoes and a mask: the sea in the coves is among the most beautiful in Sicily."
      },
      {
        "nome": "San Vito Lo Capo",
        "testo": "A seaside town with a long beach of pale sand, under Monte Monaco. It is also the couscous town: every September there is the Cous Cous Fest, an international festival.",
        "come": "By car from Trapani or Palermo. Paid parking in town, full in summer.",
        "quando": "June and September, for the sea and the couscous. In July and August it is full.",
        "tempo": "half a day or one night",
        "lat": 38.1667,
        "lng": 12.75,
        "consiglio": "Try the fish couscous at a place with a family recipe, and book in September."
      },
      {
        "nome": "Cattedrale di Palermo",
        "testo": "A Norman cathedral remodelled over centuries, with Arab and Gothic elements and a neoclassical interior. Inside are the royal tombs of Frederick II and Roger II; from the roofs you walk above the city.",
        "come": "On foot along the Cassaro (Corso Vittorio Emanuele), between the Quattro Canti and the Norman Palace. Tombs, treasury and roofs have a separate ticket.",
        "quando": "In the morning or late afternoon, when the light is low over the terraces.",
        "tempo": "an hour and a half",
        "costo": "Free entry to the church",
        "lat": 38.1144,
        "lng": 13.3561
      },
      {
        "nome": "Scopello and its tuna fishery",
        "testo": "A tiny village around a baglio courtyard, above the old tuna fishery and the sea stacks rising from the water. It is the southern entrance to the Zingaro Reserve.",
        "come": "By car from Castellammare del Golfo, about 10 km. The tuna fishery has paid access for swimming.",
        "quando": "June and September; in August the village fills up.",
        "tempo": "half a day",
        "lat": 38.0715,
        "lng": 12.8216
      },
      {
        "nome": "Mondello",
        "testo": "Palermo's beach, a bay of pale sand between Monte Pellegrino and Monte Gallo, with the Art Nouveau bathing establishment on the water. In summer it is the city's seaside.",
        "come": "City bus from the centre in about half an hour, or by car with paid parking.",
        "quando": "June and September, on weekdays.",
        "tempo": "half a day",
        "lat": 38.2008,
        "lng": 13.3231
      }
    ],
    programmi: [
      {
        "titolo": "1 day",
        "tappe": [
          "Morning: Palazzo dei Normanni and Cappella Palatina at opening",
          "Capo and Ballarò markets, street food lunch",
          "Afternoon: Cathedral and the Kalsa district",
          "Evening: aperitivo at piazza Marina or at Mondello in summer"
        ]
      },
      {
        "titolo": "3 days",
        "tappe": [
          "Day 1: Palermo, Cappella Palatina and markets, then Monreale with the cloister",
          "Day 2: Segesta in the morning, Erice in the afternoon, night in Trapani",
          "Day 3: Selinunte early, then salt pans and Marsala, back to Palermo"
        ]
      },
      {
        "titolo": "5 days",
        "tappe": [
          "Day 1: Palermo and markets",
          "Day 2: Monreale in the morning, Palazzo dei Normanni in the afternoon",
          "Day 3: Segesta, Erice, Trapani",
          "Day 4: Mozia and salt pans, sunset at the Stagnone",
          "Day 5: Zingaro or San Vito Lo Capo, or Selinunte in the morning"
        ]
      }
    ],
    zone: [
      {
        "nome": "Palermo historic center (Kalsa, Ballarò)",
        "perChi": "those who want to live the city",
        "testo": "Lively, walking distance from everything, with restaurants and markets close. Noisy at night, with narrow streets and some decay on certain streets. Leave the car in a guarded car park."
      },
      {
        "nome": "Trapani",
        "perChi": "anyone wanting a base for the west",
        "testo": "Close to Erice, the salt pans, the Egadi and Birgi airport. A tuff-stone old town with lanes and the port for the hydrofoils. Cheaper than Palermo."
      },
      {
        "nome": "San Vito Lo Capo",
        "perChi": "sea and Zingaro",
        "testo": "Beach, coves, couscous. Crowded in August with difficult parking; much more pleasant in June and September."
      },
      {
        "nome": "Erice",
        "perChi": "one night of silence",
        "testo": "Small, medieval, almost empty at night. Few beds, wind and fog. It's for one night, no more."
      }
    ],
    sapori: [
      {
        "nome": "Arancine",
        "testo": "Fried rice balls with ragù or butter and ham. Here it's «arancina», feminine."
      },
      {
        "nome": "Panelle and crocchè",
        "testo": "Chickpea-flour fritters served in a bun, with potato croquettes. Pure street food, to eat at the market."
      },
      {
        "nome": "Sfincione",
        "testo": "Soft focaccia with onion, caciocavallo, anchovies and tomato. Bought from street vendors and bakeries."
      },
      {
        "nome": "Pane con la milza",
        "testo": "A bun with veal spleen and lung, at the historic stalls; choose «schietta» (with lemon and salt) or «maritata» (with caciocavallo)."
      },
      {
        "nome": "Pasta con le sarde and fish couscous",
        "testo": "Pasta with sardines, wild fennel, raisins and pine nuts is a Palermo dish. Fish couscous is typical of Trapani and San Vito."
      },
      {
        "nome": "Cassata and cannoli",
        "testo": "The Sicilian sweets par excellence: cassata with ricotta and marzipan, cannoli filled to order."
      }
    ],
    attenzioni: [
      "Palermo has a ZTL in the historic center and fines arrive at home: leave the car outside and use guarded car parks.",
      "Unofficial parking attendants are common: pay only official or guarded car parks.",
      "Leave nothing visible in the car, especially in urban areas and near archaeological sites.",
      "Pickpockets in markets and crowded streets: carry your backpack in front.",
      "Segesta and Selinunte have no shade: water, a hat, and visit early in summer.",
      "Site hours and prices change: always check the official websites before going."
    ],
    gite: [
      {
        "nome": "Cefalù",
        "distanza": "about 70 km from Palermo",
        "come": "Regional train in about an hour",
        "testo": "The Norman cathedral with its Pantocrator, part of the UNESCO Arab-Norman route, the medieval wash-house and the beach below the Rocca."
      },
      {
        "nome": "Bagheria and its Baroque villas",
        "distanza": "about 15 km from Palermo",
        "come": "Train or car",
        "testo": "Villa Palagonia with its monster statues and the Renato Guttuso museum, in half a day."
      },
      {
        "nome": "Favignana",
        "distanza": "about 30 minutes by hydrofoil from Trapani",
        "come": "Hydrofoil from Trapani harbour, then bike",
        "testo": "Cala Rossa and the tuff quarries in a day, returning on the last hydrofoil."
      },
      {
        "nome": "Mazara del Vallo",
        "distanza": "about 25 km from Marsala",
        "come": "By car or train",
        "testo": "The casbah with its alleys and ceramics, and the Dancing Satyr, the bronze statue fished out of the sea."
      }
    ],
    faq: [
      {
        "domanda": "How many days does western Sicily need?",
        "risposta": "Seven or eight: two or three in Palermo with Monreale, then Segesta, Erice and Trapani, Mozia and the salt pans, Selinunte and a beach day at San Vito or the Zingaro."
      },
      {
        "domanda": "How do I get from Palermo airport to the centre?",
        "risposta": "By the Prestia e Comandè bus, every half hour, about 50 minutes to the Central Station, about €6 online; or by the Trinacria Express train or a fixed-fare taxi."
      },
      {
        "domanda": "Is there a combined ticket for Segesta and Selinunte?",
        "risposta": "Yes, since 2026 there is the Archeopass: €25.40 full price, valid seven days, with one entry to Segesta, one to Selinunte and Gibellina."
      },
      {
        "domanda": "Do I need a car?",
        "risposta": "Not in Palermo, where it is a problem because of the limited traffic zone and parking. For the rest of the west, yes: sites, salt pans and beaches are far apart and public transport is scarce."
      },
      {
        "domanda": "When should I go?",
        "risposta": "April to June and September to October. In summer the archaeological parks have no shade; in winter Palermo and the sites are easy to visit, with the sea out of play."
      },
      {
        "domanda": "Is Palermo safe?",
        "risposta": "Generally yes, with the usual big-city care: pickpockets in the markets, nothing visible in the car and only official or attended car parks, since unofficial parking attendants are common."
      }
    ],
    esperienzeSlugs: ['monreale', 'street-food-palermo'],
    tripSlugs: ['sicilia-completa'],
    imageAlt: "The crenellated viewpoint of Erice above a sea of clouds, with the Trapani coast in the background",
    immagine: '/images/italia/sicilia-occidentale.jpg',
  },
  {
    slug: 'isole-siciliane',
    paeseSlug: 'italia',
    ordine: 18,
    nome: "Egadi, Pantelleria and Pelagie",
    tipologia: ['isole', 'mare', 'natura'],
    giorniConsigliati: "4-5 days per archipelago",
    visitataPersonalmente: true,
    introduzione:
      "The other Sicilian islands, the ones that aren't the Aeolians: the **Egadi** off Trapani, with Favignana and the tuff quarries; **Pantelleria**, closer to Africa than to Sicily, without a sand beach; and the **Pelagie**, with Lampedusa sitting on the African plate and having one of the most celebrated beaches in the Mediterranean.",
    percheAndarci:
      "They're three worlds different from one another and from everything else: Favignana is transparent sea and the industrial archaeology of the tonnara, Pantelleria is lava rock, wind and wine, Lampedusa is geologically Africa and has a sea unlike anything in Italy.",
    cosaVedere: [
      "Favignana: Cala Rossa, Cala Azzurra, the **tuff quarries** that hollowed out the island and the former Florio tonnara plant",
      "Levanzo, with the **Grotta del Genovese** and its Paleolithic cave paintings",
      "Marettimo, the wildest of the Egadi, with almost no tourism",
      "Pantelleria: the **Lago Specchio di Venere**, the dammusi, the Pantesco gardens and the natural steam caves",
      "The Montagna Grande and the Arco dell'Elefante in Pantelleria",
      "Lampedusa: the **Spiaggia dei Conigli**, a nature reserve where the Caretta caretta turtle nests, with regulated access",
      "Linosa, volcanic and black, with two hundred inhabitants",
    ],
    cosaFare: [
      "Touring Favignana by bicycle: it's the right way, and the island is flat",
      "A night swim in the Lago Specchio di Venere in Pantelleria, with thermal mud on the shore",
      "Visiting a Pantelleria winery, where the vine is grown **in pits dug into the ground** to protect it from the wind, a technique recognized as UNESCO intangible heritage",
      "Snorkeling and diving: in the Egadi and the Pelagie they're among the best in Italy",
      "The Grotta del Genovese on Levanzo, with engravings from twelve thousand years ago",
    ],
    doveDormire:
      "Favignana has the widest offering and the most accessible prices. On Pantelleria you sleep in **dammusi**, the lava-stone houses with domed roofs, the right formula. Lampedusa has a seasonal offering that almost entirely closes in winter. **On all three, places sell out in August.**",
    doveMangiare:
      "In the Egadi, tuna in all its preserves: the Favignana tonnara was the most important in the Mediterranean, and the **mattanza** was practiced until a few decades ago. On Pantelleria, **pesto pantesco**, capers, which here are a Slow Food presidium and are picked by hand, and **passito di Pantelleria**, one of the great sweet wines of the world. On Lampedusa, fish, and a cuisine shaped by the closeness to Tunisia.",
    comeArrivare:
      "**Egadi:** hydrofoil from Trapani, twenty minutes to Favignana. **Pantelleria:** flight from Trapani or Palermo (in season also from Milan and Rome), or overnight ferry from Trapani, six hours. **Lampedusa:** flight from Palermo or Catania, or ferry from Porto Empedocle, eight hours. They're the Italian islands farthest from the mainland.",
    comeSpostarsi:
      "Favignana by bicycle or scooter. **Pantelleria requires a car**: it's large, mountainous and the points of interest are spread out. Lampedusa by scooter or car, but it's small.",
    periodoMigliore:
      "**June and September**, like all the smaller islands. On Pantelleria the season is longer and the island works in spring and autumn too thanks to wine and thermalism. Lampedusa from November to March almost entirely closes.",
    costi:
      "The main expense is transport, and it's no small one: Pantelleria and Lampedusa require a flight or a long ferry. **The Spiaggia dei Conigli on Lampedusa has regulated and capped access** for turtle nesting: it's worth finding out beforehand. Budget: about €70-90 a day per person with a simple double room, bike hire and trattoria meals. Mid-range: €130-180 with a dammuso or hotel, car or scooter and a boat trip. High: over €280 with boutique dammusi, a private boat and fish dinners.",
    erroriDaEvitare: [
      "Going to Pantelleria looking for sand beaches: **there are none**. You enter the water from the rocks, and those who don't know are disappointed",
      "Underestimating the wind on Pantelleria: it's a constant and can be strong for days",
      "Showing up at the Spiaggia dei Conigli without knowing the access rules, since it's capped",
      "Planning tight ferry connections for Pantelleria and Lampedusa, which don't sail in rough seas",
      "Doing Favignana by car: it's flat, small and the car is a nuisance: the bike is the right vehicle",
      "Going to Lampedusa off-season expecting services: from November to March the island shuts down",
    ],
    confronti: [
      {
        titolo: "Favignana, Pantelleria or Lampedusa",
        introduzione:
          "They get lumped together because they're all \"Sicilian islands\", but they're three entirely different trips in geology, accessibility, cost and type of vacation.",
        opzioni: [
          {
            nome: "Favignana and the Egadi",
            sintesi: "Twenty minutes by hydrofoil from Trapani: flat island, transparent sea, tuff quarries and the industrial archaeology of the Florio tonnara.",
            costo: "the lowest of the three, both to get there and to stay",
            durata: "3-4 days",
            pro: [
              "Accessibility: you arrive in twenty minutes from Trapani, even as a day trip",
              "You tour it by bicycle: the island is flat and small",
              "Cala Rossa and Cala Azzurra have water that holds up against any comparison",
              "The **tuff quarries** are a setting you don't find elsewhere: the island was hollowed out, and today there are underground gardens inside the quarries",
              "Levanzo with its Paleolithic cave paintings is twenty minutes away",
            ],
            contro: [
              "Very crowded in July and August: it's the Sicilians' island and in those months you can tell",
              "Few sand beaches, you enter the water from the rocks",
              "Little life beyond the sea",
            ],
            perChi: "Those with few days, those coming from western Sicily, those who want to spend little.",
          },
          {
            nome: "Pantelleria",
            sintesi: "Closer to Africa than to Sicily: a volcanic island of black rock, without sand beaches, with dammusi, constant wind and heroic viticulture.",
            costo: "medium-high, but without mass tourism",
            durata: "5-7 days",
            pro: [
              "It looks like no other Italian island: lava-stone terraces, **Pantesco gardens** (circular walls that protect a single tree), natural steam caves",
              "The **Pantesco bush-trained vine** is UNESCO intangible heritage: it's grown in pits dug into the ground to protect it from the wind",
              "Passito and capers are among the best products in Italy",
              "The Lago Specchio di Venere with thermal mud and the night swim",
              "Return tourism, not mass: people come back",
            ],
            contro: [
              "**No sand beach**: you enter the water from the rocks, and for many it's a serious problem",
              "Wind is a constant and can blow hard for days",
              "You need a car: the island is large and mountainous",
              "Connections less frequent and more expensive",
            ],
            perChi: "Those seeking an island of character rather than beaches, those who love wine, those who come back.",
          },
          {
            nome: "Lampedusa and the Pelagie",
            sintesi: "The southernmost island of Italy, geologically on the **African plate**, with the Spiaggia dei Conigli and a sea unlike anything in the rest of the country.",
            costo: "high, above all to get there",
            durata: "5-7 days",
            pro: [
              "The sea is the most beautiful in Italy: transparent water over light seabeds, with shades you can see from above",
              "The **Spiaggia dei Conigli** is a nature reserve and a nesting site of the Caretta caretta",
              "Geologically it's Africa: the vegetation, rock and landscape aren't Mediterranean in the Italian sense",
              "Linosa, volcanic and black, a few miles away, with two hundred inhabitants",
            ],
            contro: [
              "The hardest to reach: a flight or eight hours of ferry from Porto Empedocle",
              "High prices in high season, with the season concentrated in three months",
              "From November to March the island almost entirely shuts down",
              "Access to the Spiaggia dei Conigli is capped and regulated",
              "Barren island: those looking for green won't find it",
            ],
            perChi: "Those who put the sea first and accept the cost and the distance to have it at the highest level.",
          },
        ],
        raccomandazione:
          "For pure, uncompromising sea, **Lampedusa**: it's the most beautiful in Italy and worth the trip, as long as you go in June or September and factor in the cost. For an island with a character of its own and a culture to understand, **Pantelleria**, knowing there are no sand beaches. **Favignana** is the right choice for those already in western Sicily with three days: it costs little, you arrive in twenty minutes and it doesn't disappoint.",
      },
    ],
    miaEsperienza:
      "These three islands show well how wide the word \"Sicily\" is. Favignana is the simplest and most immediate: you arrive in twenty minutes from Trapani, rent a bike and in a day you've toured all of it, with the water of Cala Rossa a turquoise that doesn't look Italian. What makes it different from the other islands is the tuff: for centuries building stone was quarried here, and the result is a landscape of open-pit quarries, with vertical yellow walls and, inside some, underground gardens planted on the floor. Pantelleria is the exact opposite and the island I found the most interesting: no sand, black rock everywhere, wind that never stops, and a viticulture in which the vines grow inside pits dug into the ground to shelter them, a technique so particular that it was recognized as intangible heritage by UNESCO. The night swim in the Specchio di Venere, with the thermal mud, is one of those things nobody tells you about beforehand. Lampedusa, finally, has the most beautiful sea in Italy, no argument; but it's geologically Africa, barren, far away and expensive, and you go for that and only for that.",
    luoghi: [
      {
        "nome": "Favignana: coves and the Ex Stabilimento Florio",
        "testo": "A butterfly-shaped island, flat and hollowed by tuff quarries. Cala Rossa and Cala Azzurra have transparent water over white rock. In town the former Florio plant, the 19th-century tuna fishery, tells the story of the mattanza, no longer practiced.",
        "come": "Hydrofoil from Trapani. On the island you rent a bicycle: distances are short.",
        "quando": "June and September. Morning for the coves, afternoon for the museum. In August it is crowded.",
        "tempo": "2 days",
        "costo": "Hydrofoil from Trapani from about €12 each way; the former Florio plant has a ticket of a few euros",
        "lat": 37.9253,
        "lng": 12.3289,
        "consiglio": "Bring rubber shoes: almost no cove has sand, you enter from the rock."
      },
      {
        "nome": "Tuff quarries and underground gardens",
        "testo": "For centuries the island was a quarry: building stone for half of western Sicily came from here. The result is pits with vertical walls, some turned into underground gardens, sheltered from the wind, with citrus and plants.",
        "come": "By bicycle, with signs along the secondary roads. Some quarries are visitable through private operators.",
        "quando": "Morning or late afternoon; in summer the quarries give shade and coolness.",
        "tempo": "1-2 hours",
        "consiglio": "Ask in town which gardens are open: hours and entry change from quarry to quarry."
      },
      {
        "nome": "Levanzo and Grotta del Genovese",
        "testo": "The smallest of the three main Egadi islands, with a single fishing village. The Grotta del Genovese holds Upper Palaeolithic and Neolithic engravings and paintings.",
        "come": "Hydrofoil from Trapani or Favignana. The cave is reached on foot or by boat and visited with a guide.",
        "quando": "June and September. The visit is by booking and in small groups: plan for the morning.",
        "tempo": "half a day",
        "costo": "About €20 for the cave alone, about €40 with transport",
        "orari": "By reservation only, at least 48 hours ahead, with morning visits",
        "url": "https://www.ampisoleegadi.it/",
        "lat": 38.0031,
        "lng": 12.3222,
        "consiglio": "Book the cave visit the day before, and wear closed shoes for the path."
      },
      {
        "nome": "Marettimo",
        "testo": "The wildest and most remote of the Egadi, almost without tourism, with a single village of white houses and an interior of trails. The sea caves are seen by boat.",
        "come": "Hydrofoil from Trapani (longer than the one to Favignana) or ferry. You get around on foot and by boat.",
        "quando": "June and September. In rough seas the runs are cancelled.",
        "tempo": "1-2 days",
        "lat": 37.9694,
        "lng": 12.0572,
        "consiglio": "The boat tour of the caves is the main experience; agree the price with the boatman."
      },
      {
        "nome": "Pantelleria: Lago Specchio di Venere and the dammusi",
        "testo": "A volcanic island closer to Tunisia than to Sicily. The Lago Specchio di Venere is a lake in a crater, with thermal mud on the shore. Dammusi are lava-stone houses with domed roofs, and the vine is grown as a low bush in pits dug in the ground, a UNESCO-recognized technique.",
        "come": "Flight from Trapani, Palermo or seasonally from the mainland, or an overnight ferry from Trapani. On the island you need a car, booked ahead.",
        "quando": "Spring and September. The lake at sunset, with the mud already warm. The wind is constant.",
        "tempo": "4-5 days",
        "costo": "Free access to the lake",
        "url": "https://www.parconazionalepantelleria.it/",
        "lat": 36.8158,
        "lng": 11.9862,
        "consiglio": "Don't look for sandy beaches: there are none, you enter the water from the rocks or the thermal pools."
      },
      {
        "nome": "Pantelleria: Montagna Grande and the Pantesco gardens",
        "testo": "Montagna Grande is the highest point of the island, with pine woods and trails. Pantesco gardens are circular dry-stone walls protecting a single orange tree from the wind.",
        "come": "By car to the foot of Montagna Grande, then on foot. The gardens can be seen along inner roads and on some farms.",
        "quando": "Morning. Strong wind and cool at altitude even in summer.",
        "tempo": "half a day",
        "lat": 36.7807,
        "lng": 12.005,
        "consiglio": "Visit a winery and try the passito: visits are booked."
      },
      {
        "nome": "Lampedusa: Spiaggia dei Conigli",
        "testo": "A beach of pale sand and turquoise water inside a nature reserve, where the Caretta caretta turtle nests. The island sits on the African plate. Access is regulated to protect the nests.",
        "come": "Flight from Palermo or Catania, or a ship from Porto Empedocle, a long crossing. From town by scooter or car to the car park, then on foot.",
        "quando": "June and September. In high season access may be capped and by booking.",
        "tempo": "half a day",
        "costo": "Free access, with compulsory booking in summer and a daily cap",
        "url": "https://www.ampisolepelagie.it/",
        "lat": 35.51,
        "lng": 12.5584,
        "consiglio": "Find out the season's access rules before you leave and arrive early in the morning."
      },
      {
        "nome": "Linosa",
        "testo": "A black volcanic island halfway between Lampedusa and Sicily, with a few hundred inhabitants. Brightly coloured houses, lava beaches and clear water for snorkelling.",
        "come": "Ship from Sicily or hydrofoil from Lampedusa in season. You cover it on foot in a day.",
        "quando": "June and September; out of season connections are sparse.",
        "tempo": "1 day or one night",
        "lat": 35.8667,
        "lng": 12.8667,
        "consiglio": "Check the return times before leaving: in rough seas runs are cancelled."
      },
      {
        "nome": "Ex Stabilimento Florio",
        "testo": "The Florio family's nineteenth-century tuna plant on Favignana harbour, restored as a museum: the sheds where tuna was processed, the boats of the mattanza and the photos and voices of the fishermen.",
        "come": "On foot from the harbour, a few minutes from the ferry.",
        "quando": "In the hottest hours, when the coves are in full sun.",
        "tempo": "1-2 hours",
        "costo": "A ticket of a few euros; hours change with the season",
        "lat": 37.9303,
        "lng": 12.3227
      },
      {
        "nome": "Pantelleria from the sea and the Elephant Arch",
        "testo": "A boat trip around the island is the way to see the lava coasts, caves and beachless coves. The Elephant Arch, a lava rock shaped like a trunk dipping into the sea, is the most photographed spot.",
        "come": "Boats leave from Pantelleria harbour; the Arch can also be reached by car along the east coast.",
        "quando": "On days without strong wind: book the day before and reconfirm in the morning.",
        "tempo": "a full day",
        "costo": "Shared day trip from about €60 per person with lunch; a private boat costs much more",
        "lat": 36.7929,
        "lng": 12.0536
      },
      {
        "nome": "Lampedusa by boat",
        "testo": "The trip around the island stops at the coves of the south coast, with pale seabeds that look like pools, and the Tabaccara, one of the clearest bays in the Mediterranean. Many of these coves cannot be reached from land.",
        "come": "Boats leave from the harbour, with lunch on board; book in town the day before.",
        "quando": "June to September, in calm seas.",
        "tempo": "a full day",
        "lat": 35.515,
        "lng": 12.58
      }
    ],
    programmi: [
      {
        "titolo": "3 days",
        "tappe": [
          "Day 1: hydrofoil from Trapani to Favignana, bike to Cala Rossa and the coves of the eastern wing",
          "Day 2: former Florio plant in the morning, tuff quarries in the afternoon, tuna dinner",
          "Day 3: Levanzo and Grotta del Genovese by booking, back to Trapani by hydrofoil"
        ]
      },
      {
        "titolo": "5 days",
        "tappe": [
          "Day 1: flight or overnight ferry to Pantelleria, pick up the car",
          "Day 2: Lago Specchio di Venere and the mud, swims along the coast",
          "Day 3: Montagna Grande, pantesco gardens and a winery",
          "Day 4: tour of the dammusi and thermal pools, dinner with ricotta and mint ravioli",
          "Day 5: return with margin for wind and sea"
        ]
      },
      {
        "titolo": "7 days",
        "tappe": [
          "Day 1-2: Lampedusa, Spiaggia dei Conigli with the season's rules",
          "Day 3: boat tour around the island",
          "Day 4: Linosa as a day trip or with one night",
          "Day 5-6: back to Palermo or Porto Empedocle, then Egadi or Pantelleria",
          "Day 7: margin for rough seas"
        ]
      }
    ],
    zone: [
      {
        "nome": "Favignana (town and Cala Rossa)",
        "perChi": "those arriving from the mainland for a day or a few days",
        "testo": "The widest offer and the most accessible prices of the three islands. In August it's full and noisy; you bike from any lodging."
      },
      {
        "nome": "Pantelleria (Khamma and Scauri)",
        "perChi": "anyone seeking dammusi and quiet",
        "testo": "Sleep in a dammuso in the countryside, away from the port, with a garden and lava walls. You need a car for everything and you eat nearby."
      },
      {
        "nome": "Lampedusa town",
        "perChi": "anyone seeking sea and services",
        "testo": "Seasonal lodging close to the port and beaches. From November to March almost everything closes. You rent a scooter for the farther beaches."
      },
      {
        "nome": "Levanzo or Marettimo",
        "perChi": "those wanting silence",
        "testo": "Few beds, few restaurants, no nightlife. These are islands for a quiet night, with runs depending on the sea."
      }
    ],
    sapori: [
      {
        "nome": "Egadi tuna",
        "testo": "The Favignana tonnara was among the most important in the Mediterranean. Eaten fresh and preserved: ventresca, bottarga, mosciame."
      },
      {
        "nome": "Pesto pantesco",
        "testo": "A raw sauce of tomato, almonds, basil and garlic, often on pasta. Found on Pantelleria."
      },
      {
        "nome": "Ricotta and mint ravioli",
        "testo": "Ravioli «amari» with ricotta and mint, typical of Pantelleria, dressed with tomato sauce."
      },
      {
        "nome": "Pantelleria capers",
        "testo": "A Slow Food Presidium, hand-picked and kept under salt. Their aroma is stronger than others."
      },
      {
        "nome": "Passito di Pantelleria",
        "testo": "Sweet, amber wine from Zibibbo grapes, among the great sweet wines of the world. Tasted at the winery."
      }
    ],
    attenzioni: [
      "In rough seas ferries and hydrofoils don't leave, especially for Pantelleria and Lampedusa: allow a margin and don't book a flight for the same day.",
      "At Spiaggia dei Conigli access is regulated to protect the turtles: find out the season's rules and don't take sand or shells away.",
      "The Grotta del Genovese is visited only with a guide and by booking: don't count on free entry.",
      "On Pantelleria look for a car early, because few vehicles are available in season.",
      "Fresh water is scarce on Pantelleria, Lampedusa and the minor islands: use it sparingly.",
      "The wind is constant on Pantelleria: choose sheltered coves and check the forecast."
    ],
    gite: [
      {
        "nome": "Erice from Trapani",
        "distanza": "about 10 minutes by cable car",
        "come": "Trapani-Erice cable car, which stops in strong wind, or bus",
        "testo": "The medieval village 750 metres above Trapani, with the Castle of Venus and almond pastry shops: half a day before or after the Egadi."
      },
      {
        "nome": "Mozia and the Stagnone lagoon",
        "distanza": "about 30 km from Trapani",
        "come": "By car to the jetty, then a few minutes by boat",
        "testo": "The Phoenician island in the lagoon, with the Whitaker museum, and the salt pans at sunset on the way back."
      },
      {
        "nome": "Levanzo from Favignana",
        "distanza": "a few minutes by hydrofoil",
        "come": "Hydrofoil, with a booked cave visit",
        "testo": "A fishing village, the Grotta del Genovese with its prehistoric engravings and a swim at Cala Minnola."
      },
      {
        "nome": "Linosa from Lampedusa",
        "distanza": "about an hour by hydrofoil",
        "come": "Hydrofoil in season, check the return times",
        "testo": "The black volcanic island with colourful houses, to walk around in a day."
      }
    ],
    faq: [
      {
        "domanda": "Which island: Favignana, Pantelleria or Lampedusa?",
        "risposta": "Favignana for those with few days leaving from Trapani; Pantelleria for landscape, wine and quiet, knowing it has no sandy beaches; Lampedusa for the finest sea, allowing for distance and cost."
      },
      {
        "domanda": "How do I get to Pantelleria?",
        "risposta": "By plane from Trapani or Palermo, and in season from the mainland, or by overnight ferry from Trapani, about six hours. On the island you need a car, booked in advance."
      },
      {
        "domanda": "Do I need to book Rabbit Beach?",
        "risposta": "In summer, yes: access is free but capped and by reservation, to protect the loggerhead turtle nests. There are no bars, so bring water and shade."
      },
      {
        "domanda": "Can Favignana be explored by bike?",
        "risposta": "Yes, it is flat and small: bikes are hired near the harbour and are the best way around. In August book one in advance."
      },
      {
        "domanda": "When should I go?",
        "risposta": "June and September. Pantelleria also works in spring and autumn; Lampedusa almost shuts down from November to March."
      },
      {
        "domanda": "Does rough sea block connections?",
        "risposta": "Yes, especially to Pantelleria, Lampedusa, Levanzo and Marettimo. Leave a spare day before the flight home."
      }
    ],
    esperienzeSlugs: ['passito-pantelleria'],
    tripSlugs: ['isole-siciliane'],
    imageAlt: "The turquoise water and low rocks of Lido Burrone in Favignana, Egadi Islands",
    immagine: '/images/italia/isole-siciliane.jpg',
  },
]
