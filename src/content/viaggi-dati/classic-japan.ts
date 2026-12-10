import type { TripMeta } from '@/lib/types'

// Overlay di metadati strutturati per "Classic Japan in 17 giorni" (src/content/viaggi/91-classic-japan.md).
// `titoloGiorno` deve combaciare esattamente con le intestazioni "### Giorno N — ..." del markdown.
// Itinerario-guida senza ricordi personali: nessun pernottamento è "provato", tutti "da-confermare".
// Niente foto per ora.

export const classicJapanMeta: TripMeta = {
  tripSlug: 'classic-japan',
  paeseSlug: 'giappone',
  mesiConsigliati: [4, 5, 6, 9, 10, 11],
  ritmo:
    'Medio-denso: la tratta classica Tokyo-Kyoto-Osaka con in mezzo otto giorni di entroterra (Nakasendō, la Tateyama Kurobe Alpine Route, Takayama e Kamikochi, Shirakawa-go, Kanazawa) e una notte al tempio a Kōya-san. Spesso si cambia letto, con i bagagli spediti avanti.',
  trasporti:
    'Treni JR per le tratte lunghe dal giorno 4 all\'11 (Shinkansen, Hokuriku Shinkansen, limited express Shinano, Hida e Thunderbird): un JR Pass da 7 giorni o i biglietti singoli, da confrontare. Più bus locali per Magome, Kamikochi e Shirakawa-go, i sei mezzi della Tateyama Kurobe Alpine Route e la Toyama Chihō Railway, la linea Odakyu per Hakone, la linea Nankai e la funicolare per Kōya-san.',
  stile: ['cultura', 'montagna', 'villaggi storici', 'onsen'],
  adattoA: [
    'chi ha 17 giorni e vuole il Giappone classico più l\'entroterra',
    'chi torna in Giappone dopo un primo viaggio tra Tokyo e Kyoto',
    'chi preferisce paesi di montagna, ryokan e templi alle grandi città',
    'chi viaggia a fine primavera o in autunno, quando la Alpine Route e Kamikochi sono aperti',
  ],
  puntiForti: [
    'Il Nakasendō a piedi tra Magome e Tsumago, con il servizio bagagli tra i due paesi',
    'Kamikochi, le Alpi giapponesi da vicino su sentieri facili',
    'Takayama con i mercati del mattino e le case gasshō di Shirakawa-go',
    'Una notte in shukubō a Kōya-san, con la preghiera dell\'alba e il cimitero di Okunoin',
    'La Tateyama Kurobe Alpine Route, dalla diga di Kurobe a Murodō a 2.450 metri',
    'Una giornata intera a Osaka, con Dotonbori la sera',
  ],
  criticita: [
    'Tokyo, Kyoto e Osaka hanno solo i giorni minimi: per i dettagli c\'è il viaggio dei sakura',
    'Molti tratti non sono coperti dal JR Pass (bus di montagna, Alpine Route, Odakyu, Nankai): va fatto il conto prima di comprarlo',
    'La Alpine Route apre dal 15 aprile al 30 novembre e Kamikochi da metà aprile a metà novembre; in inverno serve la variante',
    'Bus Nohi per Shirakawa-go e alloggi gasshō vanno prenotati presto; nei periodi di punta anche il biglietto della Alpine Route',
    'Quasi ogni giorno si cambia alloggio: senza takkyubin i bagagli diventano un peso',
  ],
  budgetTotale: undefined,
  viaggioInBreve: {
    percheHoScelto: undefined,
    conChiSonoPartito: undefined,
    cosaCercavo: undefined,
    treEsperienzePiuBelle: undefined,
    cosaCambierei: undefined,
    aChiLoConsiglio: 'A chi ha già visto Tokyo e Kyoto, o vuole un solo viaggio completo con il Giappone di montagna',
  },
  tappeMappa: [
    { nome: 'Tokyo', destinazioneSlug: 'tokyo' },
    { nome: 'Hakone' },
    { nome: 'Magome e Tsumago', destinazioneSlug: 'magome-tsumago' },
    { nome: 'Matsumoto', destinazioneSlug: 'matsumoto-kamikochi' },
    // Alpine Route: coordinate da Wikipedia (stazioni di Ōgizawa, Murodō e Toyama; diga di Kurobe), verificate il 10/12/2026.
    // I nomi devono comparire nel titolo del giorno 6 («Ōgizawa, la diga di Kurobe, Murodō e Toyama») per l'evidenziazione.
    { nome: 'Ōgizawa', lat: 36.55813, lng: 137.72204 },
    { nome: 'Diga di Kurobe', lat: 36.56639, lng: 137.66139 },
    { nome: 'Murodō', lat: 36.5773, lng: 137.5955 },
    { nome: 'Toyama', lat: 36.70122, lng: 137.21321 },
    { nome: 'Takayama', destinazioneSlug: 'takayama' },
    // Kamikochi, gita in giornata da Takayama (giorno 8): coordinate Wikipedia (Kamikōchi).
    { nome: 'Kamikochi', lat: 36.24697, lng: 137.63333 },
    { nome: 'Shirakawa-go', destinazioneSlug: 'shirakawa-go' },
    { nome: 'Kanazawa', destinazioneSlug: 'kanazawa' },
    { nome: 'Kyoto', destinazioneSlug: 'kyoto' },
    { nome: 'Nara', destinazioneSlug: 'nara' },
    { nome: 'Kōya-san', destinazioneSlug: 'koya-san' },
    { nome: 'Osaka', destinazioneSlug: 'osaka' },
  ],
  giorni: [
    { titoloGiorno: 'Giorno 1 — Arrivo a Tokyo', tratta: 'Arrivo a Narita o Haneda, Tokyo', pernottamento: 'Tokyo (Shinjuku o Tokyo Station)', statoPernottamento: 'da-confermare', intensita: 'leggero', destinazioneSlug: 'tokyo', immagine: '/images/giappone/tokyo-tower-dall-alto-riccardo.jpg', imageAlt: "Tokyo dall'alto al tramonto, con la Tokyo Tower rossa e bianca tra i grattacieli" },
    { titoloGiorno: 'Giorno 2 — Tokyo, una giornata sola', tratta: 'Tokyo, metro', pernottamento: 'Tokyo', statoPernottamento: 'da-confermare', intensita: 'intenso', destinazioneSlug: 'tokyo', immagine: '/images/viaggi/classic-japan/giorno-02-shinjuku-riccardo.webp', imageAlt: "L'insegna al neon di una sala pachinko a Shinjuku, di sera" },
    { titoloGiorno: 'Giorno 3 — Hakone, il primo ryokan', tratta: 'Tokyo → Hakone (Odakyu o Shinkansen fino a Odawara)', pernottamento: 'Ryokan con onsen a Hakone', statoPernottamento: 'da-confermare', intensita: 'medio', immagine: '/images/viaggi/classic-japan/giorno-03-lago-ashi.webp', imageAlt: "Il torii della Pace sul lago Ashi, a Hakone, tra i boschi" },
    { titoloGiorno: 'Giorno 4 — Verso il Nakasendō: Magome', tratta: 'Odawara → Nagoya (Shinkansen) → Nakatsugawa (Shinano) → Magome (bus)', pernottamento: 'Minshuku a Magome o Tsumago', statoPernottamento: 'da-confermare', intensita: 'medio', destinazioneSlug: 'magome-tsumago', immagine: '/images/viaggi/classic-japan/giorno-04-magome.webp', imageAlt: "La salita lastricata di Magome tra le case di legno, sul Nakasendō" },
    { titoloGiorno: 'Giorno 5 — A piedi da Magome a Tsumago, poi Matsumoto', tratta: 'Magome → Tsumago a piedi (8 km) → Nagiso → Matsumoto (treno)', pernottamento: 'Matsumoto', statoPernottamento: 'da-confermare', intensita: 'intenso', costiNoti: 'Servizio bagagli 1.000 yen a collo (2026)', destinazioneSlug: 'magome-tsumago', immagine: '/images/viaggi/classic-japan/giorno-05-castello-matsumoto.webp', imageAlt: "Il castello nero di Matsumoto riflesso nel fossato" },
    { titoloGiorno: 'Giorno 6 — La Tateyama Kurobe Alpine Route: Ōgizawa, la diga di Kurobe, Murodō e Toyama', tratta: 'Matsumoto → Shinano-Ōmachi (JR) → Ōgizawa (bus) → diga di Kurobe → Murodō → Bijodaira → Tateyama → Toyama (Toyama Chihō Railway)', pernottamento: 'Toyama (o Murodō)', statoPernottamento: 'da-confermare', intensita: 'intenso', costiNoti: 'Traversata Ōgizawa-Dentetsu Toyama 12.360 yen; bagagli Shinano-Ōmachi-Toyama 4.000 yen a collo (2026)' },
    { titoloGiorno: 'Giorno 7 — Da Toyama a Takayama', tratta: 'Toyama → Takayama (limited express Hida)', pernottamento: 'Takayama', statoPernottamento: 'da-confermare', intensita: 'medio', destinazioneSlug: 'takayama', immagine: '/images/viaggi/classic-japan/giorno-07-nakabashi-takayama.webp', imageAlt: "Il ponte rosso Nakabashi sul fiume Miyagawa, a Takayama" },
    { titoloGiorno: 'Giorno 8 — Kamikochi in giornata da Takayama', tratta: 'Takayama → Hirayu Onsen → Kamikochi (bus) e ritorno', pernottamento: 'Takayama', statoPernottamento: 'da-confermare', intensita: 'intenso', costiNoti: 'Bus Takayama-Hirayu 1.600 yen (2026)', destinazioneSlug: 'matsumoto-kamikochi', immagine: '/images/viaggi/classic-japan/giorno-06-taisho-ike.webp', imageAlt: "Il bosco che si specchia nell'acqua limpida allo stagno di Taishō, a Kamikochi" },
    { titoloGiorno: 'Giorno 9 — Shirakawa-go e Kanazawa', tratta: 'Takayama → Shirakawa-go → Kanazawa (bus Nohi)', pernottamento: 'Kanazawa (o casa gasshō a Shirakawa-go)', statoPernottamento: 'da-confermare', intensita: 'medio', destinazioneSlug: 'shirakawa-go', immagine: '/images/viaggi/classic-japan/giorno-08-shirakawa-go.webp', imageAlt: "Le case gasshō dai tetti di paglia di Shirakawa-go tra le risaie" },
    { titoloGiorno: 'Giorno 10 — Kanazawa', tratta: 'Kanazawa a piedi e in bus', pernottamento: 'Kanazawa', statoPernottamento: 'da-confermare', intensita: 'medio', destinazioneSlug: 'kanazawa', immagine: '/images/viaggi/classic-japan/giorno-09-kenrokuen.webp', imageAlt: "La lanterna Kotoji sullo stagno del giardino Kenroku-en, a Kanazawa" },
    { titoloGiorno: 'Giorno 11 — Da Kanazawa a Kyoto', tratta: 'Kanazawa → Tsuruga (Hokuriku Shinkansen) → Kyoto (Thunderbird)', pernottamento: 'Kyoto', statoPernottamento: 'da-confermare', intensita: 'medio', destinazioneSlug: 'kyoto', immagine: '/images/viaggi/classic-japan/giorno-10-kiyomizu-dera-riccardo.webp', imageAlt: "La gronda vermiglia di un padiglione del Kiyomizu-dera, a Kyoto, con una campanella di bronzo" },
    { titoloGiorno: 'Giorno 12 — Kyoto', tratta: 'Fushimi Inari → Kinkaku-ji → Ryoan-ji → Arashiyama', pernottamento: 'Kyoto', statoPernottamento: 'da-confermare', intensita: 'intenso', destinazioneSlug: 'kyoto', immagine: '/images/giappone/kyoto-kinkaku-ji-riccardo.jpg', imageAlt: "Il Padiglione d'Oro del Kinkaku-ji tra i pini, riflesso nello stagno sotto le colline" },
    { titoloGiorno: 'Giorno 13 — Nara', tratta: 'Kyoto → Nara (JR Nara Line) → Kyoto o Osaka', pernottamento: 'Kyoto o Osaka', statoPernottamento: 'da-confermare', intensita: 'medio', destinazioneSlug: 'nara', immagine: '/images/viaggi/classic-japan/giorno-12-todaiji-riccardo.webp', imageAlt: "La Grande sala del Buddha del Tōdai-ji, a Nara" },
    { titoloGiorno: 'Giorno 14 — Kōya-san, la notte al tempio', tratta: 'Osaka Namba → Gokurakubashi (Nankai) → Kōya-san (funicolare e bus)', pernottamento: 'Shukubō a Kōya-san', statoPernottamento: 'da-confermare', intensita: 'medio', destinazioneSlug: 'koya-san', immagine: '/images/viaggi/classic-japan/giorno-13-konpon-daito.webp', imageAlt: "La grande pagoda rossa Konpon Daitō del Danjō Garan, a Kōya-san" },
    { titoloGiorno: 'Giorno 15 — Okunoin all\'alba e ritorno a Osaka', tratta: 'Kōya-san → Osaka', pernottamento: 'Osaka', statoPernottamento: 'da-confermare', intensita: 'medio', destinazioneSlug: 'osaka', immagine: '/images/viaggi/classic-japan/giorno-14-okunoin.webp', imageAlt: "Un ponticello di pietra tra i cedri e le tombe muschiose del cimitero di Okunoin" },
    { titoloGiorno: 'Giorno 16 — Osaka, o Himeji in mezza giornata', tratta: 'Osaka a piedi e in metro (o Shin-Osaka → Himeji in Shinkansen e ritorno)', pernottamento: 'Osaka', statoPernottamento: 'da-confermare', intensita: 'medio', destinazioneSlug: 'osaka', immagine: '/images/giappone/dotonbori-canale-riccardo.jpg', imageAlt: "Un battello giallo sul canale di Dotonbori, a Osaka, tra le luci dei palazzi all'imbrunire" },
    { titoloGiorno: 'Giorno 17 — Rientro', tratta: 'Kansai → rientro (o Shinkansen per Tokyo)', pernottamento: 'nessun pernottamento (giorno di partenza)', intensita: 'leggero' },
  ],
  budget: [
    { etichetta: 'Voli', valore: undefined },
    { etichetta: 'JR Pass 7 giorni (online, 2026), da confrontare con i biglietti singoli', valore: '50.000 yen' },
    { etichetta: 'Tateyama Kurobe Alpine Route, Ōgizawa-Dentetsu Toyama (2026)', valore: '12.360 yen' },
    { etichetta: 'Bus, linee private e funicolari', valore: undefined },
    { etichetta: 'Alloggi', valore: undefined },
    { etichetta: 'Totale', valore: undefined },
  ],
}
