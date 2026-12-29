import type { Consiglio } from './tipi'

/*
 * Note di redazione (non visibili), verifica dicembre 2026 (22/12/2026).
 *
 * Esperienze in prima persona: solo quelle di Rick (appunti e viaggi messico-beach-life,
 * messico-yucatan-completo, messico-island-hopping, scheda esperienza 'cenote-yucatan').
 *
 * Fonti dei fatti non personali:
 * - Anillo de Cenotes, riserva statale geoidrologica, bordo del cratere di Chicxulub:
 *   Ramsar https://rsis.ramsar.org/ris/2043 ; Diario Oficial de Yucatán, decreto 117/2013 e
 *   decreto 88/2025 https://www.yucatan.gob.mx/docs/diario_oficial/diarios/2025/2025-09-19_2.pdf
 * - Cenote sacri per i Maya, Cenote Sagrado di Chichén Itzá (offerte, niente bagno), Ik Kil
 *   profondo circa 26 m tra Chichén Itzá e Valladolid, Zací a poche centinaia di metri dalla
 *   piazza con sentiero sotto le stalattiti, Dzitnup a circa 7 km da Valladolid, Cuzamá con
 *   carretti a cavallo sui binari e i tre cenote Chelentún, Chansinic'che, Bolonchoojol,
 *   auto da chiudere nei parcheggi isolati: https://en.wikivoyage.org/wiki/Cenotes_of_the_Yucat%C3%A1n
 * - Cuzamá, carretti (trucks) dell'epoca del henequén: The Yucatán Times 2016,
 *   https://theyucatantimes.com/2016/02/los-trucks-de-cuzama-jewels-in-the-rough-for-yucatan-tourism ;
 *   Mexico News Daily https://mexiconewsdaily.com/travel/best-cenotes-near-merida/
 * - Homún e Santa Bárbara (tre cenote, giro in bici o carrello): Visit México
 *   https://visitmexico.com/en/destino/17838/homun ; México Desconocido
 *   https://www.mexicodesconocido.com.mx/cenotes-de-homun-yucatan-cuzama.html
 * - Suytun semiaperto con la piattaforma di pietra e il fascio di luce; X'Keken e Samulá
 *   (Dzitnup) in grotta, Samulá con radici dal soffitto crollato: México Desconocido
 *   https://www.mexicodesconocido.com.mx/ruta-de-los-cenotes-de-valladolid-suytun.html ;
 *   Civitatis blog cenotes; Lonely Planet (Samulá cavern cenote).
 * - Xcanché a circa 1,5 km dall'ingresso di Ek Balam, a piedi, in bici o bici-taxi, gestito
 *   da una cooperativa: Visit México https://visitmexico.com/en/destino/17933/cenote-x-canche ;
 *   Lonely Planet https://www.lonelyplanet.com/pois/1149920
 * - Sac Actun e Dos Ojos collegati nel gennaio 2018 (GAM), tra i sistemi di grotte allagate più
 *   lunghi del mondo (oggi secondo dopo Ox Bel Ha): National Geographic 2018; Wikipedia
 *   Sistema Sac Actun. Parque Dos Ojos gestito dalla comunità (ejido Jacinto Pat), snorkel e
 *   immersioni in cavern con guida, brevetto almeno Open Water: Lonely Planet FR, PADI,
 *   Booking/AAA schede immersione guidata.
 * - Gran Cenote semiaperto, sulla strada per Cobá a 4-5 km da Tulum, tartarughe: AAA;
 *   Casa Cenote (Cenote Manatí) a Tankah tra le mangrovie, aperto: Lonely Planet Tankah Tres;
 *   Calavera a 2-3 km da Tulum sulla strada per Cobá, aperture nella roccia, ci si tuffa o si
 *   scende con una scala: showcaves.com, Programa Destinos México.
 * - Río Secreto: sito ufficiale https://riosecreto.com/en/ (fiume sotterraneo, solo visita
 *   guidata, muta e giubbotto forniti, armadietti inclusi, niente macchine fotografiche,
 *   doccia prima, età minima 4 anni, bisogna saper galleggiare, ingresso 89 USD).
 * - Regole: Por Esto 30/03/2026
 *   https://www.poresto.com/quintana-roo/2026/3/30/vas-a-un-cenote-en-quintana-roo-esto-debes-saber-antes-de-entrara-uno.html
 *   (creme solari normali e repellenti vietati in molti cenote, doccia, giubbotto spesso
 *   obbligatorio anche per chi nuota, contanti, armadietti e giubbotto a volte a pagamento,
 *   arrivare presto); México Desconocido, guida all'uso responsabile
 *   https://www.mexicodesconocido.com.mx/cenotes-guia-de-uso-responsable.html
 *   (non toccare stalattiti e stalagmiti, rispettare piante e animali).
 *
 * Lasciati fuori perché non verificati su fonti solide: prezzi d'ingresso 2026 dei singoli
 * cenote (tranne Río Secreto, dal sito ufficiale, e i prezzi pagati da Rick), orari dei singoli
 * cenote (tranne Ik Kil, dal viaggio), presunto divieto per legge del 2021 in Quintana Roo
 * sulle creme solari nei cenote (una sola fonte non ufficiale), numero esatto di aperture
 * del Calavera.
 */
export const consiglioQualiCenote: Consiglio = {
  slug: 'quali-cenote-scegliere',
  aggiornato: '2026-12-22',
  immagine: '/images/messico/cenote-yucatan-riccardo.jpg',
  imageAlt: {
    it: 'Un nuotatore al centro di un cenote rotondo nello Yucatán, visto dall’alto tra liane e vegetazione',
    en: 'A swimmer in the middle of a round cenote in the Yucatán, seen from above through vines and vegetation',
    es: 'Un nadador en el centro de un cenote redondo en Yucatán, visto desde arriba entre lianas y vegetación',
  },
  viaggi: ['messico-beach-life', 'messico-island-hopping', 'messico-yucatan-completo'],
  destinazione: 'messico/valladolid',
  testi: {
    it: {
      titolo: 'Quali cenote scegliere nello Yucatán e in Riviera Maya: tipi, zone e regole',
      titoloSeo: 'Quali cenote scegliere in Yucatán e Riviera Maya',
      descrizione:
        'Cenote aperti, semiaperti o in grotta: come sono, quali scegliere intorno a Valladolid, Mérida e Tulum, per chi è adatto ciascuno, come arrivarci e le regole da sapere prima del bagno.',
      lead:
        'I cenote sono di tre tipi: aperti, semiaperti e chiusi, in grotta. Vale la pena provarli tutti e tre. Qui trovi come sono, quali scegliere zona per zona e le regole da sapere prima di entrare in acqua.',
      corpo: `Un cenote è una voragine nella roccia calcarea piena d’acqua dolce. Nello Yucatán non ci sono fiumi in superficie: l’acqua scorre sotto terra, in grotte allagate, e dove la volta crolla si apre un cenote. Nella penisola ce ne sono migliaia. Per i Maya erano luoghi sacri, ingressi al mondo sotterraneo: nel Cenote Sagrado di Chichén Itzá sono state trovate offerte di oro e giada, e lì il bagno non è permesso.

A sud-est di Mérida molti cenote seguono il bordo del cratere di Chicxulub e formano l’**Anillo de Cenotes**, l’anello dei cenote, oggi riserva protetta dello stato dello Yucatán. Sulla costa, tra Tulum e Puerto Aventuras, c’è il **Sistema Sac Actun**, che dal 2018 comprende anche Dos Ojos: è uno dei sistemi di grotte allagate più lunghi del mondo.

## I tre tipi di cenote

- **Aperti.** Il tetto è crollato del tutto e il cenote sembra un laghetto o un grande pozzo a cielo aperto, con la luce piena e spesso le liane che scendono fino all’acqua. Sono i più facili, anche per chi nuota poco.
- **Semiaperti.** Una parte della volta c’è ancora: si nuota metà alla luce e metà sotto la roccia. Spesso entra un fascio di luce dall’apertura, ed è il tipo più fotografato.
- **Chiusi, in grotta.** Si scende sotto terra per scale o passerelle e si nuota in una grotta, tra stalattiti e acqua trasparentissima. L’acqua è più fresca e la luce è poca.

Per me i chiusi sono i più belli. Prima di partire conviene decidere cosa si cerca: il cenote «instagrammabile», con la foto perfetta e la fila per farla, oppure l’esperienza fighissima, che di solito è in grotta.

## I cenote in breve

| Cenote | Zona | Tipo | Per chi |
|---|---|---|---|
| Ik Kil | accanto a Chichén Itzá | aperto e profondo, con le liane | chi visita Chichén Itzá |
| Suytun | vicino a Valladolid | semiaperto, piattaforma nel mezzo | chi cerca la foto |
| Zací | Valladolid, in centro | sentiero sotto le stalattiti | chi è senza auto |
| X’Keken e Samulá | Dzitnup, circa 7 km da Valladolid | in grotta | il primo cenote chiuso |
| Xcanché | Ek Balam | si scende per una scala nella roccia | chi visita Ek Balam |
| Cuzamá | circa un’ora da Mérida | in grotta, carretti a cavallo | chi cerca qualcosa di diverso |
| Santa Bárbara | Homún, vicino a Mérida | tre cenote in un parco | famiglie, mezza giornata |
| Dos Ojos e Sac Actun | tra Tulum e Puerto Aventuras | in grotta | snorkeling in grotta e sub |
| Gran Cenote | Tulum, strada per Cobá | semiaperto, con le tartarughe | snorkelisti |
| Casa Cenote | Tankah, a nord di Tulum | aperto, tra le mangrovie | snorkeling facile |
| Calavera | Tulum, strada per Cobá | piccolo, ci si tuffa dall’alto | chi vuole saltare |
| Río Secreto | Puerto Aventuras | fiume sotterraneo, solo con guida | chi vuole tutto organizzato |

## Valladolid e Chichén Itzá

**Ik Kil.** È un cenote aperto, profondo circa 26 metri, a pochi minuti da Chichén Itzá. Si nuota in fondo a un grande pozzo rotondo, con le liane che scendono fino all’acqua. Con i pullman da Cancún si riempie: meglio arrivarci presto o nel tardo pomeriggio. Io ci ho fatto un pranzo tardi e ho pagato con carta alla cassa; nel mio viaggio l’ingresso era di 320 pesos. Chiude alle 17.

**Suytun.** È il cenote delle foto: una grotta semiaperta con una piattaforma di pietra che arriva al centro dell’acqua, sotto l’apertura nella volta. Il fascio di luce si vede quando il sole è alto, verso mezzogiorno. Più che un posto per nuotare a lungo è un posto per la foto, spesso con la fila.

**Zací.** È in pieno centro a Valladolid, a poche centinaia di metri dalla piazza principale. Un sentiero gira sotto le stalattiti. È il più comodo se si dorme in paese e non si ha l’auto.

**X’Keken e Samulá.** Sono due cenote in grotta a Dzitnup, circa 7 chilometri da Valladolid. X’Keken è una volta di roccia con le stalattiti e un buco nel soffitto da cui entra la luce. Samulá è una grande sala con le radici degli alberi che scendono dal soffitto. Sono un buon primo cenote chiuso, senza andare fino alla costa.

**Xcanché.** È vicino alle rovine di **Ek Balam**, a circa un chilometro e mezzo dall’ingresso del sito: ci si va a piedi o con le bici e i bici-taxi a noleggio. Lo gestisce una cooperativa del posto. Si scende per una scala nella roccia fino all’acqua. Io ci sono andato subito dopo la visita a Ek Balam e poi ho mangiato le empanadas fatte al momento in una palapa accanto al cenote.

## Mérida: Cuzamá e Homún

**Cuzamá.** Si arriva ai cenote su piccoli carretti trainati da cavalli, sui vecchi binari che servivano alle haciendas del henequén. Il giro classico tocca tre cenote: Chelentún, Chansinic’che e Bolonchoojol, tutti con una parte in grotta. In uno si scende per una scala ripida, in un altro si entra anche con un tuffo dall’alto.

**Homún e Santa Bárbara.** Intorno al paese di Homún ci sono molti cenote, quasi tutti in grotta o semiaperti. Il parco **Santa Bárbara** riunisce tre cenote, che si raggiungono in bici o su un piccolo carrello. È la scelta più organizzata della zona, comoda anche con i bambini.

Da Mérida si fanno in mezza giornata, con l’auto o con un tour.

## Tulum e la Riviera Maya

**Dos Ojos e il Sistema Sac Actun.** Sulla statale tra Tulum e Puerto Aventuras ci sono decine di ingressi ai cenote del sistema Sac Actun. Per me sono tutti bellissimi. Il parco di **Dos Ojos** è gestito dalla comunità del posto: si fa snorkeling in grotta, con le guide, e si fanno immersioni in cavern. Io ho fatto il bagno in un cenote vicino a Dos Ojos: si scende in una vera grotta, con le stalattiti e l’acqua limpidissima.

**Gran Cenote.** È un cenote semiaperto sulla strada per Cobá, a 4-5 chilometri da Tulum. L’acqua è molto trasparente e spesso si nuota insieme alle tartarughe. È tra i più frequentati della zona: meglio la mattina presto.

**Casa Cenote.** È a Tankah, a nord di Tulum, ed è un cenote aperto, lungo e stretto, tra le mangrovie. È lo snorkeling più facile della zona, con l’acqua bassa in molti punti.

**Calavera.** È un piccolo cenote a pochi chilometri da Tulum, sulla strada per Cobá. Si entra da aperture nella roccia: ci si tuffa da qualche metro o si scende con una scala di legno. Piace a chi vuole saltare; per nuotare a lungo è piccolo.

**Caleta Tankah.** Non è un cenote a sé ma una caletta sul mare, a nord di Tulum, con un cenote dentro. Per me è molto carino. Si paga l’ingresso alla caleta in contanti, e non c’è rimborso in nessun caso.

**Río Secreto.** È un fiume sotterraneo vicino a Puerto Aventuras, che si visita solo con una guida, con muta e giubbotto forniti. Si cammina e si galleggia tra stalattiti e stalagmiti. Non si portano macchine fotografiche: le foto le fa lo staff. L’ingresso costa 89 dollari. Per me è molto bello, ma i cenote della zona di Tulum costano circa un terzo e sono molto simili.

## Quale scegliere, a seconda di chi sei

- **Famiglie con bambini.** Cenote aperti o organizzati, con scale comode e giubbotti: Ik Kil, Casa Cenote, il parco Santa Bárbara. Río Secreto accetta i bambini dai 4 anni, ma bisogna saper galleggiare.
- **Snorkelisti.** Gran Cenote e Casa Cenote, e lo snorkeling guidato nelle grotte di Dos Ojos.
- **Sub.** Le immersioni in cavern a Dos Ojos e negli altri cenote di Sac Actun si fanno solo con una guida qualificata, e serve almeno il brevetto Open Water. Le immersioni in grotta vera, oltre la zona dove arriva la luce, sono per sub con un brevetto specifico.
- **Chi cerca la foto.** Suytun, verso mezzogiorno, e Ik Kil dall’alto.
- **Chi cerca l’esperienza.** Un cenote chiuso: X’Keken e Samulá vicino a Valladolid, Cuzamá vicino a Mérida, i cenote di Sac Actun vicino a Tulum.
- **Budget stretto.** I cenote di paese e delle cooperative, invece dei parchi grandi e dei tour con trasporto.

## Le regole da sapere

- **Niente creme normali.** In molti cenote le creme solari normali, i repellenti e le creme per il corpo sono vietati, perché inquinano l’acqua. Se serve, una crema solare biodegradabile messa con anticipo; meglio ancora una maglia da bagno a maniche lunghe.
- **Doccia prima di entrare.** Quasi ovunque è obbligatoria.
- **Giubbotto salvagente.** In molti cenote è obbligatorio anche per chi sa nuotare, a volte si paga a parte.
- **Contanti.** Non tutti i cenote hanno il POS o il segnale. Si arriva con i pesos.
- **Arrivare presto.** La mattina c’è meno gente, l’acqua è più calma e si parcheggia. Molti cenote chiudono nel tardo pomeriggio.
- **Armadietti.** Ci sono quasi sempre, a volte a pagamento. Meglio lasciare in albergo quello che non serve.
- **Scarpe da scoglio.** Utili su alcuni fondali e sulle scale bagnate.
- **Non toccare stalattiti e stalagmiti.** Il grasso della pelle ne blocca la crescita. Non si portano via piante, pietre o conchiglie.
- **Torcia e maschera.** In grotta aiutano a vedere il fondo e le formazioni.

## Come arrivarci

- **In auto.** È il modo più libero, soprattutto per Cuzamá, Homún e i cenote fuori dai paesi. Nei parcheggi isolati non si lascia niente in vista e si chiude l’auto.
- **In colectivo.** Sulla statale tra Tulum e Playa del Carmen passano di continuo: si chiede di scendere all’ingresso del cenote. Da Valladolid ci sono colectivos e taxi per Chichén Itzá.
- **Con un tour.** È la soluzione più comoda per Cuzamá, Río Secreto e lo snorkeling in grotta, e chi va da Cancún spesso abbina Chichén Itzá e Ik Kil nella stessa giornata.

## Sicurezza

Nei cenote l’acqua è spesso profonda già a un passo dalla riva e in grotta la luce è poca. Si nuota solo nelle zone indicate, si mette il giubbotto quando è richiesto e non si entra mai da soli nei passaggi sommersi. Prima di tuffarsi dall’alto si guarda bene dove si cade.

## Se hai…

- **Un giorno da Valladolid:** Chichén Itzá all’apertura e poi Ik Kil. Oppure Ek Balam con Xcanché, e Suytun o Dzitnup sulla via del ritorno.
- **Un giorno da Tulum:** un cenote chiuso nella zona di Dos Ojos la mattina e Gran Cenote o Casa Cenote il pomeriggio. Così si provano già due tipi su tre.
- **Tre giorni:** un giorno a Valladolid con Chichén Itzá, Ik Kil e X’Keken; mezza giornata da Mérida a Cuzamá o a Homún; un giorno a Tulum tra Dos Ojos e Gran Cenote. Così si fanno tutti e tre i tipi.

I cenote di Valladolid e Tulum sono nel viaggio [Messico Beach Life](/viaggi/messico-beach-life); quelli di Mérida e dell’interno nel [Messico Yucatán completo](/viaggi/messico-yucatan-completo); chi vuole soprattutto il mare, con Ik Kil e un cenote chiuso della zona di Dos Ojos, trova il [Messico island hopping](/viaggi/messico-island-hopping). Per le basi: [Valladolid](/destinazioni/messico/valladolid), [Mérida](/destinazioni/messico/merida) e [Tulum](/destinazioni/messico/tulum).

## Domande frequenti

**Bisogna saper nuotare?**
Nei cenote aperti con il giubbotto no, ma bisogna sentirsi a proprio agio nell’acqua profonda. A Río Secreto basta saper galleggiare.

**Qual è il cenote più bello?**
Dipende da cosa cerchi. Per me i più belli sono quelli chiusi, in grotta, come quelli della zona di Dos Ojos. Per la foto, Suytun. Per abbinarlo alle rovine, Ik Kil con Chichén Itzá o Xcanché con Ek Balam.

**Quanto costano?**
Cambia molto: i cenote delle cooperative costano poco, i parchi grandi e i tour di più. Io a Ik Kil ho pagato 320 pesos; Río Secreto costa 89 dollari. Conviene avere sempre i contanti.

**Si può fare il bagno nel cenote di Chichén Itzá?**
No. Il Cenote Sagrado si guarda dall’alto. Il bagno si fa a Ik Kil, a pochi minuti.

**Meglio Río Secreto o i cenote di Tulum?**
Río Secreto è comodo e tutto organizzato. I cenote della zona di Tulum costano circa un terzo e sono molto simili: per me valgono di più.`,
    },
    en: {
      titolo: 'Which cenotes to choose in the Yucatán and the Riviera Maya: types, areas and rules',
      titoloSeo: 'Which cenotes to choose in the Yucatán and Riviera Maya',
      descrizione:
        'Open, semi-open or cave cenotes: what they are like, which to choose around Valladolid, Mérida and Tulum, who each one suits, how to get there and the rules to know before you swim.',
      lead:
        'Cenotes come in three types: open, semi-open and closed, in a cave. It is worth trying all three. Here is what they are like, which to choose area by area and the rules to know before getting in the water.',
      corpo: `A cenote is a sinkhole in limestone filled with fresh water. The Yucatán has no rivers on the surface: the water flows underground, through flooded caves, and where the roof collapses a cenote opens up. There are thousands on the peninsula. For the Maya they were sacred places, entrances to the underworld: gold and jade offerings have been found in the Sacred Cenote at Chichén Itzá, and swimming there is not allowed.

South-east of Mérida many cenotes follow the rim of the Chicxulub crater and form the **Anillo de Cenotes**, the ring of cenotes, now a protected reserve of the state of Yucatán. On the coast, between Tulum and Puerto Aventuras, is the **Sistema Sac Actun**, which since 2018 also includes Dos Ojos: it is one of the longest flooded cave systems in the world.

## The three types of cenote

- **Open.** The roof has collapsed completely and the cenote looks like a pond or a big open-air well, in full light and often with vines hanging down to the water. They are the easiest, even for weak swimmers.
- **Semi-open.** Part of the roof is still there: you swim half in the light and half under the rock. A beam of light often comes in through the opening, and it is the most photographed type.
- **Closed, in a cave.** You go underground by stairs or walkways and swim in a cave, among stalactites and crystal-clear water. The water is cooler and there is little light.

For me the closed ones are the best. Before you go, decide what you are after: the “Instagrammable” cenote, with the perfect photo and a queue to take it, or the amazing experience, which is usually in a cave.

## Cenotes at a glance

| Cenote | Area | Type | Who for |
|---|---|---|---|
| Ik Kil | next to Chichén Itzá | open and deep, with vines | anyone visiting Chichén Itzá |
| Suytun | near Valladolid | semi-open, platform in the middle | photo seekers |
| Zací | Valladolid, in town | path under the stalactites | anyone without a car |
| X’Keken and Samulá | Dzitnup, about 7 km from Valladolid | cave | a first closed cenote |
| Xcanché | Ek Balam | down a staircase in the rock | anyone visiting Ek Balam |
| Cuzamá | about an hour from Mérida | cave, horse-drawn carts | anyone after something different |
| Santa Bárbara | Homún, near Mérida | three cenotes in one park | families, half a day |
| Dos Ojos and Sac Actun | between Tulum and Puerto Aventuras | cave | cave snorkelling and divers |
| Gran Cenote | Tulum, road to Cobá | semi-open, with turtles | snorkellers |
| Casa Cenote | Tankah, north of Tulum | open, among mangroves | easy snorkelling |
| Calavera | Tulum, road to Cobá | small, you jump in | anyone who wants to jump |
| Río Secreto | Puerto Aventuras | underground river, guided only | anyone who wants it all organised |

## Valladolid and Chichén Itzá

**Ik Kil.** An open cenote, about 26 metres deep, a few minutes from Chichén Itzá. You swim at the bottom of a big round well, with vines hanging down to the water. It fills up with the coaches from Cancún: better to arrive early or late in the afternoon. I had a late lunch there and paid by card at the till; on my trip entry was 320 pesos. It closes at 5 pm.

**Suytun.** The photo cenote: a semi-open cave with a stone platform reaching the middle of the water, under the opening in the roof. The beam of light shows when the sun is high, around midday. More than a place for a long swim it is a place for the photo, often with a queue.

**Zací.** Right in the centre of Valladolid, a few hundred metres from the main square. A path runs under the stalactites. It is the easiest if you are staying in town without a car.

**X’Keken and Samulá.** Two cave cenotes at Dzitnup, about 7 kilometres from Valladolid. X’Keken is a rock dome with stalactites and a hole in the roof that lets the light in. Samulá is a large chamber with tree roots hanging from the ceiling. They make a good first closed cenote without going all the way to the coast.

**Xcanché.** Near the ruins of **Ek Balam**, about one and a half kilometres from the site entrance: you walk or rent a bike or a bike taxi. It is run by a local cooperative. You go down a staircase in the rock to the water. I went straight after visiting Ek Balam and then ate empanadas made on the spot at a palapa next to the cenote.

## Mérida: Cuzamá and Homún

**Cuzamá.** You reach the cenotes on small horse-drawn carts, along the old rails once used by the henequen haciendas. The classic tour takes in three cenotes: Chelentún, Chansinic’che and Bolonchoojol, all partly in a cave. In one you climb down a steep ladder, in another you can also jump in from above.

**Homún and Santa Bárbara.** Around the village of Homún there are many cenotes, almost all cave or semi-open. The **Santa Bárbara** park brings together three cenotes, reached by bike or on a small cart. It is the most organised choice in the area, handy with children too.

From Mérida both are half-day trips, by car or on a tour.

## Tulum and the Riviera Maya

**Dos Ojos and the Sac Actun system.** On the highway between Tulum and Puerto Aventuras there are dozens of entrances to the cenotes of the Sac Actun system. For me they are all beautiful. The **Dos Ojos** park is run by the local community: you can snorkel in the cave, with guides, and do cavern dives. I swam in a cenote near Dos Ojos: you go down into a real cave, with stalactites and crystal-clear water.

**Gran Cenote.** A semi-open cenote on the road to Cobá, 4-5 kilometres from Tulum. The water is very clear and you often swim with turtles. It is among the busiest in the area: early morning is best.

**Casa Cenote.** At Tankah, north of Tulum, an open cenote, long and narrow, among the mangroves. It is the easiest snorkelling in the area, with shallow water in many places.

**Calavera.** A small cenote a few kilometres from Tulum, on the road to Cobá. You get in through openings in the rock: you jump from a few metres up or climb down a wooden ladder. Good for anyone who wants to jump; for a long swim it is small.

**Caleta Tankah.** Not a cenote as such but a small cove on the sea, north of Tulum, with a cenote inside. For me it is very nice. You pay the entry to the cove in cash, and there are no refunds in any case.

**Río Secreto.** An underground river near Puerto Aventuras, visited only with a guide, with wetsuit and life vest provided. You walk and float among stalactites and stalagmites. No cameras: the staff take the photos. Entry is 89 dollars. For me it is really good, but the cenotes around Tulum cost about a third and are very similar.

## Which to choose, depending on who you are

- **Families with children.** Open or organised cenotes, with easy stairs and life vests: Ik Kil, Casa Cenote, the Santa Bárbara park. Río Secreto takes children from age 4, but you need to be able to float.
- **Snorkellers.** Gran Cenote and Casa Cenote, and guided snorkelling in the Dos Ojos caves.
- **Divers.** Cavern dives at Dos Ojos and the other Sac Actun cenotes are done only with a qualified guide, and you need at least an Open Water certification. True cave dives, beyond the reach of daylight, are for divers with a specific certification.
- **Photo seekers.** Suytun, around midday, and Ik Kil from above.
- **Experience seekers.** A closed cenote: X’Keken and Samulá near Valladolid, Cuzamá near Mérida, the Sac Actun cenotes near Tulum.
- **Tight budget.** Village and cooperative cenotes, rather than the big parks and tours with transport.

## The rules to know

- **No regular creams.** In many cenotes regular sunscreen, insect repellent and body lotions are banned, because they pollute the water. If you need it, a biodegradable sunscreen applied well ahead; better still, a long-sleeved swim top.
- **Shower before you go in.** Almost everywhere it is compulsory.
- **Life vest.** In many cenotes it is compulsory even for good swimmers, and sometimes you pay extra for it.
- **Cash.** Not every cenote has a card machine or signal. Bring pesos.
- **Arrive early.** In the morning there are fewer people, the water is calmer and you can park. Many cenotes close in the late afternoon.
- **Lockers.** There almost always are some, sometimes for a fee. Leave what you don’t need at the hotel.
- **Water shoes.** Useful on some bottoms and on wet stairs.
- **Don’t touch stalactites and stalagmites.** Skin oils stop them growing. Don’t take plants, stones or shells.
- **Torch and mask.** In a cave they help you see the bottom and the formations.

## Getting there

- **By car.** The most flexible way, especially for Cuzamá, Homún and the cenotes outside towns. At isolated car parks leave nothing in sight and lock the car.
- **By colectivo.** They run all the time on the highway between Tulum and Playa del Carmen: ask to be dropped at the cenote entrance. From Valladolid there are colectivos and taxis to Chichén Itzá.
- **On a tour.** The easiest option for Cuzamá, Río Secreto and cave snorkelling, and from Cancún tours often combine Chichén Itzá and Ik Kil in the same day.

## Safety

In cenotes the water is often deep a step from the edge, and in caves there is little light. Swim only in the marked areas, wear a life vest when required and never go alone into underwater passages. Before jumping from above, check carefully where you will land.

## If you have…

- **One day from Valladolid:** Chichén Itzá at opening time and then Ik Kil. Or Ek Balam with Xcanché, and Suytun or Dzitnup on the way back.
- **One day from Tulum:** a closed cenote around Dos Ojos in the morning and Gran Cenote or Casa Cenote in the afternoon. That is already two types out of three.
- **Three days:** a day at Valladolid with Chichén Itzá, Ik Kil and X’Keken; half a day from Mérida to Cuzamá or Homún; a day at Tulum between Dos Ojos and Gran Cenote. That covers all three types.

The Valladolid and Tulum cenotes are on the [Mexico Beach Life](/viaggi/messico-beach-life) trip; those around Mérida and inland on [Mexico Yucatán complete](/viaggi/messico-yucatan-completo); if you mainly want the sea, with Ik Kil and a closed cenote around Dos Ojos, see [Mexico island hopping](/viaggi/messico-island-hopping). For bases: [Valladolid](/destinazioni/messico/valladolid), [Mérida](/destinazioni/messico/merida) and [Tulum](/destinazioni/messico/tulum).

## Frequently asked questions

**Do I need to be able to swim?**
In open cenotes with a life vest, no, but you need to feel comfortable in deep water. At Río Secreto being able to float is enough.

**Which is the most beautiful cenote?**
It depends on what you want. For me the best are the closed, cave ones, like those around Dos Ojos. For the photo, Suytun. To combine with ruins, Ik Kil with Chichén Itzá or Xcanché with Ek Balam.

**How much do they cost?**
It varies a lot: cooperative cenotes are cheap, big parks and tours cost more. I paid 320 pesos at Ik Kil; Río Secreto costs 89 dollars. Always carry cash.

**Can you swim in the cenote at Chichén Itzá?**
No. The Sacred Cenote is seen from above. You swim at Ik Kil, a few minutes away.

**Río Secreto or the Tulum cenotes?**
Río Secreto is convenient and fully organised. The cenotes around Tulum cost about a third and are very similar: for me they are better value.`,
    },
    es: {
      titolo: 'Qué cenotes elegir en Yucatán y la Riviera Maya: tipos, zonas y reglas',
      titoloSeo: 'Qué cenotes elegir en Yucatán y la Riviera Maya',
      descrizione:
        'Cenotes abiertos, semiabiertos o de caverna: cómo son, cuáles elegir alrededor de Valladolid, Mérida y Tulum, para quién es cada uno, cómo llegar y las reglas que hay que saber antes de nadar.',
      lead:
        'Los cenotes son de tres tipos: abiertos, semiabiertos y cerrados, de caverna. Vale la pena probar los tres. Aquí tienes cómo son, cuáles elegir zona por zona y las reglas que hay que saber antes de meterse al agua.',
      corpo: `Un cenote es una dolina en la roca caliza llena de agua dulce. En Yucatán no hay ríos en la superficie: el agua corre bajo tierra, por cuevas inundadas, y donde se derrumba la bóveda se abre un cenote. En la península hay miles. Para los mayas eran lugares sagrados, entradas al inframundo: en el Cenote Sagrado de Chichén Itzá se han encontrado ofrendas de oro y jade, y ahí no se permite nadar.

Al sureste de Mérida muchos cenotes siguen el borde del cráter de Chicxulub y forman el **Anillo de Cenotes**, hoy reserva protegida del estado de Yucatán. En la costa, entre Tulum y Puerto Aventuras, está el **Sistema Sac Actun**, que desde 2018 incluye también Dos Ojos: es uno de los sistemas de cuevas inundadas más largos del mundo.

## Los tres tipos de cenote

- **Abiertos.** La bóveda se derrumbó del todo y el cenote parece una laguna o un gran pozo a cielo abierto, con luz plena y a menudo lianas que bajan hasta el agua. Son los más fáciles, también para quien nada poco.
- **Semiabiertos.** Una parte de la bóveda sigue ahí: se nada mitad a la luz y mitad bajo la roca. A menudo entra un haz de luz por la abertura, y es el tipo más fotografiado.
- **Cerrados, de caverna.** Se baja bajo tierra por escaleras o pasarelas y se nada en una cueva, entre estalactitas y agua transparentísima. El agua es más fresca y hay poca luz.

Para mí los cerrados son los más bonitos. Antes de salir conviene decidir qué se busca: el cenote «instagrameable», con la foto perfecta y la fila para hacerla, o la experiencia increíble, que suele ser en una caverna.

## Los cenotes en resumen

| Cenote | Zona | Tipo | Para quién |
|---|---|---|---|
| Ik Kil | junto a Chichén Itzá | abierto y profundo, con lianas | quien visita Chichén Itzá |
| Suytun | cerca de Valladolid | semiabierto, plataforma en el centro | quien busca la foto |
| Zací | Valladolid, en el centro | sendero bajo las estalactitas | quien no tiene coche |
| X’Keken y Samulá | Dzitnup, a unos 7 km de Valladolid | de caverna | el primer cenote cerrado |
| Xcanché | Ek Balam | se baja por una escalera en la roca | quien visita Ek Balam |
| Cuzamá | a una hora de Mérida | de caverna, truks de caballos | quien busca algo distinto |
| Santa Bárbara | Homún, cerca de Mérida | tres cenotes en un parque | familias, medio día |
| Dos Ojos y Sac Actun | entre Tulum y Puerto Aventuras | de caverna | snorkel en cueva y buzos |
| Gran Cenote | Tulum, carretera a Cobá | semiabierto, con tortugas | snorkelistas |
| Casa Cenote | Tankah, al norte de Tulum | abierto, entre manglares | snorkel fácil |
| Calavera | Tulum, carretera a Cobá | pequeño, se entra saltando | quien quiere saltar |
| Río Secreto | Puerto Aventuras | río subterráneo, solo con guía | quien lo quiere todo organizado |

## Valladolid y Chichén Itzá

**Ik Kil.** Es un cenote abierto, de unos 26 metros de profundidad, a pocos minutos de Chichén Itzá. Se nada en el fondo de un gran pozo redondo, con lianas que bajan hasta el agua. Con los autobuses de Cancún se llena: mejor llegar temprano o a media tarde. Yo comí ahí, tarde, y pagué con tarjeta en la taquilla; en mi viaje la entrada costaba 320 pesos. Cierra a las 17.

**Suytun.** Es el cenote de las fotos: una cueva semiabierta con una plataforma de piedra que llega al centro del agua, bajo la abertura de la bóveda. El haz de luz se ve cuando el sol está alto, hacia mediodía. Más que un lugar para nadar mucho rato es un lugar para la foto, a menudo con fila.

**Zací.** Está en pleno centro de Valladolid, a unos cientos de metros de la plaza principal. Un sendero pasa bajo las estalactitas. Es el más cómodo si duermes en el pueblo y no tienes coche.

**X’Keken y Samulá.** Son dos cenotes de caverna en Dzitnup, a unos 7 kilómetros de Valladolid. X’Keken es una bóveda de roca con estalactitas y un agujero en el techo por el que entra la luz. Samulá es una gran sala con raíces de árboles que bajan del techo. Son un buen primer cenote cerrado sin ir hasta la costa.

**Xcanché.** Está cerca de las ruinas de **Ek Balam**, a un kilómetro y medio de la entrada de la zona arqueológica: se va a pie o con bicis y bicitaxis de alquiler. Lo gestiona una cooperativa local. Se baja por una escalera en la roca hasta el agua. Yo fui justo después de visitar Ek Balam y luego comí empanadas hechas al momento en una palapa junto al cenote.

## Mérida: Cuzamá y Homún

**Cuzamá.** A los cenotes se llega en pequeños truks tirados por caballos, sobre las viejas vías que servían a las haciendas henequeneras. El recorrido clásico pasa por tres cenotes: Chelentún, Chansinic’che y Bolonchoojol, todos con una parte de caverna. En uno se baja por una escalera empinada, en otro también se puede entrar con un salto desde arriba.

**Homún y Santa Bárbara.** Alrededor del pueblo de Homún hay muchos cenotes, casi todos de caverna o semiabiertos. El parque **Santa Bárbara** reúne tres cenotes, a los que se llega en bici o en un pequeño carrito. Es la opción más organizada de la zona, cómoda también con niños.

Desde Mérida se hacen en medio día, en coche o con un tour.

## Tulum y la Riviera Maya

**Dos Ojos y el Sistema Sac Actun.** En la carretera entre Tulum y Puerto Aventuras hay decenas de entradas a los cenotes del sistema Sac Actun. Para mí todos son preciosos. El parque de **Dos Ojos** lo gestiona la comunidad local: se hace snorkel en la caverna, con guías, y buceo en caverna. Yo nadé en un cenote cerca de Dos Ojos: se baja a una cueva de verdad, con estalactitas y agua cristalina.

**Gran Cenote.** Es un cenote semiabierto en la carretera a Cobá, a 4-5 kilómetros de Tulum. El agua es muy transparente y a menudo se nada con tortugas. Está entre los más visitados de la zona: mejor muy temprano.

**Casa Cenote.** Está en Tankah, al norte de Tulum, y es un cenote abierto, largo y estrecho, entre manglares. Es el snorkel más fácil de la zona, con agua baja en muchos puntos.

**Calavera.** Es un cenote pequeño a pocos kilómetros de Tulum, en la carretera a Cobá. Se entra por aberturas en la roca: se salta desde unos metros o se baja por una escalera de madera. Gusta a quien quiere saltar; para nadar mucho rato es pequeño.

**Caleta Tankah.** No es un cenote en sí, sino una caleta en el mar, al norte de Tulum, con un cenote dentro. Para mí está muy bien. La entrada a la caleta se paga en efectivo y no hay reembolso en ningún caso.

**Río Secreto.** Es un río subterráneo cerca de Puerto Aventuras que solo se visita con guía, con traje de neopreno y chaleco incluidos. Se camina y se flota entre estalactitas y estalagmitas. No se pueden llevar cámaras: las fotos las hace el personal. La entrada cuesta 89 dólares. Para mí está muy bien, pero los cenotes de la zona de Tulum cuestan más o menos un tercio y son muy parecidos.

## Cuál elegir, según quién seas

- **Familias con niños.** Cenotes abiertos u organizados, con escaleras cómodas y chalecos: Ik Kil, Casa Cenote, el parque Santa Bárbara. Río Secreto acepta niños desde los 4 años, pero hay que saber flotar.
- **Snorkelistas.** Gran Cenote y Casa Cenote, y el snorkel guiado en las cavernas de Dos Ojos.
- **Buzos.** El buceo en caverna en Dos Ojos y los demás cenotes de Sac Actun se hace solo con un guía calificado, y hace falta al menos la certificación Open Water. El buceo en cueva de verdad, más allá de donde llega la luz, es para buzos con una certificación específica.
- **Quien busca la foto.** Suytun, hacia mediodía, e Ik Kil desde arriba.
- **Quien busca la experiencia.** Un cenote cerrado: X’Keken y Samulá cerca de Valladolid, Cuzamá cerca de Mérida, los cenotes de Sac Actun cerca de Tulum.
- **Presupuesto ajustado.** Los cenotes de pueblo y de cooperativas, en lugar de los grandes parques y los tours con transporte.

## Las reglas que hay que saber

- **Nada de cremas normales.** En muchos cenotes están prohibidos el bloqueador normal, el repelente y las cremas corporales, porque contaminan el agua. Si hace falta, un bloqueador biodegradable aplicado con tiempo; mejor aún, una camiseta de baño de manga larga.
- **Ducha antes de entrar.** Casi en todas partes es obligatoria.
- **Chaleco salvavidas.** En muchos cenotes es obligatorio incluso para quien sabe nadar, y a veces se paga aparte.
- **Efectivo.** No todos los cenotes tienen terminal ni señal. Hay que llegar con pesos.
- **Llegar temprano.** Por la mañana hay menos gente, el agua está más tranquila y hay dónde estacionar. Muchos cenotes cierran a media tarde.
- **Lockers.** Casi siempre hay, a veces de pago. Mejor dejar en el hotel lo que no haga falta.
- **Zapatos de agua.** Útiles en algunos fondos y en las escaleras mojadas.
- **No tocar estalactitas ni estalagmitas.** La grasa de la piel frena su crecimiento. No se llevan plantas, piedras ni conchas.
- **Linterna y visor.** En la caverna ayudan a ver el fondo y las formaciones.

## Cómo llegar

- **En coche.** Es la forma más libre, sobre todo para Cuzamá, Homún y los cenotes fuera de los pueblos. En los estacionamientos aislados no se deja nada a la vista y se cierra el coche.
- **En colectivo.** Pasan continuamente por la carretera entre Tulum y Playa del Carmen: se pide bajar en la entrada del cenote. Desde Valladolid hay colectivos y taxis a Chichén Itzá.
- **Con un tour.** Es lo más cómodo para Cuzamá, Río Secreto y el snorkel en caverna, y desde Cancún los tours suelen combinar Chichén Itzá e Ik Kil en el mismo día.

## Seguridad

En los cenotes el agua suele ser profunda a un paso de la orilla y en la caverna hay poca luz. Se nada solo en las zonas señaladas, se usa el chaleco cuando lo piden y nunca se entra solo en los pasajes sumergidos. Antes de saltar desde arriba hay que mirar bien dónde se cae.

## Si tienes…

- **Un día desde Valladolid:** Chichén Itzá a la hora de apertura y luego Ik Kil. O Ek Balam con Xcanché, y Suytun o Dzitnup de regreso.
- **Un día desde Tulum:** un cenote cerrado en la zona de Dos Ojos por la mañana y Gran Cenote o Casa Cenote por la tarde. Así ya se prueban dos tipos de tres.
- **Tres días:** un día en Valladolid con Chichén Itzá, Ik Kil y X’Keken; medio día desde Mérida a Cuzamá o Homún; un día en Tulum entre Dos Ojos y Gran Cenote. Así se hacen los tres tipos.

Los cenotes de Valladolid y Tulum están en el viaje [México Beach Life](/viaggi/messico-beach-life); los de Mérida y del interior en [México Yucatán completo](/viaggi/messico-yucatan-completo); quien quiera sobre todo mar, con Ik Kil y un cenote cerrado de la zona de Dos Ojos, tiene [México island hopping](/viaggi/messico-island-hopping). Para las bases: [Valladolid](/destinazioni/messico/valladolid), [Mérida](/destinazioni/messico/merida) y [Tulum](/destinazioni/messico/tulum).

## Preguntas frecuentes

**¿Hay que saber nadar?**
En los cenotes abiertos con chaleco no, pero hay que sentirse a gusto en agua profunda. En Río Secreto basta con saber flotar.

**¿Cuál es el cenote más bonito?**
Depende de lo que busques. Para mí los más bonitos son los cerrados, de caverna, como los de la zona de Dos Ojos. Para la foto, Suytun. Para combinarlo con ruinas, Ik Kil con Chichén Itzá o Xcanché con Ek Balam.

**¿Cuánto cuestan?**
Cambia mucho: los cenotes de cooperativas cuestan poco, los grandes parques y los tours más. Yo en Ik Kil pagué 320 pesos; Río Secreto cuesta 89 dólares. Conviene llevar siempre efectivo.

**¿Se puede nadar en el cenote de Chichén Itzá?**
No. El Cenote Sagrado se ve desde arriba. Para nadar está Ik Kil, a pocos minutos.

**¿Río Secreto o los cenotes de Tulum?**
Río Secreto es cómodo y está todo organizado. Los cenotes de la zona de Tulum cuestan más o menos un tercio y son muy parecidos: para mí valen más la pena.`,
    },
  },
}
