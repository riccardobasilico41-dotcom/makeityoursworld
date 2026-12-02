import type { Guida } from './types'

/**
 * Guida PDF «Capitali nordiche: Copenaghen, Stoccolma e Oslo in 9 giorni». Il racconto viene da
 * src/content/viaggi/60-capitali-nordiche.md e src/content/viaggi-dati/capitali-nordiche.ts.
 * Il markdown è ancora «in lavorazione»: il viaggio è fatto (tre giorni a capitale, con amici),
 * ma mancano date, alloggi, ristoranti e ricordi. Qui le giornate sono raccontate in forma
 * impersonale, senza aneddoti.
 *
 * Verifica del 2 dicembre 2026:
 * - Ingresso, emergenze, ambasciate e sicurezza: Viaggiare Sicuri, schede Danimarca (agg. 5/10/2026),
 *   Svezia (11/11/2026) e Norvegia (18/8/2026).
 * - Cambi: BCE, 2/12/2026.
 * - Prezzi dai siti ufficiali: Tivoli, Vor Frelsers Kirke, Metro di Copenaghen, Vasamuseet (listino 2026),
 *   Arlanda Express, Fram, Kon-Tiki, MUNCH, Flytoget, Visit Oslo (Oslo Pass).
 * - Museo vichingo di Oslo: riapertura rinviata al 2028 (vikingtidsmuseet.no, notizia del 23/11/2026).
 * - Sanità: Region Hovedstaden (1813), 1177 Stoccolma, Comune di Oslo (Legevakten).
 * Treni e voli: km su strada (OSRM) come riferimento, tempi dagli orari annotati nel viaggio.
 * Coordinate: OpenStreetMap, riprese dalle schede destinazione del sito.
 */

export const guidaCapitaliNordiche: Guida = {
  slug: 'capitali-nordiche',
  tripSlug: 'capitali-nordiche',
  paese: 'Danimarca, Svezia e Norvegia',
  titolo: 'Capitali nordiche',
  sottotitolo: 'Copenaghen, Stoccolma e Oslo in nove giorni, tre a testa: canali, isole e fiordo, con il treno e l\'aereo a fare da cerniera. Biglietti, orari e numeri utili.',
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    'Tre capitali in nove giorni, tre giorni a testa, con gli amici. Copenaghen si gira in bici e in barca sui canali, Stoccolma sta su quattordici isole con l\'arcipelago alle porte, Oslo guarda il fiordo. Fra una e l\'altra un treno o un volo di un\'ora.',
    'Tre Paesi, tre lingue e tre corone diverse, nessuna è l\'euro. Sono anche tre delle città più care d\'Europa: qui trovi i prezzi ufficiali 2026 degli ingressi, i trasferimenti dagli aeroporti, i numeri di emergenza e cosa fare prima di presentarsi in un pronto soccorso, che in Danimarca e in Svezia funziona in modo diverso dall\'Italia.',
    'Ho ricontrollato tutto il 2 dicembre 2026. Due novità rispetto al viaggio: il nuovo museo vichingo di Oslo non aprirà prima del 2028, e i treni diretti Copenaghen-Stoccolma nel 2026 sono stati sospesi a lungo. Prima di prenotare guarda sempre i siti ufficiali.',
  ],
  cosaInPiu: [
    'Una scheda per ogni tappa con tempi dei trasferimenti, luoghi con indirizzo, orari, biglietto e coordinate GPS',
    'Prezzi 2026 dai siti ufficiali: Tivoli 210 DKK, Vasamuseet 195-240 SEK, Fram e Kon-Tiki 325 NOK insieme, MUNCH 220 NOK',
    'Dagli aeroporti al centro: metro di Kastrup, Arlanda Express, Flytoget',
    'Il 1813 di Copenaghen e il 1177 di Stoccolma: chi chiamare prima di andare in ospedale',
    'Ambasciate a Copenaghen, Stoccolma e Oslo con i cellulari di emergenza',
    'Oslo Pass: quando conviene',
    'Frasario in danese, svedese e norvegese',
  ],
  tappe: [
    { nome: 'Copenaghen', gps: [55.67991, 12.59029], giorno: 'G1-G3', etichetta: 'sotto' },
    { nome: 'Stoccolma', gps: [59.325, 18.07056], giorno: 'G3-G6', etichetta: 'destra' },
    { nome: 'Arcipelago di Stoccolma', gps: [59.38778, 18.73581], giorno: 'G6', etichetta: 'sotto' },
    { nome: 'Oslo', gps: [59.9075, 10.7522], giorno: 'G6-G9', etichetta: 'sinistra' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'Copenaghen: Nyhavn, i canali, Tivoli e la Sirenetta',
      paginaSito: '/destinazioni/danimarca/copenaghen',
      racconto:
        'Dall\'aeroporto di Kastrup in metro fino al centro, poi Nyhavn, il canale seicentesco delle case colorate, e Strøget fino a Kongens Nytorv. Nel pomeriggio un\'ora in barca sui canali da Nyhavn e la sera Torvehallerne, il mercato coperto di Nørreport, per il primo smørrebrød. Il secondo giorno Tivoli, se è stagione, e il lungomare di Langelinie fino alla Sirenetta, con un giro in bici a noleggio.',
      tratte: [
        { da: 'Aeroporto di Kastrup (CPH)', a: 'Kongens Nytorv', km: 8, minuti: 15, mezzo: 'metro M2', nelMioViaggio: 'circa 20 minuti' },
      ],
      luoghi: [
        { nome: 'Nyhavn', indirizzo: 'Nyhavn, 1051 København K', orari: 'Molo sempre accessibile', biglietto: 'Libero', gps: [55.67991, 12.59029], nota: 'Da qui partono i giri in barca sui canali, circa un\'ora, partenze frequenti d\'estate e meno d\'inverno. Le barche sono scoperte: serve una giacca.', fonti: ['osm'] },
        { nome: 'Tivoli Gardens', indirizzo: 'Vesterbrogade 3, 1630 København V', biglietto: 'Ingresso adulti da 210 DKK; Ride Pass per le giostre 219-229 DKK. Il prezzo cambia secondo il giorno', web: 'tivoli.dk', gps: [55.67361, 12.56833], nota: 'Aperto solo a stagioni: estate, Halloween e Natale. La stagione di Natale 2026 va dal 13 novembre al 3 gennaio 2027, chiuso il 24 e il 25 dicembre; poi chiude fino alla primavera.', fonti: ['tivoli', 'tivoli-natale', 'osm'] },
        { nome: 'Sirenetta (Den Lille Havfrue)', indirizzo: 'Langelinie, 2100 København Ø', biglietto: 'Libero', gps: [55.69278, 12.59917], nota: 'Mezz\'ora a piedi da Nyhavn lungo il lungomare, con il Kastellet subito dietro. Al mattino presto, prima dei pullman.', fonti: ['osm'] },
        { nome: 'Torvehallerne', indirizzo: 'Frederiksborggade 21, 1360 København K', gps: [55.68387, 12.56955], nota: 'Due padiglioni di vetro con banchi di pesce, pane e smørrebrød, a due minuti dalla stazione di Nørreport.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Torvehallerne', cosa: 'Smørrebrød e banchi di mercato, il pasto più semplice per non spendere da ristorante', indirizzo: 'Frederiksborggade 21', stato: 'usato', fonti: [] },
        { nome: 'Reffen', cosa: 'Street food sul lungomare di Refshaleøen, aperto da primavera ad autunno', stato: 'non-provato', avviso: 'Stagione e orari da controllare sul sito.', fonti: [] },
      ],
      dormire: 'Due notti a Copenaghen (hotel non annotato). Indre By, il centro, per fare tutto a piedi; Vesterbro, vicino alla stazione centrale, per spendere un po\' meno.',
      nota: 'Le piste ciclabili sono trafficate come le strade: non fermarti sopra a guardare il telefono. In Danimarca quasi tutto si paga con la carta, e alcuni locali non accettano contanti.',
      costiNoti: ['Metro aeroporto-centro: 30 DKK (3 zone)', 'Tivoli: ingresso da 210 DKK, giostre a parte'],
    },
    {
      numero: 3,
      titolo: 'Christianshavn, Christiania e il treno per Stoccolma',
      paginaSito: '/esperienze/danimarca/christiania-visita',
      racconto:
        'La mattina a Christianshavn, il quartiere dei canali minori e delle case galleggianti, con la salita alla guglia di Vor Frelsers Kirke: meglio farla per prima, finché il tempo tiene. Poi Christiania, la comunità autogestita nata nel 1971, rispettando le regole affisse agli ingressi. Nel primo pomeriggio il trasferimento a Stoccolma, in treno attraverso il ponte dell\'Øresund o in aereo, e la sera a cena fra Gamla Stan e Södermalm.',
      tratte: [
        { da: 'Copenaghen H', a: 'Stockholm C', km: 656, minuti: 315, mezzo: 'treno SJ (diretto o con cambio a Malmö)', nelMioViaggio: '5-5h30 di treno' },
        { da: 'Copenaghen', a: 'Stoccolma Arlanda', km: 520, minuti: 70, mezzo: 'volo, in alternativa', nelMioViaggio: 'circa un\'ora' },
        { da: 'Arlanda', a: 'Stockholm C', km: 43, minuti: 18, mezzo: 'Arlanda Express' },
      ],
      luoghi: [
        { nome: 'Vor Frelsers Kirke, la guglia a spirale', indirizzo: 'Sankt Annæ Gade 29, 1416 København K', orari: 'Torre tutti i giorni 9-20, ultimo ingresso mezz\'ora prima; chiusa tutto gennaio, il 24 e il 25 dicembre; il 31 dicembre fino alle 15.30', biglietto: 'Adulti 70 DKK, bambini 20 DKK (2026)', web: 'vorfrelserskirke.dk', gps: [55.67292, 12.59403], nota: 'Chiude per un po\' con pioggia, neve o vento forte: i gradini di rame diventano scivolosi. Gli ultimi gradini sono all\'aperto e si stringono verso la cima, sconsigliati a chi soffre di vertigini.', fonti: ['vorfrelser', 'osm'] },
        { nome: 'Christiania', indirizzo: 'Prinsessegade, 1440 København K', biglietto: 'Libero', web: 'christiania.org', gps: [55.67361, 12.59972], nota: 'Niente foto sull\'ex Pusher Street, chiusa dalle autorità nel 2024, né ai residenti senza permesso. La vendita di droghe resta illegale in tutta la Danimarca. Viaggiare Sicuri segnala borseggi anche qui: occhio agli oggetti personali.', fonti: ['vs-dk', 'osm'] },
        { nome: 'Copenaghen H, la stazione centrale', indirizzo: 'Bernstorffsgade 16-22, 1577 København V', web: 'sj.se', gps: [55.6727, 12.565], nota: 'Nel 2026 SJ ha sospeso a lungo i diretti X2000 Copenaghen-Stoccolma per mancanza di treni: spesso si cambia a Malmö. Controlla l\'orario del tuo giorno su sj.se e prenota settimane prima, il prezzo sale molto a ridosso della partenza.', fonti: ['seat61', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Prima notte a Stoccolma (hotel non annotato). Gamla Stan e Norrmalm, vicino alla stazione, sono le zone più comode a piedi; Södermalm costa spesso meno ed è a pochi minuti di metro.',
      costiNoti: ['Torre di Vor Frelsers Kirke: 70 DKK', 'Arlanda Express: 349 SEK flessibile, 199 SEK early bird comprato almeno 5 giorni prima'],
    },
    {
      numero: 4,
      fino: 5,
      titolo: 'Stoccolma: Gamla Stan, lo Stadshuset, il Vasa e ABBA',
      paginaSito: '/destinazioni/svezia/stoccolma',
      racconto:
        'Gamla Stan la mattina, prima che Västerlånggatan si riempia: Stortorget con il Museo del Premio Nobel, il Palazzo Reale e il cambio della guardia verso mezzogiorno. Nel pomeriggio lo Stadshuset, il municipio della cena dei Nobel, visitabile solo con la guida, e la sera la vista su Gamla Stan dalla passeggiata di Monteliusvägen, a Södermalm. Il giorno dopo l\'isola di Djurgården: il Vasamuseet all\'apertura, ABBA The Museum nel pomeriggio e, con le energie che restano, Skansen.',
      tratte: [
        { da: 'Gamla Stan', a: 'Vasamuseet (Djurgården)', km: 2, minuti: 7, mezzo: 'tram 7 o traghetto da Slussen' },
      ],
      luoghi: [
        { nome: 'Palazzo Reale e Gamla Stan', indirizzo: 'Slottsbacken 1, 111 30 Stockholm', biglietto: 'Palazzo Reale 220 SEK, 240 SEK da maggio a settembre (2026)', web: 'kungligaslotten.se', gps: [59.325, 18.07056], nota: 'Orari del cambio della guardia sul sito della casa reale: cambiano la domenica e d\'inverno.', fonti: ['osm'] },
        { nome: 'Stadshuset, il Municipio', indirizzo: 'Hantverkargatan 1, 111 52 Stockholm', web: 'stadshuset.stockholm', gps: [59.3275, 18.055], nota: 'Interni solo con visita guidata di circa 45 minuti, a orari fissi. La torre è aperta solo nella bella stagione, con biglietto a parte. Prezzi sul sito, dove si compra.', fonti: ['stadshuset', 'osm'] },
        { nome: 'Vasamuseet', indirizzo: 'Galärvarvsvägen 14, 115 21 Stockholm', orari: 'Giugno-agosto 8.30-18; settembre-maggio 10-17, il mercoledì fino alle 20. Chiuso il 24 e il 25 dicembre, il 31 dicembre 10-15', biglietto: 'Adulti 195 SEK (gennaio-aprile e ottobre-dicembre), 240 SEK (maggio-settembre); gratis fino a 18 anni', web: 'vasamuseet.se', gps: [59.32807, 18.09139], nota: 'La nave è affondata nel 1628 al viaggio inaugurale ed è stata recuperata nel 1961. Dai piani alti si vede il ponte.', fonti: ['vasa', 'osm'] },
        { nome: 'ABBA The Museum', indirizzo: 'Djurgårdsvägen 68, 115 21 Stockholm', biglietto: 'Prezzo variabile secondo il giorno e l\'ora, ingresso a fasce di 30 minuti', web: 'abbathemuseum.com', gps: [59.325, 18.09639], nota: 'Online costa meno e si sceglie l\'orario: nei weekend e d\'estate le fasce si esauriscono.', fonti: ['osm'] },
        { nome: 'Monteliusvägen', indirizzo: 'Monteliusvägen, Södermalm', biglietto: 'Libero', gps: [59.32072, 18.06031], nota: 'Sentiero sopra l\'acqua con la vista su Gamla Stan e lo Stadshuset al tramonto.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Östermalms Saluhall', cosa: 'Mercato coperto storico con banchi e ristoranti, buono a pranzo', indirizzo: 'Östermalmstorg, 114 39 Stockholm', web: 'ostermalmshallen.se', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Stoccolma, tre notti in tutto (hotel non annotato).',
      nota: 'Il biglietto dei mezzi SL vale per metro, tram, bus e traghetti urbani, compreso quello per Djurgården. Molte stazioni della metro, soprattutto sulla linea blu, sono decorate come gallerie d\'arte.',
      costiNoti: ['Vasamuseet: 195-240 SEK', 'ABBA The Museum: prezzo variabile, da comprare online'],
    },
    {
      numero: 6,
      titolo: 'L\'arcipelago di Stoccolma e il treno per Oslo',
      paginaSito: '/esperienze/svezia/arcipelago-stoccolma-in-barca',
      racconto:
        'Mattina in barca nell\'arcipelago, oltre trentamila isole a est della città: un\'uscita guidata di due ore o i battelli di linea Waxholmsbolaget per le isole più vicine. Con una sola mattina conviene restare nell\'arcipelago interno. Nel primo pomeriggio il trasferimento a Oslo, in treno fra i laghi della Svezia occidentale o in aereo, con i bagagli già pronti e un pranzo veloce vicino alla stazione.',
      tratte: [
        { da: 'Stockholm C', a: 'Oslo S', km: 526, minuti: 345, mezzo: 'treno SJ', nelMioViaggio: 'circa 5h45' },
        { da: 'Stoccolma', a: 'Oslo Gardermoen', km: 390, minuti: 60, mezzo: 'volo, in alternativa', nelMioViaggio: 'circa un\'ora' },
      ],
      luoghi: [
        { nome: 'Arcipelago di Stoccolma, battelli Waxholmsbolaget', indirizzo: 'Partenze da Strömkajen, Stockholm', web: 'waxholmsbolaget.se', gps: [59.38778, 18.73581], nota: 'Orari molto ridotti fuori stagione. Le uscite guidate di 2-2,5 ore partono da circa 375 SEK (prezzo del viaggio). Le isole Fjäderholmarna sono le più vicine al centro.', fonti: ['osm'] },
        { nome: 'Stockholm C, la stazione centrale', indirizzo: 'Centralplan 15, 111 20 Stockholm', web: 'sj.se', gps: [59.3303, 18.0586], nota: 'Prenota il treno per Oslo in anticipo su sj.se. Sulla linea norvegese ci sono periodi di lavori con bus sostitutivi: guarda l\'avviso del tuo giorno.', fonti: ['sj-lavori', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Prima notte a Oslo (hotel non annotato). La zona di Oslo S e di Karl Johans gate è la più comoda a piedi.',
      costiNoti: ['Uscita guidata nell\'arcipelago: da circa 375 SEK (dal viaggio)'],
    },
    {
      numero: 7,
      fino: 8,
      titolo: 'Oslo: l\'Opera, Aker Brygge, Vigeland e Bygdøy',
      paginaSito: '/destinazioni/norvegia/oslo',
      racconto:
        'Da Oslo S per Karl Johans gate fino al parco del Palazzo Reale, poi giù verso il porto e Aker Brygge, con la fortezza di Akershus sull\'altro lato della baia e l\'Astrup Fearnley in fondo, a Tjuvholmen. La sera il tetto dell\'Opera, che si sale a piedi, e accanto il museo MUNCH. Il giorno dopo il Vigeland Park la mattina presto, quasi vuoto, e il pomeriggio a Bygdøy per il Fram, la nave polare di Nansen e Amundsen, e il Kon-Tiki di Heyerdahl, uno di fronte all\'altro.',
      tratte: [
        { da: 'Oslo S', a: 'Bygdøy (Fram e Kon-Tiki)', km: 9, minuti: 25, mezzo: 'bus 30 o traghetto stagionale da Rådhusbrygge' },
      ],
      luoghi: [
        { nome: 'Oslo Opera House', indirizzo: 'Kirsten Flagstads plass 1, 0150 Oslo', orari: 'Tetto sempre accessibile', biglietto: 'Tetto libero', web: 'operaen.no', gps: [59.9075, 10.7522], nota: 'Con pioggia o ghiaccio il marmo del tetto scivola: servono scarpe con presa.', fonti: ['osm'] },
        { nome: 'MUNCH', indirizzo: 'Edvard Munchs plass 1, 0194 Oslo', orari: 'Domenica-martedì 10-18, mercoledì-sabato 10-21', biglietto: 'Adulti 220 NOK', web: 'munch.no', gps: [59.90617, 10.75566], fonti: ['munch', 'osm'] },
        { nome: 'Aker Brygge e Astrup Fearnley', indirizzo: 'Strandpromenaden 2, 0252 Oslo', orari: 'Astrup Fearnley mar-ven 12-17, giovedì fino alle 19, sab-dom 11-17; chiuso il lunedì tranne luglio e agosto', web: 'afmuseet.no', gps: [59.90667, 10.72139], nota: 'Orari e prezzi dalla scheda del sito, non ricontrollati.', fonti: ['osm'] },
        { nome: 'Vigeland Park (Frognerparken)', indirizzo: 'Nobels gate 32, 0268 Oslo', orari: 'Sempre aperto', biglietto: 'Libero', web: 'vigeland.museum.no', gps: [59.92741, 10.69991], nota: 'Oltre 200 sculture di Gustav Vigeland lungo un asse di circa 850 metri fino al Monolitto. Tram o metro fino a Majorstuen o Vigelandsparken.', fonti: ['osm'] },
        { nome: 'Fram Museum', indirizzo: 'Bygdøynesveien 39, 0286 Oslo', orari: 'Tutti i giorni 10-17', biglietto: 'Adulti 180 NOK, bambini 70 NOK; con il Kon-Tiki 325 NOK', web: 'frammuseum.no', gps: [59.90333, 10.69944], nota: 'Sul Fram si sale a bordo.', fonti: ['fram', 'kontiki', 'osm'] },
        { nome: 'Kon-Tiki Museum', indirizzo: 'Bygdøynesveien 36, 0286 Oslo', orari: 'Settembre-aprile 10-17, maggio 10-18, giugno-agosto 9.30-18; a Natale e Capodanno fino alle 15', biglietto: 'Adulti 180 NOK; biglietto combinato con il Fram 325 NOK', web: 'kon-tiki.no', fonti: ['kontiki'] },
        { nome: 'Museo dell\'era vichinga (ex Viking Ship Museum)', indirizzo: 'Huk aveny 35, 0287 Oslo', web: 'vikingtidsmuseet.no', nota: 'Chiuso. Il 23 novembre 2026 il museo ha annunciato che la riapertura come Museum of the Viking Age slitta al 2028.', fonti: ['vichinghi'] },
      ],
      mangiare: [
        { nome: 'Mathallen', cosa: 'Mercato coperto a Grünerløkka, banchi e piccoli ristoranti; chiuso il lunedì', indirizzo: 'Vulkan 5, 0178 Oslo', web: 'mathallenoslo.no', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Oslo, tre notti in tutto (hotel non annotato).',
      nota: 'Delle tre capitali Oslo è la più cara per mangiare fuori: i supermercati restano la scelta più economica anche per la birra, venduta solo fino a sera e con orari ridotti il sabato.',
      costiNoti: ['MUNCH: 220 NOK', 'Fram e Kon-Tiki: 325 NOK insieme, 180 NOK ciascuno', 'Vigeland Park e tetto dell\'Opera: gratis'],
    },
    {
      numero: 9,
      titolo: 'Crociera sull\'Oslofjord e partenza',
      paginaSito: '/esperienze/norvegia/oslofjord-crociera',
      racconto:
        'L\'ultima mattina in barca sull\'Oslofjord, un\'ora e mezza o due fra isole e baie a sud della città, con partenza dal molo davanti al municipio. Sul fiordo fa più freddo che in città anche d\'estate. Poi gli ultimi acquisti e il treno per Gardermoen.',
      tratte: [
        { da: 'Oslo S', a: 'Aeroporto di Gardermoen (OSL)', km: 50, minuti: 20, mezzo: 'Flytoget', nelMioViaggio: 'circa 20 minuti' },
      ],
      luoghi: [
        { nome: 'Crociere dal molo del Municipio (Rådhusbrygge)', indirizzo: 'Rådhusbrygge, davanti al Municipio, Oslo', gps: [59.91167, 10.73361], nota: 'Più partenze al giorno d\'estate, molte meno d\'inverno. Nel viaggio 45-70 € a persona per 1,5-2 ore. Per le isole più vicine bastano i traghetti pubblici Ruter con il biglietto dei mezzi.', fonti: ['osm'] },
        { nome: 'Flytoget', indirizzo: 'Oslo S, Jernbanetorget 1', biglietto: 'Adulti 276 NOK; i treni regionali Vy costano meno e ci mettono un po\' di più', web: 'flytoget.no', fonti: ['flytoget'] },
      ],
      mangiare: [],
      dormire: 'Nessun pernottamento.',
      nota: 'Gardermoen è a una cinquantina di chilometri dal centro: esci dalla città almeno tre ore prima del volo. I bagagli si lasciano in deposito a Oslo S per l\'ultima mattina.',
      costiNoti: ['Flytoget: 276 NOK', 'Crociera sul fiordo: 45-70 € (dal viaggio)'],
    },
  ],
  mappa: {
    percorso: ['Copenaghen', 'Stoccolma', 'Oslo'],
    legenda: 'Linea piena: l\'ordine delle tappe, Copenaghen, Stoccolma e Oslo. Il punto a est di Stoccolma è l\'arcipelago, gita di mezza giornata.',
    notaTempi: 'Treni: tempi annotati nel viaggio e chilometri su strada (OSRM su OpenStreetMap) come riferimento. Voli: tempo di volo, chilometri approssimati. Gli orari ferroviari 2026 vanno sempre controllati su sj.se.',
    notaTempiFonti: ['osrm', 'seat61'],
    scalaKm: 200,
  },
  pass: {
    nome: 'Oslo Pass',
    titolo: 'Oslo Pass: conviene?',
    occhiello: 'Il conto per l\'ultima tappa',
    regola:
      'L\'Oslo Pass dà ingresso gratuito ai musei della città aderenti e i mezzi pubblici. Adulti 580 NOK per 24 ore, 845 NOK per 48 ore, 995 NOK per 72 ore. L\'elenco esatto di cosa è incluso sta nell\'app ufficiale: controlla che ci siano Fram, Kon-Tiki e MUNCH prima di comprarlo. A Copenaghen e a Stoccolma, con le attrazioni di questo giro, i pass equivalenti servono meno: Tivoli, Sirenetta, Nyhavn e Gamla Stan sono a pagamento a parte o gratis.',
    scenari: [
      { situazione: 'A Oslo fai MUNCH, Fram e Kon-Tiki in due giorni e ti sposti con i mezzi', scelta: 'Pass da 48 ore (845 NOK): i soli ingressi costano 545 NOK, a cui si aggiungono due giorni di mezzi e un eventuale secondo museo come il Nasjonalmuseet (220 NOK)' },
      { situazione: 'Fai solo Vigeland, Opera e un museo, e giri a piedi', scelta: 'Niente pass: biglietti singoli' },
      { situazione: 'Arrivi la sera del sesto giorno', scelta: 'Attiva il pass la mattina del settimo: la validità parte dalla prima attivazione' },
    ],
    calcolo: [
      { voce: 'MUNCH', senzaPass: 220, conPass: 0 },
      { voce: 'Fram e Kon-Tiki (combinato)', senzaPass: 325, conPass: 0 },
      { voce: 'Nasjonalmuseet', senzaPass: 220, conPass: 0 },
      { voce: 'Oslo Pass 48 ore', senzaPass: 0, conPass: 845 },
    ],
    calcoloTitolo: 'Il conto dei musei di questo giro, senza i mezzi (NOK)',
    esito: 'Con tre musei il pass è quasi in pari (765 contro 845 NOK): conviene se ci aggiungi i mezzi o un quarto ingresso. Con uno o due musei, biglietti singoli.',
    fonti: ['oslopass', 'munch', 'fram', 'kontiki'],
  },
  primaDiPartire: [
    {
      titolo: 'Documenti e ingresso',
      righe: [
        { voce: 'Documento', valore: 'Carta d\'identità valida per l\'espatrio o passaporto, in corso di validità, in tutti e tre i Paesi. Nessun visto per soggiorni turistici.', fonti: ['vs-dk', 'vs-se', 'vs-no'] },
        { voce: 'Schengen e UE', valore: 'Danimarca e Svezia sono nell\'UE e in Schengen; la Norvegia è in Schengen e nello Spazio economico europeo, non nell\'UE.' },
        { voce: 'Controlli alle frontiere', valore: 'La Danimarca fa controlli a campione sul ponte dell\'Øresund e la Svezia ha reintrodotto i controlli di frontiera: tieni il documento a portata di mano anche in treno.', fonti: ['vs-dk', 'vs-se'] },
        { voce: 'EES ed ETIAS', valore: 'Il sistema EES registra solo i cittadini extra-UE: per gli italiani non cambia nulla. ETIAS non è ancora attivo.' },
        { voce: 'Copie', valore: 'Viaggiare Sicuri consiglia di portare più di un documento e tenerli in posti diversi: a Copenaghen i furti ai turisti sono aumentati.', fonti: ['vs-dk'] },
      ],
    },
    {
      titolo: 'Salute e assicurazione',
      righe: [
        { voce: 'Tessera sanitaria', valore: 'Vale la tessera europea (TEAM) in tutti e tre i Paesi, Norvegia compresa. Si pagano i ticket locali, più alti che in Italia.' },
        { voce: 'Assicurazione', valore: 'Consigliata una polizza con spese mediche e rimpatrio sanitario.', fonti: ['vs-dk'] },
        { voce: 'Copenaghen: 1813', valore: 'Per andare al pronto soccorso si chiama prima il 1813 (dal telefono italiano +45 1813): ti dicono dove andare e con quale attesa. Senza telefonata ti curano comunque, ma aspetti di più. Per pericolo di vita, 112.', fonti: ['1813'] },
        { voce: 'Stoccolma: 1177', valore: 'Il numero sanitario 1177 indirizza alla struttura giusta; i pronto soccorso degli ospedali sono per i casi gravi e le attese possono essere lunghe.', fonti: ['1177', 'vs-se'] },
        { voce: 'Oslo: 116 117', valore: 'Per i casi non urgenti si chiama il 116 117 o si va alla Legevakt; per le emergenze il 113.', fonti: ['legevakt', 'vs-no'] },
        { voce: 'Farmaci', valore: 'In Svezia e Norvegia molti farmaci si vendono solo con ricetta locale: porta le tue scorte.', fonti: ['vs-se', 'vs-no'] },
        { voce: 'Vaccini', valore: 'Nessuno obbligatorio.', fonti: ['vs-dk'] },
      ],
    },
    {
      titolo: 'Soldi',
      righe: [
        { voce: 'Tre corone', valore: 'Corona danese (DKK), svedese (SEK) e norvegese (NOK). Il 2 dicembre 2026 1 € valeva 7,47 DKK, 11,23 SEK e 10,68 NOK.', fonti: ['bce'] },
        { voce: 'Carte', valore: 'Si paga quasi solo con carta o telefono, mezzi pubblici compresi; diversi locali non accettano contanti. Usa una carta senza commissioni sul cambio e scegli sempre di pagare in valuta locale.' },
        { voce: 'Mance', valore: 'Non attese: il servizio è compreso. Si arrotonda solo per un servizio molto buono.' },
        { voce: 'Alcol', valore: 'In Svezia e Norvegia vino e superalcolici si comprano solo nei negozi di Stato (Systembolaget, Vinmonopolet), con orari ridotti; la birra al supermercato.' },
      ],
    },
    {
      titolo: 'Telefono, corrente, ora, clima',
      righe: [
        { voce: 'SIM', valore: 'Roaming UE incluso nella tariffa italiana in tutti e tre i Paesi, Norvegia compresa perché è nello SEE.', fonti: ['vs-no'] },
        { voce: 'Prefissi', valore: 'Danimarca +45, Svezia +46, Norvegia +47.', fonti: ['vs-dk', 'vs-se', 'vs-no'] },
        { voce: 'Fuso', valore: 'Stessa ora dell\'Italia tutto l\'anno, ora legale compresa.', fonti: ['vs-dk', 'vs-se', 'vs-no'] },
        { voce: 'Corrente', valore: '230 V. Prese di tipo C ed F in Svezia e Norvegia, C, E, F e K in Danimarca: le spine italiane a due poli sottili entrano, per quelle a tre poli in linea serve un adattatore.' },
        { voce: 'Quando andare', valore: 'Maggio-settembre, il periodo del viaggio: giornate lunghissime a giugno, alta stagione e prezzi alti a luglio e agosto. D\'inverno a Stoccolma il sole sorge verso le 8.30 e tramonta alle 15, l\'arcipelago e le crociere sul fiordo funzionano poco.', fonti: ['vs-se'] },
      ],
    },
    {
      titolo: 'Muoversi',
      righe: [
        { voce: 'Copenaghen', valore: 'Metro M2 dall\'aeroporto a Kongens Nytorv, 24 ore su 24: 30 DKK per 3 zone. L\'app DOT Billetter ha chiuso a dicembre 2025: i biglietti digitali ora si comprano con l\'app Rejsebillet o alle macchinette.', fonti: ['metro-cph', 'dot'] },
        { voce: 'Stoccolma', valore: 'Arlanda Express fino alla Centrale in 18 minuti: 349 SEK, 199 SEK early bird. Più economici il treno pendolare SL con supplemento aeroporto e i bus Flygbussarna. Taxi solo dalle compagnie grandi, a prezzo fisso.', fonti: ['arlanda'] },
        { voce: 'Oslo', valore: 'Flytoget da Gardermoen a Oslo S, circa 20 minuti: 276 NOK. In città tram, bus, metro e traghetti con l\'app Ruter.', fonti: ['flytoget'] },
        { voce: 'Fra le capitali', valore: 'Treni SJ Copenaghen-Stoccolma e Stoccolma-Oslo, o voli di circa un\'ora. Nel 2026 i diretti X2000 Copenaghen-Stoccolma sono stati sospesi a lungo: spesso si cambia a Malmö. Fra Stoccolma e Oslo non c\'è traghetto; il traghetto notturno DFDS collega Copenaghen e Oslo, come variante.', fonti: ['seat61', 'sj-lavori'] },
        { voce: 'Bici', valore: 'A Copenaghen si va in bici: noleggio con le app di bike sharing, parcheggio solo nelle zone consentite. I monopattini elettrici seguono le regole del codice della strada, alcol compreso.', fonti: ['vs-dk'] },
      ],
    },
    {
      titolo: 'Sicurezza',
      righe: [
        { voce: 'Copenaghen', valore: 'Borseggi e scippi in aumento nel centro, sui mezzi e negli hotel, anche da parte di bande di ragazzi. Prudenza di notte a Nørrebro, Husum, Bispeparken e Tingbjerg, quartieri fuori dal percorso turistico.', fonti: ['vs-dk'] },
        { voce: 'Stoccolma', valore: 'Scontri fra bande soprattutto nelle periferie; in centro furti nei locali e sui mezzi. Ai grandi concerti ed eventi sportivi le borse possono essere vietate.', fonti: ['vs-se'] },
        { voce: 'Oslo', valore: 'Microcriminalità limitata: attenzione intorno alle stazioni, negli aeroporti e vicino alle attrazioni.', fonti: ['vs-no'] },
        { voce: 'Registrati', valore: 'Su dovesiamonelmondo.it o con l\'app Viaggiare Sicuri.', fonti: ['vs-dk'] },
      ],
    },
    {
      titolo: 'Galateo e varianti',
      righe: [
        { voce: 'Piste ciclabili', valore: 'Non camminarci e non fermarti sopra: a Copenaghen i ciclisti non rallentano.' },
        { voce: 'Christiania', valore: 'Leggi i cartelli all\'ingresso, niente foto nelle zone segnate e ai residenti.' },
        { voce: 'File e silenzio', valore: 'Si rispetta la fila, sui mezzi si parla a bassa voce e nei negozi spesso si prende il numero.' },
        { voce: 'Variante', valore: 'Il traghetto notturno DFDS Copenaghen-Oslo, circa 17 ore, fuori da questo percorso lineare. Da Copenaghen il Louisiana Museum e il castello di Kronborg a Helsingør sono gite di un giorno in treno.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Danimarca, emergenze', valore: '112 · consulto medico 1813', fonti: ['vs-dk', '1813'] },
      { voce: 'Svezia, emergenze', valore: '112 · polizia non urgente 11414 · sanità 1177', fonti: ['vs-se', '1177'] },
      { voce: 'Norvegia, polizia', valore: '112', fonti: ['vs-no'] },
      { voce: 'Norvegia, ambulanza', valore: '113 · medico non urgente 116 117', fonti: ['vs-no', 'legevakt'] },
      { voce: 'Norvegia, vigili del fuoco', valore: '110', fonti: ['vs-no'] },
    ],
    ambasciata: [
      { nome: 'Ambasciata d\'Italia a Copenaghen', cosa: 'Cancelleria diplomatica, a Hellerup', indirizzo: 'Gammel Vartov Vej 7, 2900 Hellerup', telefono: '+45 39 62 68 77 · info.copenhagen@esteri.it', web: 'ambcopenaghen.esteri.it', stato: 'ufficiale', fonti: ['vs-dk'] },
      { nome: 'Cancelleria consolare a Copenaghen', cosa: 'Passaporti, documenti di emergenza (ETD) in caso di furto; cellulare di reperibilità fuori orario +45 21 80 40 69', indirizzo: 'Østergade 24 B, 2° piano, 1100 København K', telefono: '+45 39 18 34 44 · consolato.copenaghen@esteri.it', stato: 'ufficiale', fonti: ['vs-dk'] },
      { nome: 'Ambasciata d\'Italia a Stoccolma', cosa: 'Su appuntamento; cancelleria consolare al civico 176. Cellulare di emergenza +46 70 317 71 32 (feriali dalla chiusura alle 22, festivi 8-22)', indirizzo: 'Djurgårdsvägen 174, 115 21 Stockholm', telefono: '+46 8 545 671 00 · stoccolma.consolare@esteri.it', web: 'ambstoccolma.esteri.it', stato: 'ufficiale', fonti: ['vs-se'] },
      { nome: 'Ambasciata d\'Italia a Oslo', cosa: 'Cellulare per le emergenze fuori orario +47 92 42 42 70', indirizzo: 'Inkognitogata 7, 0258 Oslo', telefono: '+47 23 08 49 00 · ambasciata.oslo@esteri.it', web: 'amboslo.esteri.it', stato: 'ufficiale', fonti: ['vs-no'] },
    ],
    ospedali: [
      { nome: 'Rigshospitalet', cosa: 'Copenaghen, ospedale universitario; prima del pronto soccorso chiama il 1813', indirizzo: 'Blegdamsvej 9, 2100 København Ø', stato: 'ufficiale', avviso: 'Indirizzo noto dell\'ospedale, non ricontrollato sul sito. Il 1813 ti manda al pronto soccorso con meno attesa, non per forza questo.', fonti: ['1813'] },
      { nome: 'Södersjukhuset', cosa: 'Stoccolma, pronto soccorso per adulti; prima chiama il 1177 se non è un\'emergenza', indirizzo: 'Sjukhusbacken 10, 118 83 Stockholm', stato: 'ufficiale', avviso: 'Indirizzo non ricontrollato sul sito dell\'ospedale.', fonti: ['1177'] },
      { nome: 'Oslo Legevakt', cosa: 'Oslo, guardia medica comunale aperta 24 ore, anche nei festivi; si è trasferita dalla storica sede di Storgata', indirizzo: 'Trondheimsveien 233 (Aker sykehus), Oslo', telefono: '116 117 · +47 23 48 72 00', web: 'oslo.kommune.no', stato: 'ufficiale', fonti: ['legevakt'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Trasporti',
      voci: [
        { nome: 'SJ', cosa: 'Treni Copenaghen-Stoccolma e Stoccolma-Oslo, orari e avvisi di lavori', web: 'sj.se', stato: 'ufficiale', fonti: ['sj-lavori'] },
        { nome: 'Metro di Copenaghen', cosa: 'Biglietti e zone, aeroporto compreso', web: 'm.dk', stato: 'ufficiale', fonti: ['metro-cph'] },
        { nome: 'Arlanda Express', cosa: 'Treno aeroporto-centro di Stoccolma', web: 'arlandaexpress.com', stato: 'ufficiale', fonti: ['arlanda'] },
        { nome: 'Waxholmsbolaget', cosa: 'Battelli di linea nell\'arcipelago di Stoccolma', web: 'waxholmsbolaget.se', stato: 'non-provato', fonti: [] },
        { nome: 'Flytoget', cosa: 'Treno aeroporto-centro di Oslo', web: 'flytoget.no', stato: 'ufficiale', fonti: ['flytoget'] },
      ],
    },
    {
      gruppo: 'Attrazioni',
      voci: [
        { nome: 'Tivoli Gardens', cosa: 'Calendario delle stagioni e prezzi del giorno', web: 'tivoli.dk', stato: 'ufficiale', fonti: ['tivoli'] },
        { nome: 'Vasamuseet', cosa: 'Orari e biglietti', web: 'vasamuseet.se', stato: 'ufficiale', fonti: ['vasa'] },
        { nome: 'Stadshuset', cosa: 'Visite guidate e torre, biglietti online', web: 'stadshuset.stockholm', stato: 'ufficiale', fonti: ['stadshuset'] },
        { nome: 'Fram Museum', cosa: 'Bygdøy', telefono: '+47 23 28 29 50', web: 'frammuseum.no', stato: 'ufficiale', fonti: ['fram'] },
        { nome: 'Visit Oslo', cosa: 'Oslo Pass e informazioni turistiche', web: 'visitoslo.com', stato: 'ufficiale', fonti: ['oslopass'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Volo Italia-Copenaghen e ritorno da Oslo' },
      { voce: 'Treno o volo Copenaghen-Stoccolma', nota: 'molto più caro a ridosso della partenza' },
      { voce: 'Treno o volo Stoccolma-Oslo' },
      { voce: 'Trasferimenti aeroporto-centro', costo: '30 DKK + 349 SEK + 276 NOK', nota: 'metro di Copenaghen, Arlanda Express flessibile, Flytoget' },
      { voce: 'Tivoli', costo: 'da 210 DKK', nota: 'giostre a parte, da 219 DKK' },
      { voce: 'Vor Frelsers Kirke', costo: '70 DKK' },
      { voce: 'Vasamuseet', costo: '195-240 SEK' },
      { voce: 'ABBA The Museum', nota: 'prezzo variabile, 269-349 SEK nella scheda del sito' },
      { voce: 'Arcipelago di Stoccolma', costo: 'da circa 375 SEK', nota: 'dal viaggio' },
      { voce: 'MUNCH', costo: '220 NOK' },
      { voce: 'Fram e Kon-Tiki', costo: '325 NOK' },
      { voce: 'Crociera sull\'Oslofjord', costo: '45-70 €', nota: 'dal viaggio' },
      { voce: 'Pasti', nota: 'pasto semplice 12-20 €, cena di fascia media da 35-45 € a persona; birra al bar 7-14 € secondo la città (dal viaggio)' },
      { voce: 'Alloggi, 8 notti', nota: 'giugno-agosto il periodo più caro' },
    ],
    nota: 'I prezzi con la fonte sono ufficiali 2026; quelli segnati «dal viaggio» sono stime del viaggio. Oslo è la tappa più cara.',
    cambio: '1 € = 7,4734 DKK · 11,2280 SEK · 10,6840 NOK (BCE, 2 dicembre 2026). A spanne: 100 DKK ≈ 13,40 €, 100 SEK ≈ 8,90 €, 100 NOK ≈ 9,40 €.',
    cambioFonti: ['bce'],
  },
  valigia: [
    { gruppo: 'Documenti', voci: ['Carta d\'identità valida per l\'espatrio o passaporto, e una copia separata', 'Tessera sanitaria europea (TEAM)', 'Polizza con spese mediche', 'Biglietti di treni e voli fra le capitali', 'Questa guida'] },
    { gruppo: 'Vestiti', voci: ['Giacca antivento e impermeabile, anche d\'estate, per barche e fiordo', 'Strati e un pile per le sere', 'Scarpe comode con suola che tenga sul bagnato', 'Berretto e guanti da ottobre ad aprile'] },
    { gruppo: 'Tecnica', voci: ['Adattatore per prese C/F', 'Powerbank', 'Carta senza commissioni sul cambio, più una di riserva', 'App: Rejsebillet, SL, Ruter, SJ'] },
  ],
  lingua: {
    nome: 'Danese, svedese e norvegese',
    pronuncia: 'Tre lingue vicine: ogni frase è scritta in danese · svedese · norvegese. «å» si legge come una «o» aperta, «ø» e «ö» come la «eu» francese, «æ» e «ä» come una «e» aperta, «j» come la «i». In danese molte consonanti finali quasi spariscono. L\'inglese lo parlano quasi tutti.',
  },
  frasario: [
    {
      gruppo: 'Saluti e cortesia',
      frasi: [
        { it: 'Ciao, salve', loc: 'hej · hej · hei', nota: 'si legge «hai» in tutte e tre' },
        { it: 'Buongiorno', loc: 'god morgen · god morgon · god morgen' },
        { it: 'Grazie', loc: 'tak · tack · takk' },
        { it: 'Scusi', loc: 'undskyld · ursäkta · unnskyld' },
        { it: 'Sì · No', loc: 'ja/nej · ja/nej · ja/nei' },
        { it: 'Arrivederci', loc: 'farvel · hej då · ha det' },
        { it: 'Parla inglese?', loc: 'taler du engelsk? · pratar du engelska? · snakker du engelsk?' },
      ],
    },
    {
      gruppo: 'In giro',
      frasi: [
        { it: 'Quanto costa?', loc: 'hvad koster det? · vad kostar det? · hva koster det?' },
        { it: 'Stazione', loc: 'station · station · stasjon' },
        { it: 'Biglietto', loc: 'billet · biljett · billett' },
        { it: 'Uscita', loc: 'udgang · utgång · utgang' },
        { it: 'Chiuso · aperto', loc: 'lukket/åben · stängt/öppet · stengt/åpent' },
      ],
    },
    {
      gruppo: 'A tavola',
      frasi: [
        { it: 'Il conto, per favore', loc: 'regningen, tak · notan, tack · regningen, takk', nota: 'il «per favore» si dice con il grazie' },
        { it: 'Acqua', loc: 'vand · vatten · vann' },
        { it: 'Birra', loc: 'øl · öl · øl' },
        { it: 'Caffè', loc: 'kaffe · kaffe · kaffe' },
        { it: 'Caffè e dolce', loc: 'kaffe og kage · fika · kaffe og kake', nota: 'in Svezia la fika è una pausa quotidiana' },
      ],
    },
    {
      gruppo: 'Emergenze',
      frasi: [
        { it: 'Aiuto!', loc: 'hjælp! · hjälp! · hjelp!' },
        { it: 'Ospedale', loc: 'hospital · sjukhus · sykehus' },
        { it: 'Farmacia', loc: 'apotek · apotek · apotek' },
        { it: 'Polizia', loc: 'politi · polis · politi' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'en · en · en' },
    { it: '2', loc: 'to · två · to' },
    { it: '3', loc: 'tre · tre · tre' },
    { it: '4', loc: 'fire · fyra · fire' },
    { it: '5', loc: 'fem · fem · fem' },
    { it: '10', loc: 'ti · tio · ti' },
    { it: '20', loc: 'tyve · tjugo · tjue' },
    { it: '100', loc: 'hundrede · hundra · hundre' },
  ],
  pagineSito: [
    { titolo: 'Il viaggio: Capitali nordiche in 9 giorni', path: '/viaggi/capitali-nordiche' },
    { titolo: 'Copenaghen', path: '/destinazioni/danimarca/copenaghen' },
    { titolo: 'Stoccolma', path: '/destinazioni/svezia/stoccolma' },
    { titolo: 'Oslo', path: '/destinazioni/norvegia/oslo' },
    { titolo: 'Vasamuseet', path: '/esperienze/svezia/vasamuseet-stoccolma' },
    { titolo: 'Fram e Kon-Tiki a Bygdøy', path: '/esperienze/norvegia/bygdoy-musei-fram-kontiki' },
  ],
  nonVerificato: [
    'Treni diretti SJ Copenaghen-Stoccolma a dicembre 2026: le fonti dicono sospesi fino all\'autunno 2026, non ho trovato conferma della ripresa; tempi e prezzi del Stoccolma-Oslo nel 2027',
    'Date della stagione di Natale 2026 di Tivoli (13 novembre-3 gennaio): da fonti turistiche, il sito ufficiale mostra solo il calendario giorno per giorno',
    'Prezzi 2026 di ABBA The Museum, delle visite guidate e della torre dello Stadshuset: i siti ufficiali li mostrano solo in fase di acquisto',
    'Prezzi dei biglietti SL di Stoccolma e Ruter di Oslo: fonti non ufficiali discordanti',
    'Quali musei comprende l\'Oslo Pass 2026 (Fram, Kon-Tiki, MUNCH): l\'elenco è nell\'app ufficiale',
    'Prezzi delle uscite nell\'arcipelago e delle crociere sull\'Oslofjord: solo quelli annotati nel viaggio',
    'Orari e prezzi dell\'Astrup Fearnley e del Palazzo Reale di Stoccolma: dalle schede del sito, non ricontrollati',
    'Indirizzi dei pronto soccorso di Rigshospitalet e Södersjukhuset: noti, non ricontrollati sui siti degli ospedali',
    'Date del viaggio, hotel e ristoranti usati: non annotati',
  ],
  consultate: 'Consultate il 2 dicembre 2026. Prezzi, stagioni e orari dei treni cambiano spesso: prima di pagare, guarda sempre la fonte ufficiale.',
  fonti: [
    { id: 'vs-dk', titolo: 'Viaggiare Sicuri, scheda Danimarca (agg. 5/10/2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/DNK.json' },
    { id: 'vs-se', titolo: 'Viaggiare Sicuri, scheda Svezia (agg. 11/11/2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/SWE.json' },
    { id: 'vs-no', titolo: 'Viaggiare Sicuri, scheda Norvegia (agg. 18/8/2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/NOR.json' },
    { id: 'bce', titolo: 'Banca centrale europea, cambi di riferimento (2/12/2026)', url: 'https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml' },
    { id: 'tivoli', titolo: 'Tivoli, ingresso e Ride Pass', url: 'https://www.tivoli.dk/en/billetter-og-tivolikort/entre' },
    { id: 'tivoli-natale', titolo: 'VisitCopenhagen, Natale a Copenaghen con i bambini (date di Tivoli 2026)', url: 'https://www.visitcopenhagen.com/copenhagen/this-is-copenhagen/seasons/christmas-in-copenhagen-with-kids' },
    { id: 'vorfrelser', titolo: 'Vor Frelsers Kirke, la torre', url: 'https://www.vorfrelserskirke.dk/taarnet/' },
    { id: 'metro-cph', titolo: 'Metro di Copenaghen, biglietti', url: 'https://m.dk/en/travel-with-the-metro/tickets/' },
    { id: 'dot', titolo: 'DOT, chiusura dell\'app DOT Billetter', url: 'https://dinoffentligetransport.dk/en/changeapp' },
    { id: '1813', titolo: 'Region Hovedstaden, Medical Helpline 1813', url: 'https://www.regionh.dk/english/healthcare-services/emergency-medical-services/pages/medical-helpline-1813.aspx' },
    { id: 'seat61', titolo: 'Seat61, treni Copenaghen-Stoccolma (sospensione dei diretti X2000)', url: 'https://www.seat61.com/trains-and-routes/x2000.htm' },
    { id: 'sj-lavori', titolo: 'SJ, interruzioni programmate', url: 'https://www.sj.no/en/2026/06/12/upcoming-traffic-disruptions/' },
    { id: 'arlanda', titolo: 'Arlanda Express, biglietti e prezzi', url: 'https://www.arlandaexpress.com/tickets-prices' },
    { id: 'vasa', titolo: 'Vasamuseet, orari e prezzi 2026 (PDF)', url: 'https://www.vasamuseet.se/globalassets/vasamuseet/dokument/bransch/2026-info--priser/vasa-museum_2026_english_2.pdf' },
    { id: 'stadshuset', titolo: 'Stadshuset, biglietti', url: 'https://stadshuset.stockholm/en/tickets-to-city-hall/' },
    { id: '1177', titolo: '1177, la sanità nella regione di Stoccolma', url: 'https://www.1177.se/en/Stockholm/other-languages/other-languages/soka-vard/hitta-ratt-vard-nara-dig---andra-sprak---stockholms-lan/' },
    { id: 'munch', titolo: 'MUNCH, visita', url: 'https://www.munch.no/en/visit/' },
    { id: 'fram', titolo: 'Fram Museum, visita', url: 'https://frammuseum.no/visit/' },
    { id: 'kontiki', titolo: 'Kon-Tiki Museum, visita', url: 'https://www.kon-tiki.no/en/visit' },
    { id: 'vichinghi', titolo: 'Museum of the Viking Age, apertura rinviata al 2028', url: 'https://www.vikingtidsmuseet.no/english/' },
    { id: 'flytoget', titolo: 'Flytoget, biglietti', url: 'https://flytoget.no/en/tickets/' },
    { id: 'oslopass', titolo: 'Visit Oslo, prezzi dell\'Oslo Pass', url: 'https://www.visitoslo.com/en/activities-and-attractions/oslo-pass/prices/' },
    { id: 'legevakt', titolo: 'Comune di Oslo, pronto soccorso (Legevakten)', url: 'https://www.oslo.kommune.no/english/healthcare/emergency-room' },
    { id: 'osm', titolo: 'OpenStreetMap (coordinate)', url: 'https://www.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM su dati OpenStreetMap (distanze su strada)', url: 'https://router.project-osrm.org' },
  ],
}
