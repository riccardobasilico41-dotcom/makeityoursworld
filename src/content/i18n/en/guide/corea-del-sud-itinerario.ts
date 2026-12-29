import type { Guida } from '@/content/guide/types'

/**
 * English translation of src/content/guide/corea-del-sud-itinerario.ts.
 *
 * PDF guide «South Korea». The story comes from src/content/viaggi/18-corea-del-sud-itinerario.md
 * (14 days with friends, independently: KTX, express buses, rental car only on Jeju).
 * Entry, emergencies, embassy, honorary consulate in Busan, Seoul hospitals, health:
 * Viaggiare Sicuri (revised 7 Oct 2026). Site tickets and opening hours not verified:
 * the guide points to the official websites (reachable on 2 Nov 2026).
 *
 * Road distances: OSRM on OpenStreetMap. Flights: straight-line distance.
 * Coordinates: src/content/mappe/coordinate.ts (OpenStreetMap).
 */

export const guidaCorea: Guida = {
  slug: 'corea-del-sud-itinerario',
  tripSlug: 'corea-del-sud-itinerario',
  paese: 'South Korea',
  titolo: 'South Korea',
  sottotitolo: 'Seoul, the DMZ, Seoraksan, Andong, Gyeongju, Busan and the haenyeo of Jeju. Fourteen days, day by day.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'I did this trip with friends, independently: KTX trains and express buses booked in advance, a rental car only on Jeju. Fourteen days from Seoul to the east coast, then down through Andong, Gyeongju and Busan, and the flight to Jeju.',
    'The story is on the website. Here you will find the distances, the coordinates, the bookings to make beforehand (Secret Garden, DMZ, templestay, Hallasan), the emergency numbers and a Korean phrasebook with the hangul to show.',
    'I rechecked entry rules and contacts in December 2026: until 31 December 2027 Italian, UK and US citizens do not need to apply for the K-ETA. I could not verify site prices and opening hours on official sources, so I do not give them.',
  ],
  cosaInPiu: [
    'A page for each day with distances, times, GPS coordinates and a QR code to the website page',
    'K-ETA suspended until the end of 2027, online Arrival Card, international driving permit for Jeju',
    'The bookings you cannot make on the spot: Secret Garden, DMZ, templestay, Hallasan',
    'Embassy in Seoul, honorary consulate in Busan, international hospitals in Seoul, emergency numbers',
    'Korean phrasebook with hangul',
  ],
  tappe: [
    { nome: 'Seoul', gps: [37.56668, 126.97829], giorno: 'Days 1-4', etichetta: 'sinistra' },
    { nome: 'DMZ', gps: [37.91756, 126.69053], giorno: 'Day 3', etichetta: 'sinistra' },
    { nome: 'Sokcho · Seoraksan', gps: [38.20696, 128.59134], giorno: 'Days 5-6', etichetta: 'destra' },
    { nome: 'Andong · Hahoe', gps: [36.56325, 128.73074], giorno: 'Day 7', etichetta: 'sinistra' },
    { nome: 'Gyeongju', gps: [35.85567, 129.22488], giorno: 'Days 8-9', etichetta: 'destra' },
    { nome: 'Busan', gps: [35.17995, 129.07524], giorno: 'Days 10-11', etichetta: 'destra' },
    { nome: 'Jeju', gps: [33.48877, 126.49871], giorno: 'Days 12-14', etichetta: 'sinistra' },
    { nome: 'Seongsan', gps: [33.45889, 126.94082], giorno: 'Days 12-13', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival in Seoul and Gwangjang',
      paginaSito: '/esperienze/corea-del-sud/gwangjang-cibo-strada',
      racconto:
        'After landing at Incheon we took the AREX into the centre, about an hour, and settled between Myeongdong and Jongno. An easy day: the T-money card bought at the first convenience store, a test run of Naver Map and dinner at Gwangjang market, on stools in front of the people cooking: bindaetteok, mayak gimbap, tteokbokki.',
      tratte: [{ da: 'Incheon Airport', a: 'Central Seoul', km: 58, minuti: 66, nelMioViaggio: 'about an hour on the AREX' }],
      luoghi: [
        {
          nome: 'Gwangjang Market',
          indirizzo: 'Jongno-gu, Seoul',
          gps: [37.57019, 126.9995],
          nota: 'You pay at the stalls, often in cash.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Between Myeongdong and Jongno, near a metro station.',
    },
    {
      numero: 2,
      titolo: 'Palaces and the War Memorial',
      paginaSito: '/esperienze/corea-del-sud/gyeongbokgung-hanbok',
      racconto:
        'In the morning Changdeokgung with the guided tour of the Secret Garden, booked online a few days earlier because numbers are limited. In the afternoon Gyeongbokgung for the changing of the guard, maybe in hanbok, which gets you in for free. At the end of the day the War Memorial of Korea, free: it makes the next day\'s DMZ readable.',
      tratte: [],
      senzaStrada: 'Metro and on foot.',
      luoghi: [
        {
          nome: 'Gyeongbokgung',
          indirizzo: 'Jongno-gu, Seoul',
          gps: [37.57975, 126.97668],
          nota: 'Closed on Tuesdays; the other palaces close on Mondays. Entry is free in hanbok. Check tickets and opening hours beforehand.',
          fonti: ['osm'],
        },
        {
          nome: 'Changdeokgung and the Secret Garden',
          indirizzo: 'Jongno-gu, Seoul',
          nota: 'The Secret Garden can only be visited with a guide, numbers limited: book online a few days ahead.',
          fonti: [],
        },
      ],
      mangiare: [],
      dormire: 'Seoul.',
    },
    {
      numero: 3,
      titolo: 'The DMZ',
      paginaSito: '/esperienze/corea-del-sud/tour-dmz-terzo-tunnel',
      racconto:
        'Authorised tour early in the morning, with your original passport: copies are not accepted at the checkpoint. Imjingak with the Freedom Bridge, the Third Infiltration Tunnel (1,635 metres, on foot and bent over), the Dora Observatory with the view of Kaesong, and Dorasan station, which has been waiting since 2002 for a train to Pyongyang. We also went into the JSA at Panmunjom, but you cannot do that today: it has been closed to tourists since July 2023 and since May 2025 the UN Command only opens special visits for official delegations (situation checked in December 2026).',
      tratte: [{ da: 'Seoul', a: 'DMZ, Third Tunnel', km: 65, minuti: 79 }],
      luoghi: [
        {
          nome: 'Third Infiltration Tunnel and Dora Observatory',
          indirizzo: 'Paju, Gyeonggi-do',
          gps: [37.91756, 126.69053],
          nota: 'Only with an authorised tour. Check the tour price with the operator when booking. JSA closed to tourists since July 2023: be wary of tours that promise it.',
          fonti: ['osm', 'jsa'],
        },
      ],
      mangiare: [],
      dormire: 'Seoul.',
    },
    {
      numero: 4,
      titolo: 'Bukchon, the fortress and the jjimjilbang',
      paginaSito: '/esperienze/corea-del-sud/jjimjilbang',
      racconto:
        'In the morning Bukchon, the hanok village that is still lived in, and Insadong. In the afternoon a stretch of the Seoul city wall along the ridge, with the city below. In the evening the jjimjilbang: baths separated by sex and without swimsuits, a common room in pyjamas where families sleep on the floor. For little more than ten euros, and you can sleep there if you like.',
      tratte: [],
      senzaStrada: 'On foot and by metro.',
      luoghi: [],
      mangiare: [],
      dormire: 'Seoul.',
    },
    {
      numero: 5,
      titolo: 'Sokcho and the Abai village',
      paginaSito: '/destinazioni/corea-del-sud/sokcho-seoraksan',
      racconto:
        'Express bus from Seoul to Sokcho, about two and a half hours: the train does not come this far. In the afternoon the Abai village, founded by North Korean refugees, crossing the canal on the galsseonbae, the cable barge that passengers pull by hand. For dinner ojingeo sundae, stuffed squid.',
      tratte: [{ da: 'Seoul', a: 'Sokcho', km: 193, minuti: 163, mezzo: 'express bus', nelMioViaggio: 'about 2 and a half hours' }],
      luoghi: [],
      mangiare: [],
      dormire: 'Sokcho.',
    },
    {
      numero: 6,
      titolo: 'Seoraksan and Ulsanbawi',
      paginaSito: '/destinazioni/corea-del-sud/sokcho-seoraksan',
      racconto:
        'The bronze Buddha of Sinheungsa at the entrance, then the climb to Ulsanbawi: about four hours there and back, the last stretch on 808 metal steps up the granite face. In October, with the autumn colours, there are queues on the trail at weekends: go on a weekday. If you do not hike, take the cable car to Gwongeumseong. Transfer to Andong in the evening or the next morning.',
      tratte: [],
      senzaStrada: 'Local bus from Sokcho to the park entrance.',
      luoghi: [
        {
          nome: 'Seoraksan National Park',
          indirizzo: 'Sogongwon entrance, Sokcho',
          nota: 'Check tickets, cable car and trail opening hours before you go.',
          fonti: [],
        },
      ],
      mangiare: [],
      dormire: 'Sokcho.',
    },
    {
      numero: 7,
      titolo: 'Andong and Hahoe village',
      paginaSito: '/destinazioni/corea-del-sud/andong',
      racconto:
        'From Andong to Hahoe village, a UNESCO site, lived in by the same family for six hundred years: tiled noble houses in the centre, thatched farmers\' houses around them. We slept inside the village, in a hanok: at five the coaches leave and what remains is the river and a few old people sitting outside. For dinner andong jjimdak.',
      tratte: [{ da: 'Sokcho', a: 'Andong', km: 288, minuti: 238 }],
      luoghi: [],
      mangiare: [],
      dormire: 'Hanok in Hahoe village (name not recorded).',
    },
    {
      numero: 8,
      titolo: 'Gyeongju, the Silla capital',
      paginaSito: '/destinazioni/corea-del-sud/gyeongju',
      racconto:
        'By bike among the royal tombs of Daereungwon, right in the middle of town: you can go inside one and see the gold crown where it was found. Then Cheomseongdae, the 7th-century observatory. After dark Anapji, the pond with its lit-up pavilions: half an hour that makes the day.',
      tratte: [{ da: 'Andong', a: 'Gyeongju', km: 126, minuti: 119 }],
      luoghi: [],
      mangiare: [],
      dormire: 'Gyeongju.',
    },
    {
      numero: 9,
      titolo: 'Seokguram, Bulguksa and templestay',
      paginaSito: '/esperienze/corea-del-sud/bulguksa-seokguram',
      racconto:
        'Seokguram at opening time, before the coaches: a granite dome from 751 with a three-and-a-half-metre Buddha, which you look at through a glass wall. Then Bulguksa, with its two 8th-century stone pagodas. In the afternoon templestay at a mountain monastery: evening ceremony, the ritual meal where you do not leave a single grain of rice, wake-up around four.',
      tratte: [{ da: 'Gyeongju', a: 'Bulguksa', km: 17, minuti: 20 }],
      luoghi: [
        {
          nome: 'Bulguksa and Seokguram',
          indirizzo: 'Mount Toham, Gyeongju',
          gps: [35.78899, 129.33089],
          nota: 'Check tickets and opening hours beforehand.',
          fonti: ['osm'],
        },
        {
          nome: 'Templestay',
          indirizzo: 'Official portal for temple stays',
          web: 'eng.templestay.com',
          nota: 'Choose a temple with a programme in English, otherwise much of what happens stays incomprehensible.',
          fonti: [],
        },
      ],
      mangiare: [],
      dormire: 'In a monastery (templestay).',
    },
    {
      numero: 10,
      titolo: 'Busan: Jagalchi and Gamcheon',
      paginaSito: '/esperienze/corea-del-sud/gamcheon-busan',
      racconto:
        'KTX or bus to Busan. In the morning Jagalchi fish market: you buy at the stalls downstairs and have it cooked upstairs. In the afternoon Gamcheon village, by bus up to the top and down on foot, leaving the mural trail for the side alleys. In the evening Gwangalli and the bridge lit up over the sea.',
      tratte: [{ da: 'Gyeongju', a: 'Busan', km: 84, minuti: 70, nelMioViaggio: 'just under half an hour by KTX' }],
      luoghi: [
        {
          nome: 'Gamcheon village',
          indirizzo: 'Saha-gu, Busan',
          gps: [35.09634, 129.00879],
          nota: 'People still live here: keep your voice down and no photos inside the houses.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Busan.',
    },
    {
      numero: 11,
      titolo: 'The UN cemetery and the coast',
      paginaSito: '/destinazioni/corea-del-sud/busan',
      racconto:
        'In the morning the United Nations Memorial Cemetery, the only one in the world dedicated to UN soldiers: headstones of young men from twenty-two countries. In the afternoon the Igidae coastal trail, with the Haeundae skyline, or Haedong Yonggungsa temple on the rocks, best avoided at weekends. For dinner dwaeji gukbap, the pork soup born here in 1951.',
      tratte: [],
      senzaStrada: 'Busan metro and buses.',
      luoghi: [
        {
          nome: 'United Nations Memorial Cemetery',
          indirizzo: 'Nam-gu, Busan',
          web: 'unmck.or.kr',
          nota: 'Opening hours on the official website.',
          fonti: [],
        },
      ],
      mangiare: [],
      dormire: 'Busan.',
    },
    {
      numero: 12,
      titolo: 'Flight to Jeju and the haenyeo museum',
      paginaSito: '/esperienze/corea-del-sud/haenyeo-jeju',
      racconto:
        'Busan-Jeju flight, under an hour, and a rental car with the international driving permit. Straight to the east coast: first the Haenyeo Museum in Gujwa-eup, which explains the bulteok, the hierarchy of the women divers and the 1932 uprising. We settled around Seongsan; for dinner a cooperative stall, where the divers sell their catch themselves.',
      tratte: [
        { da: 'Busan', a: 'Jeju', km: 302, minuti: 55, mezzo: 'flight (straight-line distance)' },
        { da: 'Jeju city', a: 'Seongsan', km: 46, minuti: 53 },
      ],
      luoghi: [
        {
          nome: 'Haenyeo Museum',
          indirizzo: 'Gujwa-eup, Jeju',
          gps: [33.51877, 126.88306],
          nota: 'Check tickets and opening hours beforehand.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Seongsan area.',
    },
    {
      numero: 13,
      titolo: 'Seongsan Ilchulbong and the haenyeo in the water',
      paginaSito: '/esperienze/corea-del-sud/seongsan-ilchulbong',
      racconto:
        'Sunrise on Seongsan Ilchulbong, twenty minutes of steps in the wind. In the morning, depending on the tides, the haenyeo diving demonstration at the foot of the cone: they go down about ten metres without tanks and resurface with the sumbisori, a piercing whistle. In the villages on the east coast you can also see them without a show: do not get close, do not take close-up photos, do not go into the bulteok. Free afternoon: Manjanggul, a stretch of the Olle Trail or the Jeju 4·3 Peace Park.',
      tratte: [],
      senzaStrada: 'By car along the east coast.',
      luoghi: [
        {
          nome: 'Seongsan Ilchulbong',
          indirizzo: 'Seongsan-eup, Jeju',
          gps: [33.45889, 126.94082],
          nota: 'Check the ticket and the time of the haenyeo demonstration (it depends on the tides) on site.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Seongsan area.',
    },
    {
      numero: 14,
      titolo: 'Heading home, or Hallasan with an extra half day',
      paginaSito: '/esperienze/corea-del-sud/hallasan',
      racconto:
        'Jeju-Seoul Gimpo flight and then Incheon, or a direct international flight, depending on connections. With an extra half day there is Hallasan, but only if you have already booked online: the two trails to the summit have daily quotas and without a booking you will not get past the checkpoint.',
      tratte: [{ da: 'Jeju', a: 'Seoul', km: 456, minuti: 70, mezzo: 'flight (straight-line distance)' }],
      luoghi: [
        {
          nome: 'Hallasan, booking the summit trails',
          indirizzo: 'Jeju',
          web: 'visithalla.jeju.go.kr',
          gps: [33.36143, 126.52942],
          nota: 'Daily quotas on the two trails that reach the top.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'No overnight stay.',
    },
  ],
  mappa: {
    percorso: ['Seoul', 'Sokcho', 'Andong', 'Gyeongju', 'Busan', 'Jeju', 'Seongsan'],
    ritorno: ['Jeju', 'Seoul'],
    legenda: 'Solid line: bus, KTX and road as far as Busan, then the flight to Jeju. Dashed line: the flight back to Seoul. The DMZ is a day trip from Seoul.',
    notaTempi: 'Road times estimated without traffic (OSRM on OpenStreetMap); flights are straight-line. Where the trip used KTX or express buses, the actual time is given.',
    notaTempiFonti: ['osrm'],
    scalaKm: 100,
  },
  pass: {
    nome: 'No pass',
    titolo: 'The bookings to make beforehand',
    occhiello: 'The first decision',
    regola:
      'Korea has no combined ticket. What counts are the limited-number bookings, which you cannot make up for on the spot, and transport: KTX trains and express buses are booked in advance, and on Jeju you need an international driving permit to rent a car.',
    scenari: [
      { situazione: 'Changdeokgung Secret Garden', scelta: 'Guided tour with limited numbers: book a few days ahead' },
      { situazione: 'DMZ', scelta: 'Authorised tour with your original passport. The JSA has been closed to tourists since July 2023' },
      { situazione: 'Templestay', scelta: 'Book a temple with a programme in English on eng.templestay.com' },
      { situazione: 'Hallasan', scelta: 'Book the summit trail on visithalla.jeju.go.kr' },
      { situazione: 'KTX trains', scelta: 'Book on letskorail.com' },
    ],
    esito: 'In October the autumn colours fill Seoraksan and the temples: at weekends there are queues on the trails. Travel on weekdays.',
    fonti: [],
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: [
        { voce: 'Passport', valore: 'At least 3 months\' remaining validity, undamaged: a torn or damaged one can be enough to be refused entry.', fonti: ['vs'] },
        { voce: 'Visa', valore: 'Not needed by Italian citizens for tourism under 90 days. You may be asked for a return ticket.', fonti: ['vs'] },
        { voce: 'K-ETA', valore: 'For Italian, UK and US citizens the requirement is suspended until 31 December 2027. If you travel later, check on k-eta.go.kr.', fonti: ['vs'] },
        { voce: 'Arrival Card', valore: 'Filled in on arrival, or beforehand online on e-arrivalcard.go.kr. Customs declaration only if you have goods to declare.', fonti: ['vs'] },
        { voce: 'Driving licence', valore: 'To drive on Jeju you need an international driving permit (Geneva 1949 or Vienna 1968). Car insurance is compulsory.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Money and phone',
      righe: [
        { voce: 'Currency', valore: 'South Korean won (KRW): notes of 1,000, 5,000, 10,000 and 50,000.', fonti: ['vs'] },
        { voce: 'T-money', valore: 'Rechargeable card for metro and buses, sold at convenience stores.' },
        { voce: 'Maps', valore: 'For walking and public transport routes I used Naver Map: download it and try it out beforehand.' },
        { voce: 'Phone', valore: 'Recent smartphones work. To call Italy from landlines you need the prefix of an international carrier (for example 001).', fonti: ['vs'] },
        { voce: 'Electricity', valore: '230 V, 60 Hz. Type C and F sockets: Italian plugs with two thin pins fit.', fonti: ['prese'] },
        { voce: 'Time zone', valore: 'Eight hours ahead of Italian time, seven when Italy is on summer time.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Health',
      righe: [
        { voce: 'Vaccinations', valore: 'None compulsory. After talking to your doctor, hepatitis B and typhoid; Japanese encephalitis only for children in summer.', fonti: ['vs'] },
        { voce: 'Hospitals', valore: 'Seoul has international centres with English-speaking staff: list on the emergencies page.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Calendar and customs',
      righe: [
        { voce: 'Palaces', valore: 'Gyeongbokgung closes on Tuesdays, the other palaces on Mondays. In hanbok you get in free.' },
        { voce: 'Autumn colours', valore: 'October: parks and temples packed at weekends.' },
        { voce: 'Temples', valore: 'On a templestay you follow the monastery\'s rhythm: silence, wake-up at four, no leftovers on your plate.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Police', valore: '112', fonti: ['vs'] },
      { voce: 'Ambulance and fire brigade (English too)', valore: '119', fonti: ['vs'] },
      { voce: 'Korea Travel Hotline, 24 hours a day in English', valore: '1330 (from a mobile 02-1330)', fonti: ['vs'] },
      { voce: 'Immigration (English too)', valore: '1345', fonti: ['vs'] },
    ],
    ambasciata: [
      {
        nome: 'Embassy of Italy in Seoul',
        cosa: 'Switchboard and consular section',
        indirizzo: '3F Ilshin Bldg., 98 Hannam-daero, Yongsan-gu, Seoul 04418',
        telefono: '+82 2 750 0200 · embassy.seoul@esteri.it',
        web: 'ambseoul.esteri.it',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
      { nome: 'Embassy, emergency mobile', cosa: 'Emergencies only', telefono: '+82 10 2242 0491', stato: 'ufficiale', fonti: ['vs'] },
      {
        nome: 'Honorary Consulate in Busan',
        cosa: 'Honorary consul Vincenzo Campitelli',
        indirizzo: 'D-572, 65 Geumsaem-ro 485beon-gil, Geumjeong-gu, Busan 46234',
        telefono: '+82 51 509 5536 · +82 10 9982 5331 · busan.onorario@esteri.it',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
    ],
    ospedali: [
      { nome: 'Samsung Medical Center, International Health Services', cosa: 'Seoul', indirizzo: '81 Irwon-ro, Gangnam-gu, Seoul', telefono: '+82 2 3410 0200', stato: 'ufficiale', fonti: ['vs'] },
      { nome: 'Asan Medical Center, International Healthcare Center', cosa: 'Seoul', indirizzo: '88 Olympic-ro 43-gil, Songpa-gu, Seoul', telefono: '+82 2 3010 5001', stato: 'ufficiale', fonti: ['vs'] },
      { nome: 'Severance Hospital, International Health Care Center', cosa: 'Seoul, Yonsei University', indirizzo: '50-1 Yonsei-ro, Seodaemun-gu, Seoul', telefono: '+82 2 2228 5800', stato: 'ufficiale', fonti: ['vs'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Official websites',
      voci: [
        { nome: 'K-ETA', cosa: 'Electronic travel authorisation, suspended for Italian, UK and US citizens until 31 Dec 2027', web: 'k-eta.go.kr', stato: 'ufficiale', fonti: ['vs'] },
        { nome: 'e-Arrival Card', cosa: 'Filling in the arrival card in advance', web: 'e-arrivalcard.go.kr', stato: 'ufficiale', fonti: ['vs'] },
        { nome: 'Korail', cosa: 'KTX tickets', web: 'letskorail.com', stato: 'ufficiale', fonti: [] },
        { nome: 'Templestay', cosa: 'Booking temple stays', web: 'eng.templestay.com', stato: 'ufficiale', fonti: [] },
        { nome: 'Hallasan', cosa: 'Booking the summit trails', web: 'visithalla.jeju.go.kr', stato: 'ufficiale', fonti: [] },
        { nome: 'Visit Korea', cosa: 'Korea Tourism Organization', web: 'english.visitkorea.or.kr', stato: 'ufficiale', fonti: [] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Return flights Italy-Seoul' },
      { voce: 'AREX Incheon-Seoul' },
      { voce: 'DMZ tour' },
      { voce: 'Jjimjilbang', costo: 'little more than €10', nota: 'from my diary' },
      { voce: 'Seoul-Sokcho bus' },
      { voce: 'Hanok in Hahoe' },
      { voce: 'Templestay' },
      { voce: 'KTX Gyeongju-Busan' },
      { voce: 'Busan-Jeju flight' },
      { voce: 'Rental car on Jeju' },
      { voce: 'Jeju-Seoul flight' },
      { voce: 'T-money and city transport' },
    ],
    nota: 'Almost no expenses are recorded in my diary: you fill in the lines yourself, with prices taken from the official websites.',
  },
  valigia: [
    { gruppo: 'Documents and money', voci: ['Undamaged passport, at least 3 months\' validity', 'Return ticket', 'International driving permit for Jeju', 'Printed bookings: Secret Garden, DMZ, templestay, Hallasan', 'Credit card and some cash in won', 'Health insurance policy'] },
    { gruppo: 'Clothes', voci: ['Hiking shoes for Ulsanbawi and Hallasan', 'Layers and a windproof jacket for Seongsan', 'Comfortable, modest clothes for the templestay', 'Socks: you go barefoot in houses and temples'] },
    { gruppo: 'Day pack', voci: ['Topped-up T-money', 'Naver Map downloaded', 'Power bank', 'Water and snacks for the trails'] },
    { gruppo: 'Tech and health', voci: ['Adapter only for Italian three-pin plugs', 'Personal medicines', 'Plasters'] },
  ],
  lingua: {
    nome: 'Korean, romanised',
    pronuncia: 'Revised Romanization. «eo» is an open o, almost an a (like the «o» in «hot»); «eu» is a u said with the lips spread; «ae» is an open e, as in «bed». Final consonants are barely pronounced. In the cities English is enough for the essentials; for everything else, show the hangul.',
  },
  frasario: [
    {
      gruppo: 'Greetings and courtesy',
      frasi: [
        { it: 'Hello, good morning', loc: 'annyeonghaseyo', scritto: '안녕하세요' },
        { it: 'Thank you', loc: 'gamsahamnida', scritto: '감사합니다' },
        { it: 'Excuse me, I\'m sorry', loc: 'joesonghamnida', scritto: '죄송합니다' },
        { it: 'Yes', loc: 'ne', scritto: '네' },
        { it: 'No', loc: 'aniyo', scritto: '아니요' },
        { it: 'Goodbye (to someone staying)', loc: 'annyeonghi gyeseyo', scritto: '안녕히 계세요' },
      ],
    },
    {
      gruppo: 'Getting around and shopping',
      frasi: [
        { it: 'Do you speak English?', loc: 'yeongeo haseyo?', scritto: '영어 하세요?' },
        { it: 'I don\'t understand', loc: 'moreugesseoyo', scritto: '모르겠어요' },
        { it: 'Where is the toilet?', loc: 'hwajangsil eodiyeyo?', scritto: '화장실 어디예요?' },
        { it: 'How much is it?', loc: 'eolmayeyo?', scritto: '얼마예요?' },
        { it: 'Too expensive', loc: 'neomu bissayo', scritto: '너무 비싸요' },
        { it: 'Station', loc: 'yeok', scritto: '역' },
        { it: 'Bus terminal', loc: 'beoseu teomineol', scritto: '버스 터미널' },
        { it: 'Airport', loc: 'gonghang', scritto: '공항' },
      ],
    },
    {
      gruppo: 'Eating out',
      frasi: [
        { it: 'Water', loc: 'mul', scritto: '물' },
        { it: 'Not too spicy, please', loc: 'an maepge hae juseyo', scritto: '안 맵게 해 주세요' },
        { it: 'The bill, please', loc: 'gyesanhae juseyo', scritto: '계산해 주세요' },
        { it: 'Delicious', loc: 'masisseoyo', scritto: '맛있어요' },
      ],
    },
    {
      gruppo: 'Emergencies',
      frasi: [
        { it: 'Help!', loc: 'dowajuseyo!', scritto: '도와주세요!' },
        { it: 'Police', loc: 'gyeongchal', scritto: '경찰' },
        { it: 'Hospital', loc: 'byeongwon', scritto: '병원' },
        { it: 'I need a doctor', loc: 'uisaga piryohaeyo', scritto: '의사가 필요해요' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'il', scritto: '일' },
    { it: '2', loc: 'i', scritto: '이' },
    { it: '3', loc: 'sam', scritto: '삼' },
    { it: '4', loc: 'sa', scritto: '사' },
    { it: '5', loc: 'o', scritto: '오' },
    { it: '6', loc: 'yuk', scritto: '육' },
    { it: '7', loc: 'chil', scritto: '칠' },
    { it: '8', loc: 'pal', scritto: '팔' },
    { it: '9', loc: 'gu', scritto: '구' },
    { it: '10', loc: 'sip', scritto: '십' },
    { it: '100', loc: 'baek', scritto: '백' },
    { it: '1000', loc: 'cheon', scritto: '천' },
    { it: '10,000', loc: 'man', scritto: '만', nota: 'prices are counted in tens of thousands' },
  ],
  pagineSito: [
    { titolo: 'The full trip', path: '/viaggi/corea-del-sud-itinerario' },
    { titolo: 'South Korea, country guide', path: '/destinazioni/corea-del-sud' },
    { titolo: 'Seoul', path: '/destinazioni/corea-del-sud/seoul' },
    { titolo: 'The DMZ and the Third Tunnel', path: '/esperienze/corea-del-sud/tour-dmz-terzo-tunnel' },
    { titolo: 'Templestay', path: '/esperienze/corea-del-sud/templestay' },
    { titolo: 'Busan', path: '/destinazioni/corea-del-sud/busan' },
    { titolo: 'The haenyeo of Jeju', path: '/esperienze/corea-del-sud/haenyeo-jeju' },
    { titolo: 'Hallasan', path: '/esperienze/corea-del-sud/hallasan' },
  ],
  consultate: 'Consulted on 2 November 2026. Prices and opening hours change: always check the official source before paying.',
  nonVerificato: [
    'Tickets and opening hours of the palaces, Seoraksan, Hahoe, Bulguksa and Seokguram, Seongsan Ilchulbong, the haenyeo museum',
    'Prices of DMZ tours',
    'Timetables and prices of KTX, express buses and domestic flights',
    'Names and contacts of hotels, hanok, restaurants and the car rental on Jeju',
    'Hospitals outside Seoul (Busan, Gyeongju, Jeju)',
  ],
  fonti: [
    { id: 'vs', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), South Korea country page (updated 23 Nov 2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/KOR.json' },
    { id: 'prese', titolo: 'WorldStandards, plugs and sockets in South Korea', url: 'https://www.worldstandards.eu/electricity/plug-voltage-by-country/south-korea/' },
    { id: 'jsa', titolo: 'Kyunghyang Shinmun, visits to Panmunjom and the JSA (22 Oct 2026)', url: 'https://www.khan.co.kr/en/article/202610220808007' },
    { id: 'osm', titolo: 'OpenStreetMap (coordinates)', url: 'https://www.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM on OpenStreetMap data (distances and times, free-flowing traffic)', url: 'https://router.project-osrm.org' },
  ],
}
