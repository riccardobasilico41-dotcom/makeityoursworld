import type { Guida } from './types'

/**
 * Guida PDF «Svizzera in van: le Alpi Bernesi da Interlaken al Cervino».
 * Il racconto viene da src/content/viaggi/52-svizzera-alpi-van.md e da
 * viaggi-dati/svizzera-alpi-van.ts. Il viaggio è modulare: le sette schede
 * «giorno» sono le sette zone dell'articolo, nello stesso ordine di `giorni`
 * in viaggi-dati (la pagina abbina la foto N alla zona N). Il viaggio l'ha
 * fatto Rick (confermato dall'autore): la prima persona si usa solo per i
 * ricordi che il markdown racconta (il giro dei laghi, della Jungfrau, dei passi
 * e di Zermatt); il resto è impersonale.
 *
 * Vignetta, dogana, pass, prezzi di impianti e numeri verificati sul web il
 * 2/12/2026 (UDSC, Viaggiare Sicuri, Swiss Travel System, gestori), con le fonti
 * in fondo. Distanze e tempi in auto: OSRM su OpenStreetMap, traffico libero.
 * Coordinate: OpenStreetMap, riprese dalle schede destinazione del sito.
 */

export const guidaSvizzeraAlpiVan: Guida = {
  slug: 'svizzera-alpi-van',
  tripSlug: 'svizzera-alpi-van',
  paese: 'Svizzera',
  titolo: 'Svizzera in van',
  sottotitolo: "L'Oberland bernese e il Vallese, da Interlaken al Cervino, in sette zone, da combinare in un weekend lungo o in una settimana. Vignetta, dogana, dove dormire in regola, pass e prezzi 2026.",
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    "Il nostro giro in van è stato tra Interlaken e i suoi due laghi, Lauterbrunnen, Grindelwald e la Jungfrau, poi i passi del Grimsel e della Furka fino a Zermatt, ai piedi del Cervino. Non è un itinerario a giorni fissi: in questa guida ogni scheda numerata è una zona, non un giorno di calendario.",
    "La Svizzera è tra i Paesi più cari d'Europa e per il van ha regole più severe dei vicini: vignetta annuale, campeggio libero vietato quasi ovunque, dogana vera al confine, negozi chiusi la domenica. Per questo le regole pratiche vengono prima delle zone, nella sezione «Prima di partire».",
    "Le due proposte dell'articolo restano valide. Weekend lungo di 3-4 giorni: laghi, Lauterbrunnen e Mürren, Grindelwald e il First, e il Jungfraujoch se c'è il quarto giorno. Settimana di 7 giorni: le stesse zone più lo Schilthorn, la strada dei passi e Zermatt. La mappa segue la settimana.",
    "Prezzi, aperture dei passi e regole di sosta cambiano ogni stagione e da un comune all'altro: prima di partire ricontrolla sui siti ufficiali elencati in fondo.",
  ],
  cosaInPiu: [
    'Sette schede di zona con chilometri e tempi di guida, impianti con prezzi 2026, coordinate e QR verso la pagina del sito',
    'Vignetta da 40 CHF (adesivo o e-vignette), cosa cambia sopra le 3,5 tonnellate, multa di 200 CHF',
    'Dogana: franchigia di 150 CHF in entrata in Svizzera, 300 € (430 € in aereo) al rientro in Italia',
    'Swiss Travel Pass o Half Fare Card: il conto su questo giro, con prezzi 2026',
    'Grimsel e Furka chiusi da fine ottobre: le alternative con i treni navetta del Lötschberg e della Furka',
    'Soccorso a pagamento, Rega, ospedali di Interlaken e Visp, consolati; frasario di tedesco svizzero',
  ],
  tappe: [
    { nome: 'Interlaken', gps: [46.68773, 7.86085], giorno: 'Z1', etichetta: 'sinistra' },
    { nome: 'Lauterbrunnen', gps: [46.58978, 7.90543], giorno: 'Z2', etichetta: 'sinistra' },
    { nome: 'Grindelwald · First', gps: [46.66033, 8.05301], giorno: 'Z3', etichetta: 'destra' },
    { nome: 'Jungfraujoch', gps: [46.5475, 7.985], giorno: 'Z4', etichetta: 'sotto' },
    { nome: 'Mürren · Schilthorn', gps: [46.5594, 7.8922], giorno: 'Z5', etichetta: 'sinistra' },
    { nome: 'Grimselpass', gps: [46.5615, 8.3377], giorno: 'Z6', etichetta: 'sopra' },
    { nome: 'Furkapass', gps: [46.5727, 8.4152], giorno: 'Z6', etichetta: 'destra' },
    { nome: 'Täsch', gps: [46.0705, 7.7786], giorno: 'Z7', etichetta: 'destra' },
    { nome: 'Zermatt', gps: [46.02457, 7.74813], giorno: 'Z7', etichetta: 'sinistra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Interlaken e i laghi di Thun e Brienz',
      paginaSito: '/destinazioni/svizzera/interlaken',
      racconto:
        "Interlaken sta tra i laghi, su una lingua di terra fra il Lago di Thun e il Lago di Brienz, tutti e due di un turchese lattiginoso per i sedimenti glaciali. È lo snodo della regione, con stazione, supermercati e noleggi, e la base più pratica per un van, con diversi campeggi a pochi chilometri. Grandi monumenti non ne ha: serve da punto di partenza verso le valli. Un giro sui battelli dei laghi, alcuni ancora a vapore, mostra le Alpi Bernesi dal basso per una frazione del prezzo di una funivia.",
      tratte: [{ da: 'Como', a: 'Interlaken', km: 216, minuti: 184, nelMioViaggio: "dipende dal valico: San Gottardo o Sempione" }],
      luoghi: [
        { nome: 'Höheweg e Höhematte', gps: [46.68773, 7.86085], nota: 'Il prato in centro, a 10 minuti a piedi da Interlaken Ost.', fonti: ['osm'] },
        { nome: 'Battelli sui laghi di Thun e Brienz (BLS)', web: 'bls.ch', biglietto: 'Circa 20-30 CHF a tratta; compresi nello Swiss Travel Pass', gps: [46.70559, 7.69144], fonti: ['dest-interlaken'] },
        { nome: 'Iseltwald', gps: [46.71046, 7.96346], biglietto: 'Pontile a pagamento, 5 CHF', fonti: ['dest-interlaken', 'osm'] },
        { nome: 'Schynige Platte', web: 'jungfrau.ch', biglietto: '68 CHF andata e ritorno', orari: 'Da metà giugno a fine ottobre', gps: [46.65226, 7.91117], nota: 'Cremagliera da Wilderswil.', fonti: ['dest-interlaken'] },
      ],
      mangiare: [],
      dormire: "Campeggi sui due laghi, per esempio TCS Camping Interlaken o TCS Bönigen sul Lago di Brienz (nomi del viaggio non annotati). Prenota in luglio e agosto.",
      nota: 'La spesa grossa si fa il sabato: la domenica i Coop e Migros di paese sono chiusi. Aperti i negozi nelle grandi stazioni, Interlaken compresa.',
      costiNoti: ['Piazzola van per due: circa 45-65 CHF a notte (listini 2026, più cari a luglio-agosto); offerte Stop & Go TCS in bassa stagione da circa 25 CHF'],
    },
    {
      numero: 2,
      titolo: 'Lauterbrunnen e la valle delle cascate',
      paginaSito: '/destinazioni/svizzera/lauterbrunnen',
      racconto:
        "Una gola glaciale a pareti verticali con settantadue cascate censite in dodici chilometri. La Staubbach cade per circa 300 metri quasi in centro paese. Da qui si sale a Mürren, Wengen e Gimmelwald, villaggi senza auto. Dentro la montagna le Trümmelbachfälle sono dieci cascate glaciali che si vedono da gallerie e ascensori scavati nella roccia: ci passa l'acqua di fusione del massiccio della Jungfrau.",
      tratte: [
        { da: 'Interlaken Ost', a: 'Lauterbrunnen', km: 13, minuti: 15, nelMioViaggio: 'circa 20 minuti' },
        { da: 'Lauterbrunnen', a: 'Stechelberg (Trümmelbach lungo la strada)', km: 6, minuti: 10 },
      ],
      luoghi: [
        { nome: 'Cascata dello Staubbach', gps: [46.58978, 7.90543], biglietto: 'Gratuito', fonti: ['osm'] },
        { nome: 'Trümmelbachfälle', web: 'truemmelbachfaelle.ch', biglietto: 'Adulti 18 CHF, ragazzi 6-15 anni 8 CHF; 10% di sconto con la Guest Card di Lauterbrunnen', orari: 'Da inizio aprile a inizio novembre; luglio-agosto 8.30-18, altri mesi 9-17', gps: [46.57001, 7.91321], fonti: ['truemmelbach', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Campeggi attrezzati sul fondovalle (per esempio Camping Jungfrau a Lauterbrunnen). Niente sosta notturna fuori dalle aree autorizzate.',
      nota: "Il comune di Lauterbrunnen vieta il campeggio fuori dalle aree autorizzate e dal 2019 ha messo multe da 200 CHF. Molti parcheggi della valle sono solo diurni.",
    },
    {
      numero: 3,
      titolo: 'Grindelwald e il First',
      paginaSito: '/destinazioni/svizzera/grindelwald',
      racconto:
        "Ai piedi della parete nord dell'Eiger, Grindelwald è il villaggio da cartolina della regione e la partenza della funivia per il First. Lassù il Cliff Walk, una passerella metallica a sbalzo sulla roccia, dà uno dei panorami più fotografati delle Alpi Bernesi senza fatica. Da qui parte anche il sentiero per il Bachalpsee, che con l'aria ferma riflette Eiger, Mönch e Jungfrau.",
      tratte: [{ da: 'Interlaken Ost', a: 'Grindelwald Terminal', km: 20, minuti: 23, nelMioViaggio: 'circa 20 minuti' }],
      luoghi: [
        { nome: 'Funivia del First e Cliff Walk', web: 'jungfrau.ch', biglietto: '72-76 CHF andata e ritorno secondo l\'articolo (prezzo 2026 non confermato); Cliff Walk incluso', gps: [46.66033, 8.05301], nota: 'First Flyer e altre attività si pagano a parte: Adventure Package 2026 da 58 CHF.', fonti: ['first-adventure'] },
        { nome: 'Bachalpsee', gps: [46.66958, 8.02095], nota: 'Dal First, 2-3 ore andata e ritorno; sentiero da giugno a ottobre.', fonti: ['dest-grindelwald'] },
        { nome: 'Grindelwald Terminal', gps: [46.624, 8.0209], nota: 'Parcheggio coperto e partenza dell\'Eiger Express per il Jungfraujoch.', fonti: ['dest-grindelwald'] },
      ],
      mangiare: [],
      dormire: 'Campeggi di Grindelwald o rientro alla base di Interlaken.',
    },
    {
      numero: 4,
      titolo: 'Jungfraujoch, il Top of Europe',
      paginaSito: '/destinazioni/svizzera/jungfraujoch',
      racconto:
        "La stazione ferroviaria più alta d'Europa, a 3.454 metri, su una linea a cremagliera scavata quasi tutta dentro l'Eiger e il Mönch tra il 1896 e il 1912. In cima il ghiacciaio dell'Aletsch, un palazzo di ghiaccio e, con il cielo limpido, una vista lunghissima. È il biglietto più caro del giro: va trattato come la giornata principale e preso con partenza presto, prima che le nuvole del pomeriggio coprano le cime.",
      tratte: [{ da: 'Interlaken Ost', a: 'Jungfraujoch (via Eiger Express)', km: 36, minuti: 90, mezzo: 'treno BOB, Eiger Express e Jungfraubahn', nelMioViaggio: 'circa 2h20 con i cambi (via Kleine Scheidegg)' }],
      luoghi: [
        {
          nome: 'Jungfraujoch',
          web: 'jungfrau.ch',
          biglietto: "Andata e ritorno da Interlaken Ost: in estate 2026 oltre 260 CHF più 10 CHF di posto riservato; circa la metà con la Half Fare Card",
          orari: "Tutto l'anno, con orari diversi tra estate e inverno",
          gps: [46.5475, 7.985],
          nota: "Dal 1° maggio al 31 ottobre il posto riservato (10 CHF) è obbligatorio tra Eigergletscher e Jungfraujoch. Good Morning Ticket scontato sui primi treni del mattino, dal 1/5 al 31/10. Il van si lascia al Grindelwald Terminal.",
          fonti: ['jungfrau', 'jungfrau-prezzi'],
        },
      ],
      mangiare: [],
      dormire: 'Base di Interlaken o Grindelwald.',
      nota: 'In quota fa freddo anche in agosto: giacca, guanti, occhiali da sole. Chi soffre l\'altitudine sale con calma.',
      costiNoti: ['Posto riservato 10 CHF (1/5-31/10)', 'Jungfraujoch Connecting Ticket per chi ha un pass: 63 CHF'],
    },
    {
      numero: 5,
      titolo: 'Mürren e lo Schilthorn',
      paginaSito: '/destinazioni/svizzera/muerren-schilthorn',
      racconto:
        "Mürren è uno dei villaggi senza auto sopra Lauterbrunnen, con una vista aperta su Eiger, Mönch e Jungfrau. Sopra il paese la funivia sale allo Schilthorn, dove il ristorante girevole Piz Gloria, noto per il film di James Bond «Al servizio segreto di Sua Maestà», gira a 360 gradi. Da Mürren parte la via ferrata per Gimmelwald, circa 2,2 km in discesa lungo la parete, con un ponte sospeso di 90 metri sopra la cascata del Mürrenbach.",
      tratte: [
        { da: 'Lauterbrunnen', a: 'Stechelberg (Schilthornbahn)', km: 6, minuti: 10 },
        { da: 'Stechelberg', a: 'Schilthorn', km: 7, minuti: 32, mezzo: 'funivia via Gimmelwald, Mürren e Birg' },
      ],
      luoghi: [
        { nome: 'Schilthorn e Piz Gloria', web: 'schilthorn.ch', biglietto: 'Andata e ritorno 115 CHF da Stechelberg, 91,40 CHF da Mürren; metà con la Half Fare Card (tariffe valide fino al 12/12/2026)', gps: [46.5572, 7.8353], fonti: ['schilthorn'] },
        { nome: 'Mürren', gps: [46.5594, 7.8922], biglietto: 'Funivia Stechelberg-Mürren 23,60 CHF andata e ritorno', nota: 'Tratta diretta ferma per la revisione annuale dal 30/11 all\'11/12/2026: si passa da Gimmelwald, con corse ogni 15 minuti.', fonti: ['schilthorn'] },
        { nome: 'Stechelberg', gps: [46.5555, 7.9014], nota: 'Parcheggio della funivia per il van.', fonti: ['osm'] },
        { nome: 'Via ferrata Mürren-Gimmelwald', nota: "Da giugno a fine ottobre, 2-3 ore, difficoltà K3-K4, kit omologato obbligatorio. La prima volta con una guida.", fonti: ['dest-muerren'] },
      ],
      mangiare: [],
      dormire: 'Campeggi di Lauterbrunnen o Stechelberg.',
    },
    {
      numero: 6,
      titolo: 'Grimselpass e Furkapass',
      paginaSito: '/destinazioni/svizzera/grimsel-furka',
      racconto:
        "La strada che porta dalle Alpi Bernesi al Vallese passa per il Grimselpass (2.164 m), tra laghi artificiali verde smeraldo e granito levigato, e porta sotto il Furkapass (2.429 m), noto per l'inseguimento di «Goldfinger» e affacciato sul ghiacciaio del Rodano. È la giornata di guida panoramica, con poche soste lunghe: qui il van serve ad attraversare le Alpi. Per Zermatt la Furka è una deviazione: da Gletsch si sale al Belvédère e si torna indietro, poi si scende la valle di Goms verso Briga e Visp.",
      tratte: [
        { da: 'Interlaken Ost', a: 'Grimselpass', km: 59, minuti: 61 },
        { da: 'Grimselpass', a: 'Furkapass (andata, via Gletsch)', km: 16, minuti: 17 },
        { da: 'Grimselpass', a: 'Täsch (via Gletsch, Briga, Visp)', km: 91, minuti: 99, nelMioViaggio: '2-3 ore con le soste' },
      ],
      luoghi: [
        { nome: 'Grimselpass', gps: [46.5615, 8.3377], orari: 'Chiuso d\'inverno. Nel 2026 ha riaperto il 29 maggio; d\'inverno vige anche lo stop notturno 18-8', nota: 'Nessun pedaggio.', fonti: ['passi-2026', 'osm'] },
        { nome: 'Furkapass', gps: [46.5727, 8.4152], orari: 'Chiuso d\'inverno; nel 2026 riaperto il 29 maggio e chiuso il 28 ottobre', nota: 'Quando è chiuso, le auto passano con il treno navetta Realp-Oberwald (Furka Autoverlad).', fonti: ['passi-2026', 'osm'] },
        { nome: 'Ghiacciaio del Rodano e Hotel Belvédère', gps: [46.5769, 8.388], nota: 'L\'albergo è chiuso da anni.', fonti: ['dest-grimsel'] },
        { nome: 'Gelmerbahn', web: 'grimselwelt.ch', biglietto: '40 CHF andata e ritorno', orari: 'Giugno, settembre, ottobre 9-16; luglio-agosto 8.36-16.48', gps: [46.6136, 8.3086], fonti: ['dest-grimsel'] },
      ],
      mangiare: [],
      dormire: 'Campeggi della valle di Goms o di Täsch; aree di sosta da controllare prima su TCS o Park4Night.',
      nota: "Con i passi chiusi, da Interlaken si va a Täsch con il treno navetta del Lötschberg (Kandersteg-Goppenstein): Interlaken-Kandersteg 44 km, Goppenstein-Täsch 50 km.",
      costiNoti: ['Treno navetta Lötschberg, camper fino a 5 t: 28 CHF lun-gio, 31 CHF ven-dom', 'Furka Autoverlad, camper fino a 3,5 t: 33 CHF a tratta (fonte ADAC)'],
    },
    {
      numero: 7,
      titolo: 'Zermatt e il Cervino',
      paginaSito: '/destinazioni/svizzera/zermatt',
      racconto:
        "Il punto più a sud del giro e l'unico dove il van non arriva: Zermatt è chiusa al traffico privato, si lascia il mezzo a Täsch, cinque chilometri prima, e si sale con il treno navetta ogni venti minuti. Il Cervino, 4.478 metri, si vede dal centro del paese e da molti punti panoramici, Gornergrat in testa, con la sua cremagliera all'aperto. Rispetto al resto del giro è un'aggiunta pesante di guida, per questo sta solo nella proposta da sette giorni.",
      tratte: [
        { da: 'Täsch (Matterhorn Terminal)', a: 'Zermatt', km: 5, minuti: 12, mezzo: 'treno navetta, ogni 20 minuti' },
        { da: 'Täsch', a: 'Domodossola (rientro via Sempione)', km: 101, minuti: 107 },
      ],
      luoghi: [
        { nome: 'Matterhorn Terminal Täsch', web: 'zermatt.swiss', gps: [46.0705, 7.7786], nota: "Circa 2.100 posti coperti; ticket online o in cassa. Tariffa 2026 non confermata: l'articolo indica da 17 CHF al giorno. Alternativa scoperta: parcheggio Matterhorn-Inn 10 CHF/24 ore.", fonti: ['taesch'] },
        { nome: 'Gornergrat', web: 'gornergratbahn.ch', biglietto: 'Andata e ritorno 132 CHF da maggio a ottobre 2026, 102 CHF da novembre ad aprile; metà con Half Fare Card o Swiss Travel Pass', gps: [45.98331, 7.78463], fonti: ['dest-zermatt'] },
        { nome: 'Villaggio di Zermatt', gps: [46.02457, 7.74813], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Campeggio a Täsch o rientro verso il Vallese.',
      nota: 'Anche Mürren e Wengen, come Zermatt, non si raggiungono in auto.',
    },
  ],
  mappa: {
    percorso: ['Interlaken', 'Lauterbrunnen', 'Mürren', 'Jungfraujoch', 'Grindelwald', 'Grimselpass', 'Furkapass', 'Täsch', 'Zermatt'],
    legenda: 'Linea piena: la proposta da 7 giorni. Il Jungfraujoch e Mürren si raggiungono in treno o funivia; a Zermatt solo in treno da Täsch.',
    notaTempi: 'Tempi in auto stimati senza traffico (OSRM su OpenStreetMap). Treni e funivie: tempi dei gestori. In luglio e agosto le strade dei passi e i parcheggi delle valli allungano parecchio.',
    notaTempiFonti: ['osrm'],
    scalaKm: 20,
  },
  pass: {
    nome: 'Swiss Travel Pass · Half Fare Card',
    titolo: 'Swiss Travel Pass o Half Fare Card?',
    occhiello: 'Prezzi 2026 per adulti, seconda classe',
    regola:
      "Chi gira in van usa poco treni e bus: lo Swiss Travel Pass (3 giorni 254 CHF, 4 giorni 309, 8 giorni 439) conviene di rado. La Swiss Half Fare Card (150 CHF, un mese) dimezza invece funivie e treni di montagna, Schilthorn e Gornergrat compresi, e abbassa molto il Jungfraujoch. Il Good Morning Ticket del Jungfraujoch non si somma con le carte di sconto.",
    scenari: [
      { situazione: 'Weekend di 3 giorni, nessun impianto caro', scelta: 'Niente pass: biglietti singoli' },
      { situazione: 'Settimana con Jungfraujoch, Schilthorn e Gornergrat', scelta: 'Half Fare Card' },
      { situazione: 'Senza van, tutto in treno', scelta: 'Swiss Travel Pass, più il Connecting Ticket per il Jungfraujoch (63 CHF)' },
    ],
    calcoloTitolo: 'Il conto della settimana, a persona (CHF)',
    calcolo: [
      { voce: 'Jungfraujoch A/R da Interlaken Ost, con posto', senzaPass: 271, conPass: 141 },
      { voce: 'Schilthorn A/R da Stechelberg', senzaPass: 115, conPass: 58 },
      { voce: 'Gornergrat A/R (estate)', senzaPass: 132, conPass: 66 },
      { voce: 'Swiss Half Fare Card', senzaPass: 0, conPass: 150 },
    ],
    esito: 'Con i tre impianti principali la Half Fare Card fa risparmiare circa 100 CHF a testa. Con un solo impianto caro non si ripaga.',
    fonti: ['stp-prezzi', 'schilthorn', 'jungfrau-prezzi', 'dest-zermatt'],
  },
  primaDiPartire: [
    {
      titolo: 'Documenti e confine',
      righe: [
        { voce: 'Documento', valore: "Carta d'identità valida per l'espatrio o passaporto. Non vale la CIE scaduta con proroga su un foglio separato. Nessun visto: la Svizzera è nello spazio Schengen.", fonti: ['vs-che'] },
        { voce: 'Dogana in entrata', valore: "La Svizzera non è nell'unione doganale UE. Franchigia di valore 150 CHF a persona e al giorno: oltre, l'IVA si paga sull'intero valore, e un singolo bene sopra 150 CHF paga sempre. Le scorte di cibo contano nel totale; per carne, alcol e tabacco valgono anche limiti di quantità.", fonti: ['bazg-franchigia'] },
        { voce: 'Rientro in Italia', valore: 'Franchigia UE per gli acquisti in Svizzera: 300 € a persona via terra, 430 € in aereo, 150 € sotto i 15 anni. Oltre la soglia si paga sull\'intero valore.', fonti: ['adm'] },
        { voce: 'Contanti', valore: 'Oltre 10.000 € vanno dichiarati, in entrata e in uscita.', fonti: ['vs-che'] },
      ],
    },
    {
      titolo: 'Il van in Svizzera',
      righe: [
        { voce: 'Vignetta', valore: "40 CHF, obbligatoria su autostrade e semiautostrade, valida 14 mesi (la 2027 dal 1/12/2026 al 31/1/2028). Adesivo alle dogane, alla posta, nei distributori e all'ACI di Como, oppure e-vignette legata alla targa solo su via.admin.ch. Senza: 200 CHF di multa più la vignetta.", fonti: ['vignetta', 'vs-che'] },
        { voce: 'Sopra 3,5 t', valore: 'I camper oltre 3,5 tonnellate non usano la vignetta: pagano la tassa forfettaria sul traffico pesante (TTPCP).', fonti: ['vs-che'] },
        { voce: 'Campeggio libero', valore: "Le regole sono cantonali e comunali. Dormire dentro il van in un parcheggio senza divieti è spesso tollerato per una notte, ma tavolino e sedie fuori no. A Lauterbrunnen il campeggio fuori dalle aree autorizzate è vietato, multa 200 CHF.", fonti: ['tcs-wild', 'lauterbrunnen'] },
        { voce: 'Dove dormire', valore: 'Oltre 400 campeggi e più di 200 aree di sosta camper; si trovano sul portale TCS e su Park4Night. Scegli la notte prima di arrivare.' },
        { voce: 'Codice', valore: 'Alcol 0,5 g/l (0,1 per i neopatentati). Luci accese anche di giorno e anabbaglianti in galleria. Triangolo a portata di mano, non nel bagagliaio. Le multe non pagate possono diventare detenzione al rientro.', fonti: ['vs-che'] },
        { voce: 'Senza auto', valore: 'Zermatt, Mürren e Wengen non si raggiungono in auto.', fonti: ['vs-che'] },
      ],
    },
    {
      titolo: 'Orari e stagioni',
      righe: [
        { voce: 'Domenica', valore: 'Negozi chiusi per legge, salvo quelli delle grandi stazioni, degli aeroporti e di alcune aree di servizio. Nei paesi chiusura verso le 18.30-19 e pausa a pranzo.' },
        { voce: 'Passi', valore: 'Grimsel, Furka e Susten chiudono tra fine ottobre e inizio novembre e riaprono tra fine maggio e giugno: nel 2026 Grimsel e Furka hanno riaperto il 29 maggio, Furka e Susten hanno chiuso il 28 ottobre. Stato in tempo reale sul sito del TCS.', fonti: ['passi-2026'] },
        { voce: 'Impianti', valore: 'Stagioni precise: Schynige Platte da metà giugno a fine ottobre, Trümmelbach da aprile a inizio novembre, revisioni delle funivie in primavera e autunno.', fonti: ['dest-interlaken', 'truemmelbach', 'schilthorn'] },
        { voce: 'Clima', valore: 'Da giugno a settembre; luglio e agosto i mesi più sicuri per i passi. Temporali frequenti al pomeriggio: le salite in quota si fanno al mattino.' },
      ],
    },
    {
      titolo: 'Soldi, telefono, corrente',
      righe: [
        { voce: 'Valuta', valore: 'Franco svizzero. Il 2/12/2026 1 € valeva 0,9223 CHF (BCE). Carte e contactless quasi ovunque; tieni qualche franco per aree di sosta e casse dei parcheggi di montagna.', fonti: ['cambio', 'vs-che'] },
        { voce: 'Carburante', valore: 'Tra i più cari d\'Europa: fai il pieno in Italia prima del confine.' },
        { voce: 'Telefono', valore: 'Svizzera fuori dal roaming UE: controlla l\'opzione del tuo operatore o compra una eSIM. Prefisso +41; per l\'Italia 0039.', fonti: ['vs-che'] },
        { voce: 'Corrente', valore: '230 V, prese di tipo J: la spina italiana piccola a due poli entra, la Schuko spesso no. Porta un adattatore, anche per la colonnina del campeggio.' },
        { voce: 'Fuso', valore: 'Stessa ora dell\'Italia; ora legale dall\'ultima domenica di marzo all\'ultima di ottobre.', fonti: ['vs-che'] },
        { voce: 'Mance', valore: 'Non obbligatorie: si arrotonda o si lascia circa il 10%.' },
      ],
    },
    {
      titolo: 'Salute e montagna',
      righe: [
        { voce: 'TEAM', valore: "Vale, ma con franchigia, ticket di pronto soccorso e quota giornaliera di ricovero; il trasporto in ambulanza o elicottero è coperto al 50% solo se salvavita. Spesso si paga e si chiede il rimborso all'ASL.", fonti: ['vs-che'] },
        { voce: 'Assicurazione', valore: 'Indispensabile, con ricerca e soccorso: in Svizzera il soccorso in montagna è fatto da enti privati (Rega, Air Zermatt, Air-Glaciers, Soccorso Alpino) e può costare fino a 5.000 CHF l\'ora.', fonti: ['vs-che'] },
        { voce: 'Rega', valore: 'Sostenitore da 40 CHF l\'anno: Rega può condonare in tutto o in parte i costi dei suoi interventi in Svizzera, a sua discrezione e senza obbligo.', fonti: ['rega'] },
        { voce: 'Zecche', valore: 'Nei boschi fino a circa 1.000 metri.', fonti: ['vs-che'] },
        { voce: 'Meteo e valanghe', valore: 'MeteoSvizzera e, fuori stagione, il bollettino White Risk.', fonti: ['vs-che'] },
      ],
    },
    {
      titolo: 'Galateo e varianti',
      righe: [
        { voce: 'Saluto', valore: '«Grüezi» entrando nei negozi e incrociando gente sui sentieri.' },
        { voce: 'Silenzio', valore: 'Nei campeggi e nei paesi il silenzio la sera e la domenica si rispetta: niente generatori o musica.' },
        { voce: 'Arrivo in aereo', valore: 'Da Zurigo treno per Interlaken Ost in circa 2 ore con cambio a Berna (in auto 132 km, 1h50). Da Ginevra circa 3 ore di treno.', fonti: ['osrm'] },
        { voce: 'Passi chiusi', valore: 'Treno navetta Kandersteg-Goppenstein (Lötschberg) tutto l\'anno; Furka Autoverlad Realp-Oberwald.', fonti: ['bls', 'furka'] },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Numero unico europeo', valore: '112', fonti: ['vs-che'] },
      { voce: 'Polizia', valore: '117', fonti: ['vs-che'] },
      { voce: 'Ambulanza', valore: '144', fonti: ['vs-che'] },
      { voce: 'Vigili del fuoco', valore: '118', fonti: ['vs-che'] },
      { voce: 'Soccorso stradale', valore: '140 (in autostrada usa le colonnine SOS)', fonti: ['vs-che'] },
      { voce: 'Rega, soccorso aereo', valore: '1414 · dall\'estero +41 333 333 333', fonti: ['rega', 'vs-che'] },
      { voce: 'Air-Glaciers (Vallese)', valore: '1415', fonti: ['vs-che'] },
      { voce: 'Stato delle strade, TCS', valore: '+41 22 417 24 24 (24 ore, anche in italiano)', fonti: ['vs-che'] },
    ],
    ambasciata: [
      { nome: 'Ambasciata d\'Italia a Berna, Cancelleria consolare', cosa: 'Passaporti, documenti persi, assistenza (Canton Berna, Interlaken compresa)', indirizzo: 'Willadingweg 23, 3006 Berna', telefono: '+41 31 390 10 10 · emergenze +41 79 670 79 31 · berna.consolare@esteri.it', web: 'ambberna.esteri.it', stato: 'ufficiale', avviso: 'La competenza per cantone è sul sito dell\'Ambasciata.', fonti: ['vs-che'] },
      { nome: 'Consolato Generale d\'Italia a Ginevra', cosa: 'Svizzera romanda; verifica sul sito la competenza per il Vallese (Zermatt)', indirizzo: 'Rue Charles Galland 14, 1206 Ginevra', telefono: '+41 22 839 67 44 · emergenze +41 79 325 39 78 · consolato.ginevra@esteri.it', web: 'consginevra.esteri.it', stato: 'ufficiale', fonti: ['vs-che'] },
      { nome: 'Ambasciata d\'Italia a Berna', cosa: 'Centralino', indirizzo: 'Elfenstrasse 14, 3006 Berna', telefono: '+41 31 350 07 77 · ambasciata.berna@esteri.it', web: 'ambberna.esteri.it', stato: 'ufficiale', fonti: ['vs-che'] },
    ],
    ospedali: [
      { nome: 'Spital Interlaken (Spitäler fmi)', cosa: 'Interlaken e valli della Jungfrau, pronto soccorso', indirizzo: 'Weissenaustrasse 27, 3800 Unterseen', telefono: '+41 33 826 26 26', stato: 'ufficiale', avviso: 'Numero da elenchi sanitari, non dal sito dell\'ospedale.', fonti: ['spital-interlaken'] },
      { nome: 'Spital Wallis, Spital Visp', cosa: 'Alto Vallese: Zermatt, Täsch, valle di Goms', indirizzo: 'Pflanzettastrasse 8, 3930 Visp', telefono: '+41 27 604 33 33', stato: 'ufficiale', avviso: 'Numero da elenchi sanitari; per le emergenze 144.', fonti: ['spital-visp'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Strada e van',
      voci: [
        { nome: 'UDSC, vignetta elettronica', cosa: 'Unico sito ufficiale per la e-vignette: diffida dei siti che chiedono di più', web: 'via.admin.ch', stato: 'ufficiale', fonti: ['vignetta'] },
        { nome: 'Touring Club Suisse (TCS)', cosa: 'Stato dei passi, campeggi TCS, informazioni stradali', telefono: '+41 22 417 27 27', web: 'tcs.ch', stato: 'ufficiale', fonti: ['vs-che'] },
        { nome: 'BLS Autoverlad Lötschberg', cosa: 'Treno navetta Kandersteg-Goppenstein', web: 'bls.ch', stato: 'ufficiale', fonti: ['bls'] },
        { nome: 'Matterhorn Gotthard Bahn', cosa: 'Navetta Täsch-Zermatt e Furka Autoverlad; prenotazione Furka +41 27 927 76 76 (Realp), +41 27 927 76 66 (Oberwald)', web: 'matterhorngotthardbahn.ch', stato: 'ufficiale', fonti: ['furka'] },
      ],
    },
    {
      gruppo: 'Impianti',
      voci: [
        { nome: 'Jungfraubahnen', cosa: 'Jungfraujoch, First, Schynige Platte', web: 'jungfrau.ch', stato: 'non-provato', fonti: ['jungfrau'] },
        { nome: 'Schilthornbahn', cosa: 'Stechelberg-Mürren-Schilthorn', telefono: '+41 33 826 00 07', web: 'schilthorn.ch', stato: 'non-provato', fonti: ['schilthorn'] },
        { nome: 'Gornergrat Bahn', cosa: 'Zermatt-Gornergrat', web: 'gornergratbahn.ch', stato: 'non-provato', fonti: ['dest-zermatt'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Vignetta autostradale', costo: '40 CHF', nota: 'una volta per tutto l\'anno' },
      { voce: 'Carburante', nota: 'benzina e diesel oltre i 2 CHF al litro secondo l\'articolo' },
      { voce: 'Campeggio, van e due persone', costo: '45-65 CHF a notte', nota: 'secondo zona e stagione' },
      { voce: 'Jungfraujoch A/R da Interlaken Ost', costo: 'oltre 260 CHF + 10 di posto', nota: 'estate 2026' },
      { voce: 'Schilthorn A/R da Stechelberg', costo: '115 CHF' },
      { voce: 'First A/R', costo: '72-76 CHF', nota: 'dall\'articolo, non confermato' },
      { voce: 'Trümmelbachfälle', costo: '18 CHF' },
      { voce: 'Gornergrat A/R', costo: '132 CHF', nota: 'estate 2026' },
      { voce: 'Parcheggio a Täsch', nota: 'per giorno; tariffa 2026 da verificare' },
      { voce: 'Swiss Half Fare Card (facoltativa)', costo: '150 CHF' },
    ],
    nota: 'Per due persone in van, con carburante, campeggi, parcheggi, spesa e un paio di salite in quota, l\'articolo stima almeno 150-200 CHF al giorno, vignetta esclusa. Un pasto semplice al ristorante raramente costa meno di 25-30 CHF a testa.',
    cambio: 'Cambio di riferimento: 1 € = 0,9223 CHF (BCE, 2/12/2026). 100 CHF sono circa 108 €.',
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documenti e soldi', voci: ["Carta d'identità valida per l'espatrio o passaporto", 'Libretto e assicurazione del van (delega se non è tuo)', 'Vignetta o e-vignette registrata', 'Tessera sanitaria (TEAM) e polizza con soccorso in montagna', 'Carta di credito e qualche franco in contanti', 'Questa guida stampata'] },
    { gruppo: 'Nel van', voci: ['Triangolo a portata di mano', 'Adattatore tipo J e prolunga per la colonnina', 'Cassetta WC chimica (molte aree la richiedono)', 'Scorta di cibo per la domenica, entro la franchigia', 'App TCS e Park4Night con le soste salvate'] },
    { gruppo: 'In quota', voci: ['Giacca calda e impermeabile anche in agosto', 'Guanti e berretto per il Jungfraujoch', 'Occhiali da sole e crema alta', 'Scarpe da trekking', 'Kit da ferrata omologato se fai Mürren-Gimmelwald'] },
  ],
  lingua: {
    nome: 'Tedesco (e svizzero tedesco), con la pronuncia',
    pronuncia: "Nelle Alpi Bernesi e a Zermatt si scrive in tedesco standard e si parla svizzero tedesco; nelle zone turistiche l'inglese funziona. Pronuncia all'italiana: «ü» come la «u» francese, «ö» tra «e» e «o», «sc» davanti a vocale come in «scena», «ch» aspirata come in «Bach».",
  },
  frasario: [
    {
      gruppo: 'Saluti e cortesia',
      frasi: [
        { it: 'Buongiorno (svizzero)', loc: 'grǜ-e-tsi', scritto: 'Grüezi', nota: 'a più persone: Grüezi mitenand' },
        { it: 'Arrivederci', loc: 'uf vì-der-luege', scritto: 'Uf Wiederluege', nota: 'tedesco standard: Auf Wiedersehen' },
        { it: 'Grazie', loc: 'mer-sì / dàn-ke', scritto: 'Merci / Danke' },
        { it: 'Per favore · Prego', loc: 'bìt-te', scritto: 'Bitte' },
        { it: 'Mi scusi', loc: 'ent-sciùl-di-gung', scritto: 'Entschuldigung' },
        { it: 'Sì · No', loc: 'ja · nain', scritto: 'Ja · Nein' },
        { it: 'Parla inglese / italiano?', loc: 'sprè-chen zi ènglisc / ita-liè-nisc?', scritto: 'Sprechen Sie Englisch / Italienisch?' },
      ],
    },
    {
      gruppo: 'Van e strada',
      frasi: [
        { it: 'Posso dormire qui con il camper?', loc: 'darf iç hir mit dem vò-nmo-bil ü-ber-nàç-ten?', scritto: 'Darf ich hier mit dem Wohnmobil übernachten?' },
        { it: 'Area di sosta camper', loc: 'vòn-mo-bil-sctel-plats', scritto: 'Wohnmobilstellplatz' },
        { it: 'Campeggio · piazzola', loc: 'kèm-ping · sctel-plats', scritto: 'Camping · Stellplatz' },
        { it: 'Divieto di campeggio', loc: 'kèm-ping-fer-bot', scritto: 'Campingverbot' },
        { it: 'Passo chiuso', loc: 'pas ge-spèrt', scritto: 'Pass gesperrt' },
        { it: 'Il pieno, per favore', loc: 'fol-tàn-ken, bìt-te', scritto: 'Volltanken, bitte' },
        { it: 'Scarico acque nere', loc: 'ent-zòr-gung', scritto: 'Entsorgung' },
      ],
    },
    {
      gruppo: 'Comprare e mangiare',
      frasi: [
        { it: 'Quanto costa?', loc: 'vi fìl kòs-tet das?', scritto: 'Wie viel kostet das?' },
        { it: 'Posso pagare con la carta?', loc: 'kan iç mit kàr-te tsà-len?', scritto: 'Kann ich mit Karte zahlen?' },
        { it: 'Il conto, per favore', loc: 'tsà-len, bìt-te', scritto: 'Zahlen, bitte' },
        { it: 'Acqua del rubinetto', loc: 'lai-tungs-vas-ser', scritto: 'Leitungswasser' },
        { it: 'Aperto · Chiuso', loc: 'ge-öf-net · ge-sclòs-sen', scritto: 'Geöffnet · Geschlossen' },
      ],
    },
    {
      gruppo: 'Emergenze',
      frasi: [
        { it: 'Aiuto!', loc: 'hìl-fe!', scritto: 'Hilfe!' },
        { it: 'Chiamate un\'ambulanza', loc: 'ru-fen zi ai-nen krànken-va-gen', scritto: 'Rufen Sie einen Krankenwagen' },
        { it: 'Ospedale · Farmacia', loc: 'scpi-tàl · a-po-tè-ke', scritto: 'Spital · Apotheke' },
        { it: 'Mi sono fatto male', loc: 'iç hab miç fer-lètst', scritto: 'Ich habe mich verletzt' },
        { it: 'Ho bisogno di un medico', loc: 'iç brau-çe ai-nen àrtst', scritto: 'Ich brauche einen Arzt' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'ains', scritto: 'eins' },
    { it: '2', loc: 'tsvai', scritto: 'zwei' },
    { it: '3', loc: 'drai', scritto: 'drei' },
    { it: '4', loc: 'fir', scritto: 'vier' },
    { it: '5', loc: 'fünf', scritto: 'fünf' },
    { it: '6', loc: 'zeks', scritto: 'sechs' },
    { it: '7', loc: 'zì-ben', scritto: 'sieben' },
    { it: '8', loc: 'aht', scritto: 'acht' },
    { it: '9', loc: 'noin', scritto: 'neun' },
    { it: '10', loc: 'tsen', scritto: 'zehn' },
    { it: '20', loc: 'tsvàn-tsiç', scritto: 'zwanzig' },
    { it: '100', loc: 'hùn-dert', scritto: 'hundert' },
  ],
  pagineSito: [
    { titolo: 'Il viaggio: Svizzera in van', path: '/viaggi/svizzera-alpi-van' },
    { titolo: 'Interlaken e i laghi', path: '/destinazioni/svizzera/interlaken' },
    { titolo: 'Lauterbrunnen', path: '/destinazioni/svizzera/lauterbrunnen' },
    { titolo: 'Jungfraujoch', path: '/destinazioni/svizzera/jungfraujoch' },
    { titolo: 'Zermatt e il Cervino', path: '/destinazioni/svizzera/zermatt' },
    { titolo: 'Via ferrata Mürren-Gimmelwald', path: '/esperienze/svizzera/via-ferrata-muerren-gimmelwald' },
  ],
  nonVerificato: [
    'Prezzo ufficiale 2026 del Jungfraujoch da Interlaken Ost: le cifre (261,20 CHF + 10 di posto; 130,60 + 10 con Half Fare) vengono da siti non ufficiali; il calcolatore di jungfrau.ch non è leggibile in automatico',
    'Percentuale del Good Morning Ticket (15% sulla pagina ufficiale, 20% su siti terzi)',
    'Prezzo 2026 della funivia del First',
    'Tariffa giornaliera 2026 del Matterhorn Terminal Täsch e prezzo della navetta per Zermatt',
    'Prezzi 2026 dei campeggi per van e due persone (listini trovati solo su portali non ufficiali, 45-66 CHF)',
    'Regolamento comunale attuale di Lauterbrunnen sulla sosta notturna (multa da 200 CHF annunciata nel 2019)',
    'Multe per campeggio abusivo fino a 2.000 CHF nel Canton Berna (cifra dell\'articolo)',
    'Prezzi del carburante a dicembre 2026',
    'Competenza consolare esatta per il Vallese',
    'Coordinate del Matterhorn Terminal di Täsch: punto indicativo sulla mappa OpenStreetMap',
    'Date di riapertura dei passi per il 2027',
  ],
  consultate: 'Consultate il 2 dicembre 2026. Prezzi, passi e regole di sosta cambiano ogni stagione: prima di pagare guarda sempre la fonte ufficiale.',
  fonti: [
    { id: 'vs-che', titolo: 'Viaggiare Sicuri, scheda Svizzera (agg. 19/8/2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/CHE.json' },
    { id: 'vignetta', titolo: 'UDSC, contrassegno autostradale: due tipi', url: 'https://www.bazg.admin.ch/it/contrassegno-autostrade-svizzere-due-tipi' },
    { id: 'bazg-franchigia', titolo: 'UDSC, franchigia di valore di 150 franchi', url: 'https://www.bazg.admin.ch/it/imposta-sul-valore-aggiunto-limite-di-franchigia-secondo-il-valore-di-150-franchi' },
    { id: 'adm', titolo: 'Agenzia Dogane e Monopoli, Carta doganale del viaggiatore', url: 'https://www.adm.gov.it/portale/carta-doganale-viaggiatore' },
    { id: 'cambio', titolo: 'Frankfurter (dati BCE), EUR/CHF 2/12/2026', url: 'https://api.frankfurter.dev/v1/2026-12-02?from=EUR&to=CHF' },
    { id: 'stp-prezzi', titolo: 'Swiss Travel System (rivenditore ufficiale), prezzi 2026', url: 'https://www.swiss-pass.ch/swiss-travel-pass/' },
    { id: 'jungfrau', titolo: 'Jungfraubahnen, Jungfraujoch Top of Europe', url: 'https://www.jungfrau.ch/en-gb/jungfraujoch-top-of-europe/' },
    { id: 'jungfrau-prezzi', titolo: 'Peak by Rail, prezzi Jungfraujoch 2026 (non ufficiale)', url: 'https://peakbyrail.com/en/jungfraujoch-prices/' },
    { id: 'first-adventure', titolo: 'Jungfraubahnen, First Adventure Package', url: 'https://www.jungfrau.ch/en-gb/grindelwaldfirst/adventure-package/' },
    { id: 'schilthorn', titolo: 'Schilthornbahn, orari e tariffe', url: 'https://schilthorn.ch/de/Infos/Fahrplan__und__Tarife' },
    { id: 'truemmelbach', titolo: 'Jungfrau Region, Trümmelbachfälle', url: 'https://jungfrauregion.swiss/en/summer/see-and-do/excursions/trip-destinations/truemmelbach-waterfalls' },
    { id: 'taesch', titolo: 'Zermatt Tourismus, parcheggi a Täsch', url: 'https://www.zermatt.swiss/planen-buchen/anreise/parkplaetze-taesch' },
    { id: 'passi-2026', titolo: 'Plattform J, chiusura di Furka e Susten (3/11/2026)', url: 'https://www.plattformj.ch/artikel/248174/' },
    { id: 'bls', titolo: 'BLS, Autoverlad Kandersteg-Goppenstein, prezzi', url: 'https://www.bls.ch/de/fahren/autoverlad/tickets/tickets-pkw-kandersteg-goppenstein' },
    { id: 'furka', titolo: 'Matterhorn Gotthard Bahn, Autoverlad Furka', url: 'https://www.matterhorngotthardbahn.ch/en/stories/autoverlad-furka' },
    { id: 'tcs-wild', titolo: 'TCS, campeggio libero in Svizzera', url: 'https://www.tcs.ch/de/camping-reisen/camping-insider/ratgeber/reisevorbereitung/wild-campen-in-der-schweiz.php' },
    { id: 'lauterbrunnen', titolo: 'Plattform J, divieto di campeggio nella valle di Lauterbrunnen (2019)', url: 'https://www.plattformj.ch/artikel/176893/' },
    { id: 'rega', titolo: 'Rega, regolamento dei sostenitori', url: 'https://www.rega.ch/fileadmin/seiteninhalt/3_Rega-Goenner/1_Goenner_werden/Rega_Goennerbestimmungen_2022_IT.pdf' },
    { id: 'spital-interlaken', titolo: 'Comparis, Spital Interlaken', url: 'https://www.comparis.ch/gesundheit/arzt/kanton-bern/unterseen/institution/spitaeler-fmi-ag-spital-interlaken/3eb497f3-c89d-4533-9ecf-5f5125f180cb' },
    { id: 'spital-visp', titolo: 'OneDoc, Spital Wallis Visp', url: 'https://www.onedoc.ch/en/hospital/visp/e0qn/spital-wallis-notfallstation' },
    { id: 'dest-interlaken', titolo: 'Make It Yours World, scheda Interlaken (fonti dei gestori)', url: 'https://www.jungfrau.ch/en-gb/schynige-platte/' },
    { id: 'dest-grindelwald', titolo: 'Jungfraubahnen, Grindelwald-First', url: 'https://www.jungfrau.ch/en-gb/grindelwaldfirst/' },
    { id: 'dest-muerren', titolo: 'Schilthornbahn, Mürren e via ferrata', url: 'https://schilthorn.ch/' },
    { id: 'dest-grimsel', titolo: 'Grimselwelt, Gelmerbahn', url: 'https://www.grimselwelt.ch/en/railways/gelmerbahn/' },
    { id: 'dest-zermatt', titolo: 'Gornergrat Bahn', url: 'https://www.gornergratbahn.ch/' },
    { id: 'osm', titolo: 'OpenStreetMap (coordinate dei luoghi)', url: 'https://www.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM su dati OpenStreetMap (distanze e tempi, traffico libero)', url: 'https://router.project-osrm.org' },
  ],
}
