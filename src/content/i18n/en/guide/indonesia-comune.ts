import type { Guida } from '@/content/guide/types'

/**
 * English translation of the country sections of src/content/guide/indonesia-itinerario.ts
 * (PDF guide «Indonesia in 35 days»), shared by the English guides that import them:
 * giava-bali-gili.ts and sumatra-mentawai.ts.
 *
 * Only the parts those guides use are translated here: before you go (all rows, since the
 * guides filter them), emergencies, contacts, language, phrasebook, numbers, budget and sources.
 * Section titles, row labels (`voce`), contact groups and names must stay exactly as they are:
 * the guides look them up with .find() and .filter().
 *
 * Check of 2 December 2026:
 * - Entry, emergencies, embassy, safety, volcanoes and health: Viaggiare Sicuri, Indonesia country page (updated 16 Oct 2026).
 * - Bali tax: lovebali.baliprov.go.id. Exchange rate: ECB, 2 Dec 2026.
 * - Parks: official Ijen website (AyoKeTamanNasional), ANTARA news and local press for Bromo, Rinjani,
 *   Komodo and Kelimutu (closures for fires and earthquake in 2026). Monkey Forest: official website.
 * - Hospitals: UK government list (updated 9 Jul 2026) and BIMC website.
 * Prices marked «from the trip» are the ones Rick noted down and could not find on an official source.
 */

export const indonesiaComune: Pick<Guida, 'primaDiPartire' | 'emergenze' | 'contatti' | 'lingua' | 'frasario' | 'numeri' | 'budget' | 'fonti'> = {
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: [
        { voce: 'Passport', valore: 'At least 6 months\' validity on entry and two blank pages. It must be undamaged: Italian tourists have been turned away for tears, peeling or stains on the photo page.', fonti: ['vs-id'] },
        { voce: 'Visa', valore: 'e-VOA, the visa on arrival for tourism: 500,000 IDR, 30 days, renewable once for 30 days at least a week before it expires. Apply on evisa.imigrasi.go.id at least a week ahead, or on arrival at the authorised airports and ports. You need a return or onward ticket.', fonti: ['vs-id', 'evisa'] },
        { voce: 'Exit', valore: 'If you enter through a visa-on-arrival airport or port, you must leave through one on the same list: check Makassar before buying the return flight.', fonti: ['vs-id'] },
        { voce: 'All Indonesia', valore: 'Electronic arrival and customs declaration on allindonesia.imigrasi.go.id or in the app, free, no earlier than three days before arrival.', fonti: ['vs-id', 'allindonesia'] },
        { voce: 'Bali tax', valore: '150,000 IDR per person for every foreign tourist, even arriving from other islands. Pay it on lovebali.baliprov.go.id and the voucher arrives by email.', fonti: ['vs-id', 'lovebali'] },
        { voce: 'ID on you', valore: 'Always carry your passport or at least a copy: Italians have been held until they could be identified.', fonti: ['vs-id'] },
        { voce: 'Currency', valore: 'You can bring in and take out up to 1 billion IDR or the equivalent in foreign currency.', fonti: ['vs-id'] },
      ],
    },
    {
      titolo: 'Climate, time zone, phone, money',
      righe: [
        { voce: 'When to go', valore: 'Dry season from April to October, the one of the trip; rains from October to April, with possible cyclones from November to April and landslides and floods on Java and Sumatra. Average temperature around 30 degrees, but at altitude (Bromo, Ijen, Rinjani, Kelimutu) the nights are cold.', fonti: ['vs-id'] },
        { voce: 'Time zone', valore: 'Compared with Italian standard time (late October to late March): Sumatra and Java +6 hours, Bali, Lombok, Flores and Sulawesi (WITA) +7, eastern Indonesia +8. When Italy is on summer time, one hour less. Indonesia does not change its clocks. The switch from WIB to WITA happens on the ferry to Bali.', fonti: ['vs-id'] },
        { voce: 'Nyepi', valore: 'The Balinese New Year, in March on a date that changes: Bali stops for 24 hours, the airport closes and you cannot leave your accommodation.' },
        { voce: 'Power', valore: '230 V, 50 Hz, type C and F sockets. Thin two-pin plugs and Schuko plugs fit; for Italian plugs with three pins in a row you need an adapter.', fonti: ['prese-id'] },
        { voce: 'Dialling code', valore: '+62. Jakarta 021, Bali 0361.', fonti: ['vs-id'] },
        { voce: 'Currency', valore: 'Indonesian rupiah (IDR). On 2 December 2026, €1 was worth about 20,000 IDR. Be careful not to mix up the 10,000 and 100,000 notes, and count your money again in front of the money changer.', fonti: ['bce', 'vs-id'] },
        { voce: 'Cards and cash', valore: 'Cards are accepted on Bali, in the cities of Java and in resorts, but do not lose sight of them while paying. Elsewhere you need cash: ATMs are rare on Sumatra outside Medan, on Lombok, the Gili, Komodo, Flores and inland Sulawesi.', fonti: ['vs-id'] },
        { voce: 'SIM', valore: 'You register it with your passport. Telkomsel has the best coverage on remote islands; XL Axiata and Indosat are fine in populated areas. Weak signal in parts of Flores and on the Gili (from the trip).' },
      ],
    },
    {
      titolo: 'Getting around',
      righe: [
        { voce: 'Domestic flights', valore: 'They are the backbone of the trip: Garuda, Lion Air, Citilink, Wings Air. Eruptions can close airports at short notice: leave a margin before your intercontinental flight.', fonti: ['vs-id'] },
        { voce: 'Scooter or driver', valore: 'A scooter costs a few euros a day but needs an international driving permit valid for motorbikes, a helmet at all times and real experience. A private driver costs roughly 300,000-900,000 IDR per leg (from the trip). In case of an accident, wait for the police on the spot.', fonti: ['vs-id'] },
        { voce: 'Taxis and apps', valore: 'Only registered companies such as Blue Bird, or Grab and Gojek, checking that the driver is the one shown in the app. On Bali and Java the apps are very handy.', fonti: ['vs-id'] },
        { voce: 'Boats', valore: 'Safety standards are often inadequate: check life jackets and lifeboats, bring life jackets for children, avoid crossings after sunset.', fonti: ['vs-id'] },
        { voce: 'From Bali airport', valore: 'No trains: fixed-fare taxis by zone from the official desk (Ubud about 300,000-450,000 IDR, 1-2 hours) or Grab and Gojek. Never the drivers who approach you in arrivals (from the trip).' },
      ],
    },
    {
      titolo: 'Health',
      righe: [
        { voce: 'Vaccines', valore: 'Only yellow fever is compulsory, over 9 months of age, for those arriving from at-risk countries. Recommended, after talking to your doctor: typhoid, paratyphoid, hepatitis A and B, tetanus.', fonti: ['vs-id'] },
        { voce: 'Malaria', valore: 'Endemic areas on Lombok, Sulawesi, Sumatra and in the eastern provinces (Flores, Komodo): discuss prophylaxis with your doctor.', fonti: ['vs-id'] },
        { voce: 'Dengue', valore: 'Endemic, it rises with the rains (October-April): repellent and covering clothes.', fonti: ['vs-id'] },
        { voce: 'Rabies', valore: 'Present on Bali in dogs, cats and monkeys, with deaths: no contact. The vaccine is hard to find in local hospitals.', fonti: ['vs-id'] },
        { voce: 'Water', valore: 'Bottled only, no ice. Expect a few days of «Bali belly».', fonti: ['vs-id'] },
        { voce: 'Volcanoes', valore: 'Over 120 active volcanoes: before Sinabung, Bromo, Ijen, Agung, Rinjani and Kelimutu check the alert levels on magma.esdm.go.id. With asthma or breathing problems the fumes make symptoms worse.', fonti: ['vs-id', 'magma'] },
        { voce: 'Diving', valore: 'Hyperbaric chambers only on Java and Bali. Your policy must cover diving.', fonti: ['vs-id'] },
        { voce: 'Insurance', valore: 'Essential, with high medical expenses and repatriation: without payment or an insurance guarantee you will not be treated, and an evacuation can cost tens of thousands of euros. Serious cases are often taken to Singapore.', fonti: ['vs-id'] },
      ],
    },
    {
      titolo: 'Safety along the route',
      righe: [
        { voce: 'General', valore: 'The situation is stable, but sudden protests can turn violent: stay away from demonstrations and rallies. Terrorist threat across the whole country, higher around Christmas, New Year, Nyepi and Ramadan.', fonti: ['vs-id'] },
        { voce: 'Bali and Lombok', valore: 'Thefts, bag snatching from scooters targeting foreign women in the evening, robberies, armed ones too: do not resist. Cases of drinks being spiked on Bali, Lombok and the Gili.', fonti: ['vs-id'] },
        { voce: 'Methanol', valore: 'Deaths and blindness from counterfeit spirits and arak, cocktails included, on Bali, Lombok, the Gili and Sumatra: buy only in licensed venues and sealed bottles.', fonti: ['vs-id'] },
        { voce: 'Flores and Labuan Bajo', valore: 'Harassment and assaults on female tourists have been reported: be careful at night and in poorly lit areas.', fonti: ['vs-id'] },
        { voce: 'Sulawesi', valore: 'South Sulawesi is listed as an area at risk from terrorist groups: check the country page before you go.', fonti: ['vs-id'] },
        { voce: 'Drugs and vapes', valore: 'Extremely harsh penalties, up to the death penalty, cannabis and mushrooms included. Better not to bring e-cigarette liquids: they may contain banned substances.', fonti: ['vs-id'] },
        { voce: 'Sumatra', valore: 'In the dry season smoke from the fires (haze) can reduce visibility and disrupt flights.', fonti: ['vs-id'] },
        { voce: 'Register', valore: 'For Italian travellers: on dovesiamonelmondo.it or with the Viaggiare Sicuri app, and by emailing consolare.jakarta@esteri.it with your dates and contact details.', fonti: ['vs-id'] },
      ],
    },
    {
      titolo: 'Etiquette',
      righe: [
        { voce: 'Temples', valore: 'Shoulders and legs covered; sarongs lent or rented at the entrances of Balinese temples.' },
        { voce: 'Hands', valore: 'You give, receive and eat with your right hand: the left is considered unclean.' },
        { voce: 'In public', valore: 'Public displays of affection can be punished; show respect during Ramadan, Idul Adha and Nyepi. In Aceh Islamic law applies to non-Muslims too.', fonti: ['vs-id'] },
        { voce: 'Villages', valore: 'In Bena and Tana Toraja you sign the register, leave an offering and ask before photographing people. At Toraja ceremonies bring a small gift and stand where the guide tells you.' },
        { voce: 'Wildlife and coral', valore: 'Buying or exporting protected animals, animal parts and coral is forbidden.', fonti: ['vs-id'] },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Medical emergencies', valore: '119', fonti: ['vs-id'] },
      { voce: 'Police', valore: '110', fonti: ['vs-id'] },
      { voce: 'Fire brigade', valore: '113', fonti: ['vs-id'] },
      { voce: 'Civil protection', valore: '115', fonti: ['vs-id'] },
    ],
    ambasciata: [
      {
        nome: 'Embassy of Italy in Jakarta',
        cosa: 'Italian embassy and consular office, also covering Timor-Leste',
        indirizzo: 'Jalan Diponegoro no. 45, Menteng, Jakarta 10310',
        telefono: '+62 21 319 374 45 · ambasciata.jakarta@esteri.it · consolare.jakarta@esteri.it',
        web: 'ambjakarta.esteri.it',
        stato: 'ufficiale',
        fonti: ['vs-id'],
      },
      {
        nome: 'Embassy, emergency mobile',
        cosa: 'Serious emergencies only (accidents, arrests, disasters) out of office hours: Mon-Thu 18.30-22, Fri 15.30-22, Saturdays and public holidays 8.30-22',
        telefono: '+62 815 1811 344 (from Indonesia 0815 1811 344)',
        stato: 'ufficiale',
        fonti: ['vs-id'],
      },
      {
        nome: 'Honorary Consulate of Italy in Bali',
        cosa: 'Gianyar, consul Alessandro Tanganelli',
        indirizzo: 'Jl. Padatkarya GSM Kauh No. 12, Pering, Blahbatuh, Gianyar, Bali 80581',
        telefono: '+62 851 2694 6068',
        stato: 'ufficiale',
        fonti: ['vs-id'],
      },
    ],
    ospedali: [
      { nome: 'Medistra Hospital', cosa: 'Jakarta, private', indirizzo: 'Jl. Jend. Gatot Subroto Kav. 59, Jakarta 12950', telefono: '+62 21 521 0200', stato: 'ufficiale', fonti: ['ukgov-med'] },
      { nome: 'RSUP Dr Sardjito', cosa: 'Yogyakarta, public hospital', indirizzo: 'Jalan Kesehatan No. 1, Sekip, Sinduadi, Yogyakarta', telefono: '+62 274 631 190 · +62 274 587 333', stato: 'ufficiale', fonti: ['ukgov-med'] },
      { nome: 'BIMC Hospital Kuta', cosa: 'Bali, private, 24-hour A&E (emergency department)', indirizzo: 'Jl. Bypass Ngurah Rai No. 100X, Kuta 80361', telefono: '+62 361 761 263', web: 'bimcbali.com', stato: 'ufficiale', fonti: ['ukgov-med', 'bimc'] },
      { nome: 'BIMC Hospital Ubud', cosa: 'Bali, the closest to the Ubud base', indirizzo: 'Jl. Raya Sanggingan No. 21, Kedewatan, Ubud 80561', telefono: '+62 361 2091 030', web: 'bimcbali.com', stato: 'ufficiale', fonti: ['bimc'] },
      { nome: 'West Nusa Tenggara Provincial Hospital', cosa: 'Mataram, Lombok, public', indirizzo: 'Jl. Prabu Rangkasari, Dasan Cermen, Mataram 84371', telefono: '+62 370 750 2424', stato: 'ufficiale', fonti: ['ukgov-med'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Official websites',
      voci: [
        { nome: 'e-Visa Imigrasi', cosa: 'Online visa on arrival and extension', web: 'evisa.imigrasi.go.id', stato: 'ufficiale', fonti: ['evisa', 'vs-id'] },
        { nome: 'All Indonesia', cosa: 'Arrival and customs declaration, website and app', web: 'allindonesia.imigrasi.go.id', stato: 'ufficiale', fonti: ['allindonesia'] },
        { nome: 'Love Bali', cosa: 'Bali tourist tax', web: 'lovebali.baliprov.go.id', stato: 'ufficiale', fonti: ['lovebali'] },
        { nome: 'InJourney Destination', cosa: 'Borobudur and Prambanan tickets; call centre WhatsApp only +62 811 2688 000, info@injourneydestination.id', web: 'ticket.injourneydestination.id', stato: 'ufficiale', fonti: ['injourney'] },
        { nome: 'Bromo Tengger Semeru', cosa: 'Compulsory online booking, park closures and news', web: 'bromotenggersemeru.org', stato: 'ufficiale', fonti: ['tnbts'] },
        { nome: 'AyoKeTamanNasional', cosa: 'Kawah Ijen tickets and closures', web: 'ayoketamannasional.kehutanan.go.id', stato: 'ufficiale', fonti: ['ijen'] },
        { nome: 'eRinjani', cosa: 'Official Rinjani booking app (suspended since 1 September 2026 because of fire risk)', stato: 'ufficiale', fonti: ['rinjani-2026'] },
        { nome: 'Komodo National Park', cosa: 'Official park website', web: 'komodonationalpark.org', stato: 'ufficiale', fonti: ['komodo'] },
        { nome: 'MAGMA Indonesia', cosa: 'Volcano alert levels', web: 'magma.esdm.go.id', stato: 'ufficiale', fonti: ['magma'] },
        { nome: 'Kraton Yogyakarta', cosa: 'Visits to the palace and Taman Sari', web: 'tourism.kratonjogja.id', stato: 'ufficiale', fonti: ['kraton'] },
        { nome: 'Sacred Monkey Forest Sanctuary', cosa: 'Ubud, opening hours and tickets', telefono: '+62 361 972774 · +62 857 3700 0080', web: 'monkeyforestubud.com', stato: 'ufficiale', fonti: ['monkeyforest'] },
      ],
    },
    {
      gruppo: 'Transport',
      voci: [
        { nome: 'KAI and the Access by KAI app', cosa: 'Indonesian railways: Java trains and the Jakarta airport train', web: 'kai.id', stato: 'ufficiale', fonti: ['kai'] },
        { nome: 'Ferizy (ASDP)', cosa: 'Public ferry tickets, Ketapang-Gilimanuk included', web: 'ferizy.com', stato: 'ufficiale', fonti: ['ferizy'] },
        { nome: 'Blue Bird', cosa: 'Taxis recommended by the Farnesina (Italian Foreign Ministry), also with an app', stato: 'non-provato', fonti: ['vs-id'] },
        { nome: 'Grab and Gojek', cosa: 'Apps for cars and motorbikes with a driver, on Bali, Java and in Makassar', stato: 'usato', fonti: [] },
      ],
    },
    {
      gruppo: 'Operators mentioned in the trip',
      nota: 'For Sulawesi Rick recommends Wale Adventure: «they are kind and good at what they do». For transparency: he built their website.',
      voci: [
        { nome: 'Wale Adventure', cosa: 'Private tours all over Sulawesi: Toraja, Tomohon, Tangkoko, Bunaken; visit to their vanilla farm in Tomohon', indirizzo: 'Jl. Pinaras No. 1, Tumatangtang, Tomohon Selatan, North Sulawesi', telefono: '+62 851 1123 6875 (WhatsApp too) · info@waleadventure.com', web: 'wale-adventure.com', stato: 'usato', fonti: ['wale'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flights Italy-Medan and back from Makassar' },
      { voce: 'Domestic flights', nota: 'Medan-Jakarta-Yogyakarta, Bali-Lombok, Lombok-Labuan Bajo, Ende or Maumere-Makassar, possibly Makassar-Toraja' },
      { voce: 'Visa, extension and Bali tax', costo: '500,000 IDR + extension + 150,000 IDR', nota: 'Viaggiare Sicuri and Love Bali' },
      { voce: 'Private drivers on Sumatra and Bali', costo: '300,000-900,000 IDR per leg', nota: 'rough figure, from the trip' },
      { voce: 'Orangutan trekking', costo: '€25-40 for half a day', nota: 'rough figure, from the trip' },
      { voce: 'Bromo: entry and jeep', costo: '255,000 IDR per person + 700,000-900,000 IDR per jeep', nota: 'entry from the park, jeep from the trip' },
      { voce: 'Kawah Ijen', costo: '150,000 IDR' },
      { voce: 'Monkey Forest', costo: '130,000 IDR' },
      { voce: 'Rinjani with guide, porters and camp', costo: '€150-250 per person', nota: 'rough figure, from the trip; park permit 250,000 IDR per day' },
      { voce: 'Komodo boat tour', nota: 'varies with the length; park entry 250,000 IDR per day' },
      { voce: 'Accommodation', nota: 'cheap on Sumatra and Flores, mid-range on Bali, Lombok and Sulawesi' },
      { voce: 'Meals', nota: 'a few euros a dish in warungs, more in tourist restaurants' },
    ],
    nota: '«Rough» prices are the ones noted during the trip: check them before paying. Parks change their fees often and Komodo could go up to 350,000 IDR.',
    cambio: '€1 ≈ 20,000 IDR (ECB reference rate of 2 December 2026).',
    cambioFonti: ['bce'],
  },
  lingua: {
    nome: 'Indonesian (Bahasa Indonesia)',
    pronuncia: 'The phrases are written in standard Indonesian spelling, which is read almost as it is written. «c» sounds like the «ch» in «church», «j» like the «j» in «jam», «u» like the «oo» in «food», and «e» is often almost silent. In tourist areas English is nearly always enough.',
  },
  frasario: [
    {
      gruppo: 'Greetings and courtesy',
      frasi: [
        { it: 'Good morning', loc: 'selamat pagi' },
        { it: 'Good evening', loc: 'selamat malam' },
        { it: 'Thank you', loc: 'terima kasih' },
        { it: 'You\'re welcome', loc: 'sama-sama' },
        { it: 'Excuse me', loc: 'permisi', nota: 'to get past or to ask something' },
        { it: 'I\'m sorry', loc: 'maaf' },
        { it: 'Yes · No', loc: 'ya · tidak' },
      ],
    },
    {
      gruppo: 'Getting around and shopping',
      frasi: [
        { it: 'How much is it?', loc: 'berapa harganya?' },
        { it: 'Too expensive', loc: 'terlalu mahal' },
        { it: 'Where is the toilet?', loc: 'kamar kecil di mana?' },
        { it: 'I don\'t understand', loc: 'saya tidak mengerti' },
        { it: 'Left · right · straight on', loc: 'kiri · kanan · lurus' },
        { it: 'Slowly, please', loc: 'pelan-pelan' },
      ],
    },
    {
      gruppo: 'At the table',
      frasi: [
        { it: 'Water', loc: 'air putih' },
        { it: 'Not spicy', loc: 'tidak pedas' },
        { it: 'No ice', loc: 'tanpa es' },
        { it: 'The bill, please', loc: 'minta bon' },
        { it: 'Delicious', loc: 'enak sekali' },
      ],
    },
    {
      gruppo: 'Emergencies',
      frasi: [
        { it: 'Help!', loc: 'tolong!' },
        { it: 'Police', loc: 'polisi' },
        { it: 'Hospital', loc: 'rumah sakit' },
        { it: 'I need a doctor', loc: 'saya perlu dokter' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'satu' },
    { it: '2', loc: 'dua' },
    { it: '3', loc: 'tiga' },
    { it: '4', loc: 'empat' },
    { it: '5', loc: 'lima' },
    { it: '10', loc: 'sepuluh' },
    { it: '100', loc: 'seratus' },
    { it: '1,000', loc: 'seribu' },
    { it: '10,000', loc: 'sepuluh ribu' },
    { it: '100,000', loc: 'seratus ribu' },
  ],
  fonti: [
    { id: 'vs-id', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Indonesia country page (updated 16 Oct 2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/IDN.json' },
    { id: 'evisa', titolo: 'Directorate General of Immigration, e-Visa', url: 'https://evisa.imigrasi.go.id' },
    { id: 'allindonesia', titolo: 'All Indonesia, arrival declaration', url: 'https://allindonesia.imigrasi.go.id' },
    { id: 'lovebali', titolo: 'Province of Bali, levy for foreign tourists', url: 'https://lovebali.baliprov.go.id' },
    { id: 'bce', titolo: 'European Central Bank, reference exchange rates (2 Dec 2026)', url: 'https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml' },
    { id: 'magma', titolo: 'MAGMA Indonesia, volcano reports', url: 'https://magma.esdm.go.id/v1/gunung-api/laporan' },
    { id: 'injourney', titolo: 'InJourney Destination, Borobudur and Prambanan tickets', url: 'https://ticket.injourneydestination.id/en/' },
    { id: 'kraton', titolo: 'Keraton Ngayogyakarta, tourism', url: 'https://tourism.kratonjogja.id/' },
    { id: 'tnbts', titolo: 'Bromo Tengger Semeru National Park, news and registration', url: 'https://bromotenggersemeru.org' },
    { id: 'bromo-tariffa', titolo: 'JawaPos, Bromo at Lebaran 2026: foreigners\' fee 255,000 IDR', url: 'https://jawapos.com/travelling/2603230001/libur-lebaran-2026-kuota-wisata-gunung-bromo-ditambah-1000-orang-per-hari' },
    { id: 'bromo-incendio', titolo: 'Koran Jakarta (ANTARA), Bromo reopens after the fire (18 Sep 2026)', url: 'https://koran-jakarta.com/2026-09-18/bromo-kembali-dibuka-wisatawan-bisa-liburan-lagi-pascakebakaran' },
    { id: 'ijen', titolo: 'AyoKeTamanNasional, Kawah Ijen Nature Tourism Park', url: 'https://ayoketamannasional.kehutanan.go.id/en/taman-wisata-alam/kawah-ijen' },
    { id: 'ijen-tariffa', titolo: 'TIMES Indonesia, Kawah Ijen tickets', url: 'https://timesindonesia.co.id/wisata/515713/ingin-melihat-blue-fire-di-kawah-ijenini-harga-tiket-terbarunya' },
    { id: 'monkeyforest', titolo: 'Sacred Monkey Forest Sanctuary, visit', url: 'https://www.monkeyforestubud.com/visit/' },
    { id: 'templi-bali', titolo: 'Hey Bali, new 2026 prices for Tanah Lot and Ulun Danu Beratan', url: 'https://heybali.info/news/balis-iconic-temples-will-cost-more-to-enter-in-2026-as-tanah-lot-and-ulun-danu-beratan-raise-ticket-prices/' },
    { id: 'rinjani-tariffa', titolo: 'ANTARA, new Rinjani fees from 3 November 2025', url: 'https://jatim.antaranews.com/berita/996617/indonesia-announces-new-climbing-fees-for-mount-rinjani' },
    { id: 'rinjani-2026', titolo: 'ANTARA, Rinjani reopens on a limited basis (1 Sep 2026)', url: 'https://jatim.antaranews.com/berita/1094923/rinjani-reopens-climbing-activities-on-limited-basis' },
    { id: 'rinjani-chiusura', titolo: 'CNN Indonesia, all Rinjani trails closed until April 2026', url: 'https://www.cnnindonesia.com/gaya-hidup/20251221190557-269-1309289/semua-jalur-pendakian-rinjani-ditutup-hingga-april-2026' },
    { id: 'komodo', titolo: 'Komodo National Park, official website', url: 'https://www.komodonationalpark.org' },
    { id: 'komodo-tariffa', titolo: 'detikBali, the Komodo Park ticket will go up again (12 Nov 2026)', url: 'https://www.detik.com/bali/wisata/d-8749979/harga-tiket-masuk-tn-komodo-bakal-naik-lagi' },
    { id: 'komodo-quota', titolo: 'ANTARA, quota of 1,000 visitors a day at Komodo (14 Apr 2026)', url: 'https://www.antaranews.com/berita/5525623/btnk-tetapkan-kuota-1000-wisatawan-per-hari-di-tn-komodo' },
    { id: 'kelimutu-2026', titolo: 'afu.id, Kelimutu reopens after the Flores earthquake (25 Aug 2026)', url: 'https://afu.id/nusantara/wisata-danau-kelimutu-kembali-dibuka-setelah-gempa-flores' },
    { id: 'kai', titolo: 'PT Kereta Api Indonesia', url: 'https://www.kai.id' },
    { id: 'ferizy', titolo: 'Ferizy, ASDP ferry ticketing', url: 'https://ferizy.com' },
    { id: 'wale', titolo: 'Wale Adventure, tours on Sulawesi', url: 'https://wale-adventure.com' },
    { id: 'ukgov-med', titolo: 'GOV.UK, list of medical facilities in Indonesia (updated 9 Jul 2026)', url: 'https://www.gov.uk/government/publications/indonesia-list-of-medical-facilities-and-funeral-directors/list-of-medical-facilities-in-indonesia' },
    { id: 'bimc', titolo: 'BIMC Hospital, contacts', url: 'https://bimcbali.com/contact-us/' },
    { id: 'prese-id', titolo: 'WorldStandards, power sockets in Indonesia', url: 'https://www.worldstandards.eu/electricity/plug-voltage-by-country/indonesia/' },
    { id: 'osm', titolo: 'OpenStreetMap (coordinates)', url: 'https://www.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM on OpenStreetMap data (distances and times, free-flowing traffic)', url: 'https://router.project-osrm.org' },
  ],
}
