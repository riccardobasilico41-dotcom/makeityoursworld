import type { Lingua } from '@/lib/i18n/config'

/*
 * Red Bull Can You Make It? 2024 con il Sloth's Team: Barcellona → Berlino, 21-28 maggio 2024.
 * Fonte: il diario del percorso ricostruito da foto, video e app CYMI (disco SanDisk,
 * VIDEO-STUDIO/progetti/redbull-cymi-2024/dati/percorso.md) e i ricordi di Riccardo.
 * Il secondo posto e i 148 punti di distacco dai Gladiators vengono dalla stampa.
 * Hannover: il checkpoint (prova sull'acqua) chiudeva alle 17, siamo arrivati alle 18:04.
 */

export const CYMI_FOTO = '/images/red-bull-can-you-make-it'
export const CYMI_VIDEO = { src: '/videos/red-bull-cymi-2024.mp4', poster: '/videos/red-bull-cymi-2024-poster.jpg' }
/** Il reel di Red Bull Belgio girato al checkpoint di Bruxelles, con noi dentro. */
export const CYMI_REEL = 'https://www.instagram.com/reel/C7XMSydMt9m/'

type Giorno = { giorno: string; tratta: string; testo: string; checkpoint?: string }
type Foto = { file: string; alt: string }

export type TestiCymi = {
  seoTitle: string
  seoDescription: string
  eyebrow: string
  titolo: string
  lead: string
  heroAlt: string
  numeri: { valore: string; etichetta: string }[]
  cosaE: { titolo: string; paragrafi: string[] }
  video: { titolo: string; testo: string; etichetta: string; reel: string }
  giorniTitolo: string
  giorni: Giorno[]
  checkpointLabel: string
  fotoTitolo: string
  foto: Foto[]
  lezioni: { titolo: string; voci: string[] }
  /** Nota sulla trasparenza: niente sponsor (con una battuta). */
  nonSponsor: string
  chiusura: { titolo: string; testo: string; cta: string }
  home: { occhiello: string; titolo: string; testo: string; cta: string }
}

const FILE = [
  'partenza-barcellona-arco',
  'barcellona-selfie-partenza',
  'checkpoint-marsiglia',
  'checkpoint-venezia',
  'venezia-spritz',
  'lille-caccia',
  'checkpoint-lille',
  'checkpoint-praga',
  'praga-ponte-carlo',
  'lipsia-stazione',
]
const foto = (alt: string[]): Foto[] => FILE.map((file, i) => ({ file: `${CYMI_FOTO}/${file}.webp`, alt: alt[i] }))

export const CYMI: Record<Lingua, TestiCymi> = {
  it: {
    seoTitle: 'Red Bull Can You Make It 2024: Barcellona–Berlino con le lattine',
    seoDescription:
      'Otto giorni da Barcellona a Berlino pagando con le lattine di Red Bull: le 16 città, i 7 checkpoint e come il Sloth’s Team è arrivato secondo al Red Bull Can You Make It 2024.',
    eyebrow: 'Red Bull Can You Make It? · 2024',
    titolo: 'Barcellona–Berlino in otto giorni, pagando con le lattine',
    lead:
      'Niente soldi, niente carte: l’unica moneta sono le lattine di Red Bull. Con il Sloth’s Team abbiamo attraversato 16 città e 7 checkpoint e siamo arrivati secondi. Se ti chiedevi quanto sono matto, parti da qui.',
    heroAlt: 'Il Sloth’s Team sotto l’arco di partenza Red Bull a Barcellona, con il cartello «Berlin»',
    numeri: [
      { valore: '8', etichetta: 'giorni, dal 21 al 28 maggio 2024' },
      { valore: '16', etichetta: 'città attraversate' },
      { valore: '7', etichetta: 'checkpoint conquistati' },
      { valore: '2°', etichetta: 'posto assoluto, a 148 punti dai primi' },
    ],
    cosaE: {
      titolo: 'Cos’è il Can You Make It',
      paragrafi: [
        'È la gara di viaggio di Red Bull per squadre di tre studenti: si parte tutti dallo stesso punto e bisogna arrivare alla meta in una settimana, senza usare soldi propri. Al posto del portafoglio c’è una scorta di lattine di Red Bull: le scambi con chi incontri per un passaggio, un biglietto, un letto o un pasto.',
        'Lungo la strada ci sono i checkpoint, ognuno con la sua prova: ogni checkpoint e ogni sfida fanno punti, e la classifica si decide sui punti, non su chi arriva prima. Noi eravamo il Sloth’s Team, i bradipi: il nome era una presa in giro, visto come è andata.',
      ],
    },
    video: {
      titolo: 'Il film della gara',
      testo: 'Un minuto del montaggio fatto con i nostri video, giorno per giorno sulla mappa d’Europa.',
      etichetta: 'Il montaggio del Sloth’s Team al Red Bull Can You Make It 2024',
      reel: 'Il reel di Red Bull Belgio al checkpoint di Bruxelles',
    },
    giorniTitolo: 'Giorno per giorno',
    checkpointLabel: 'Checkpoint',
    giorni: [
      { giorno: 'Giorno 1 · 21 maggio', tratta: 'Barcellona → Marsiglia', testo: 'Partenza sotto l’arco Red Bull con la mappa d’Europa in mano. Bus verso la Francia, controllo della gendarmeria al confine e arrivo a Marsiglia quasi a mezzanotte: la notte la passiamo in giro per la città.' },
      { giorno: 'Giorno 2 · 22 maggio', tratta: 'Marsiglia → Nizza → Torino → Milano', checkpoint: 'Marsiglia', testo: 'Alba sulle scalinate della stazione Saint-Charles, poi il Vieux-Port e il checkpoint. Da Nizza il treno per Torino, da Torino a Milano, e finalmente un letto.' },
      { giorno: 'Giorno 3 · 23 maggio', tratta: 'Milano → Venezia', checkpoint: 'Venezia', testo: 'Flixbus la mattina, checkpoint a Venezia nel pomeriggio. La sera si organizzano i voli per il giorno dopo e ci concediamo uno spritz di gruppo.' },
      { giorno: 'Giorno 4 · 24 maggio', tratta: 'Venezia → Bruxelles → Lille', checkpoint: 'Bruxelles', testo: 'Notte in un bar di Venezia con il cartello «Berlin», volo la mattina. A Bruxelles la prova è nel furgoncino dei waffle, con il videomaker di Red Bull che ci riprende. In serata siamo terzi in classifica.' },
      { giorno: 'Giorno 5 · 25 maggio', tratta: 'Lille → Parigi → Vienna', checkpoint: 'Lille', testo: 'Caccia al checkpoint per le vie di Lille, poi Parigi e un volo da Beauvais fino a Vienna. Sempre terzi, ma i punti salgono.' },
      { giorno: 'Giorno 6 · 26 maggio', tratta: 'Vienna → Praga → treno notturno', checkpoint: 'Praga', testo: 'Il checkpoint di Praga è una tenda Red Bull in un parco. Al tramonto il Ponte Carlo, poi il treno della sera verso Amburgo.' },
      { giorno: 'Giorno 7 · 27 maggio', tratta: 'Amburgo → Münster → Hannover', checkpoint: 'Amburgo e Münster', testo: 'Ad Amburgo la prova è arrampicarsi sull’albero di un veliero. Poi Münster, secondo checkpoint della giornata, e Hannover: il checkpoint sull’acqua chiudeva alle 17, siamo arrivati alle 18. La serata la passiamo con i vigili del fuoco in caserma.' },
      { giorno: 'Giorno 8 · 28 maggio', tratta: 'Hannover → Lipsia → Berlino', testo: 'Flixbus alle tre di notte, Lipsia all’alba con la stazione piena di lattine, e Berlino nel pomeriggio. «You made it!»: secondi assoluti.' },
    ],
    fotoTitolo: 'Le foto',
    foto: foto([
      'Il Sloth’s Team e le altre squadre italiane sotto l’arco di partenza a Barcellona',
      'Selfie di partenza a Barcellona, cappelli da pescatore e occhiali da sole',
      'Il cartello del checkpoint di Marsiglia',
      'Il cartello del checkpoint di Venezia tra le case e i panni stesi',
      'Spritz di gruppo a Venezia la sera del terzo giorno',
      'Urla di gioia per le vie di Lille durante la caccia al checkpoint',
      'Il Sloth’s Team al checkpoint di Lille',
      'La tenda Red Bull del checkpoint di Praga',
      'Al tramonto sul Ponte Carlo di Praga',
      'Selfie davanti alla stazione di Lipsia, l’ultima mattina',
    ]),
    lezioni: {
      titolo: 'Cosa mi ha cambiato',
      voci: [
        'Ti cambia il modo di guardare le cose e di viaggiare: non vedi più solo i posti, vedi le persone che ti possono aiutare ad arrivarci.',
        'Ti fa perdere la paura e la vergogna di chiedere: un passaggio, un biglietto, un posto dove dormire.',
        'Ricevere un no non è un problema: si ringrazia e si chiede al prossimo.',
        'La gente, a volte, è molto più gentile di quello che si pensa.',
      ],
    },
    nonSponsor: 'Questa pagina non è sponsorizzata: Red Bull non mi ha chiesto né pagato niente per scriverla. (Magari, eh. Red Bull, se un giorno voleste sponsorizzare, nessun problema.)',
    chiusura: { titolo: 'Dopo una settimana così, un viaggio normale sembra facile', testo: 'Tutti gli itinerari del sito, giorno per giorno, con prezzi ed errori da non ripetere.', cta: 'Esplora i viaggi' },
    home: {
      occhiello: 'Red Bull Can You Make It? 2024',
      titolo: 'Barcellona–Berlino senza soldi, pagando con le lattine',
      testo: 'Otto giorni, 16 città, 7 checkpoint e un secondo posto assoluto con il Sloth’s Team. La prova che sono un po’ matto.',
      cta: 'Guarda com’è andata',
    },
  },
  en: {
    seoTitle: 'Red Bull Can You Make It 2024: Barcelona to Berlin on cans',
    seoDescription:
      'Eight days from Barcelona to Berlin paying only with cans of Red Bull: the 16 cities, the 7 checkpoints and how the Sloth’s Team finished second at Red Bull Can You Make It 2024.',
    eyebrow: 'Red Bull Can You Make It? · 2024',
    titolo: 'Barcelona to Berlin in eight days, paying in cans',
    lead:
      'No money, no cards: the only currency is cans of Red Bull. With the Sloth’s Team we crossed 16 cities and 7 checkpoints and finished second. If you were wondering how crazy I am, start here.',
    heroAlt: 'The Sloth’s Team under the Red Bull start arch in Barcelona, holding a “Berlin” sign',
    numeri: [
      { valore: '8', etichetta: 'days, 21 to 28 May 2024' },
      { valore: '16', etichetta: 'cities crossed' },
      { valore: '7', etichetta: 'checkpoints taken' },
      { valore: '2nd', etichetta: 'overall, 148 points off first place' },
    ],
    cosaE: {
      titolo: 'What Can You Make It is',
      paragrafi: [
        'It is Red Bull’s travel race for teams of three students: everyone starts from the same place and has a week to reach the finish without spending their own money. Instead of a wallet you get a stock of Red Bull cans, which you trade with the people you meet for a ride, a ticket, a bed or a meal.',
        'Along the way there are checkpoints, each with its own challenge: every checkpoint and every challenge scores points, and the ranking is decided on points, not on who arrives first. We were the Sloth’s Team: the name turned out to be a joke, given how it went.',
      ],
    },
    video: {
      titolo: 'The race film',
      testo: 'One minute of the edit made from our own videos, day by day on the map of Europe.',
      etichetta: 'The Sloth’s Team edit from Red Bull Can You Make It 2024',
      reel: 'Red Bull Belgium’s reel from the Brussels checkpoint',
    },
    giorniTitolo: 'Day by day',
    checkpointLabel: 'Checkpoint',
    giorni: [
      { giorno: 'Day 1 · 21 May', tratta: 'Barcelona → Marseille', testo: 'Start under the Red Bull arch with the map of Europe in hand. A bus into France, a gendarmerie check at the border and Marseille close to midnight: we spend the night walking the city.' },
      { giorno: 'Day 2 · 22 May', tratta: 'Marseille → Nice → Turin → Milan', checkpoint: 'Marseille', testo: 'Sunrise on the steps of Saint-Charles station, then the Vieux-Port and the checkpoint. From Nice the train to Turin, from Turin to Milan, and at last a bed.' },
      { giorno: 'Day 3 · 23 May', tratta: 'Milan → Venice', checkpoint: 'Venice', testo: 'Flixbus in the morning, the Venice checkpoint in the afternoon. In the evening we sort out the next day’s flights and treat ourselves to a round of spritz.' },
      { giorno: 'Day 4 · 24 May', tratta: 'Venice → Brussels → Lille', checkpoint: 'Brussels', testo: 'A night in a Venice bar with our “Berlin” sign, a flight in the morning. In Brussels the challenge is in the waffle van, with Red Bull’s videographer filming us. By evening we are third.' },
      { giorno: 'Day 5 · 25 May', tratta: 'Lille → Paris → Vienna', checkpoint: 'Lille', testo: 'A hunt for the checkpoint through the streets of Lille, then Paris and a flight from Beauvais to Vienna. Still third, but the points keep climbing.' },
      { giorno: 'Day 6 · 26 May', tratta: 'Vienna → Prague → night train', checkpoint: 'Prague', testo: 'The Prague checkpoint is a Red Bull tent in a park. Charles Bridge at sunset, then the evening train towards Hamburg.' },
      { giorno: 'Day 7 · 27 May', tratta: 'Hamburg → Münster → Hanover', checkpoint: 'Hamburg and Münster', testo: 'In Hamburg the challenge is climbing the mast of a sailing ship. Then Münster, the day’s second checkpoint, and Hanover: the water challenge closed at 5 pm and we got there at 6. We spend the evening with the firefighters at their station.' },
      { giorno: 'Day 8 · 28 May', tratta: 'Hanover → Leipzig → Berlin', testo: 'A Flixbus at three in the morning, Leipzig at dawn with a station full of cans, and Berlin in the afternoon. “You made it!”: second overall.' },
    ],
    fotoTitolo: 'The photos',
    foto: foto([
      'The Sloth’s Team and the other Italian teams under the start arch in Barcelona',
      'Start selfie in Barcelona, bucket hats and sunglasses',
      'The Marseille checkpoint sign',
      'The Venice checkpoint sign among the houses and the washing lines',
      'A round of spritz in Venice on the third evening',
      'Shouting for joy in the streets of Lille during the checkpoint hunt',
      'The Sloth’s Team at the Lille checkpoint',
      'The Red Bull tent at the Prague checkpoint',
      'Sunset on Charles Bridge in Prague',
      'Selfie outside Leipzig station on the last morning',
    ]),
    lezioni: {
      titolo: 'What it changed in me',
      voci: [
        'It changes the way you look at things and the way you travel: you stop seeing only places and start seeing the people who can help you get there.',
        'It takes away the fear and the embarrassment of asking: for a ride, a ticket, a place to sleep.',
        'Getting a no is not a problem: you say thanks and ask the next person.',
        'People are sometimes much kinder than you think.',
      ],
    },
    nonSponsor: 'This page is not sponsored: Red Bull did not ask me or pay me anything to write it. (I wish. Red Bull, if you ever feel like sponsoring, no problem at all.)',
    chiusura: { titolo: 'After a week like that, a normal trip feels easy', testo: 'Every itinerary on the site, day by day, with prices and mistakes not to repeat.', cta: 'Explore the trips' },
    home: {
      occhiello: 'Red Bull Can You Make It? 2024',
      titolo: 'Barcelona to Berlin with no money, paying in cans',
      testo: 'Eight days, 16 cities, 7 checkpoints and second place overall with the Sloth’s Team. Proof that I am a little crazy.',
      cta: 'See how it went',
    },
  },
  es: {
    seoTitle: 'Red Bull Can You Make It 2024: Barcelona–Berlín con latas',
    seoDescription:
      'Ocho días de Barcelona a Berlín pagando solo con latas de Red Bull: las 16 ciudades, los 7 checkpoints y cómo el Sloth’s Team quedó segundo en el Red Bull Can You Make It 2024.',
    eyebrow: 'Red Bull Can You Make It? · 2024',
    titolo: 'Barcelona–Berlín en ocho días, pagando con latas',
    lead:
      'Sin dinero ni tarjetas: la única moneda son las latas de Red Bull. Con el Sloth’s Team cruzamos 16 ciudades y 7 checkpoints y quedamos segundos. Si te preguntabas lo loco que estoy, empieza por aquí.',
    heroAlt: 'El Sloth’s Team bajo el arco de salida de Red Bull en Barcelona, con el cartel «Berlin»',
    numeri: [
      { valore: '8', etichetta: 'días, del 21 al 28 de mayo de 2024' },
      { valore: '16', etichetta: 'ciudades recorridas' },
      { valore: '7', etichetta: 'checkpoints conseguidos' },
      { valore: '2.º', etichetta: 'puesto absoluto, a 148 puntos de los primeros' },
    ],
    cosaE: {
      titolo: 'Qué es el Can You Make It',
      paragrafi: [
        'Es la carrera de viaje de Red Bull para equipos de tres estudiantes: todos salen del mismo punto y tienen una semana para llegar a la meta sin gastar dinero propio. En lugar de cartera hay una reserva de latas de Red Bull, que cambias con la gente que encuentras por un viaje, un billete, una cama o una comida.',
        'Por el camino hay checkpoints, cada uno con su prueba: cada checkpoint y cada reto suman puntos, y la clasificación se decide por puntos, no por quién llega antes. Nosotros éramos el Sloth’s Team, los perezosos: el nombre acabó siendo una broma, visto cómo fue.',
      ],
    },
    video: {
      titolo: 'La película de la carrera',
      testo: 'Un minuto del montaje hecho con nuestros vídeos, día a día sobre el mapa de Europa.',
      etichetta: 'El montaje del Sloth’s Team en el Red Bull Can You Make It 2024',
      reel: 'El reel de Red Bull Bélgica en el checkpoint de Bruselas',
    },
    giorniTitolo: 'Día a día',
    checkpointLabel: 'Checkpoint',
    giorni: [
      { giorno: 'Día 1 · 21 de mayo', tratta: 'Barcelona → Marsella', testo: 'Salida bajo el arco de Red Bull con el mapa de Europa en la mano. Autobús hacia Francia, control de la gendarmería en la frontera y llegada a Marsella casi a medianoche: pasamos la noche dando vueltas por la ciudad.' },
      { giorno: 'Día 2 · 22 de mayo', tratta: 'Marsella → Niza → Turín → Milán', checkpoint: 'Marsella', testo: 'Amanecer en la escalinata de la estación Saint-Charles, luego el Vieux-Port y el checkpoint. Desde Niza el tren a Turín, de Turín a Milán y, por fin, una cama.' },
      { giorno: 'Día 3 · 23 de mayo', tratta: 'Milán → Venecia', checkpoint: 'Venecia', testo: 'Flixbus por la mañana, checkpoint en Venecia por la tarde. Por la noche organizamos los vuelos del día siguiente y nos damos un spritz en grupo.' },
      { giorno: 'Día 4 · 24 de mayo', tratta: 'Venecia → Bruselas → Lille', checkpoint: 'Bruselas', testo: 'Noche en un bar de Venecia con el cartel «Berlin», vuelo por la mañana. En Bruselas la prueba es en la furgoneta de los gofres, con el videógrafo de Red Bull grabándonos. Por la noche vamos terceros.' },
      { giorno: 'Día 5 · 25 de mayo', tratta: 'Lille → París → Viena', checkpoint: 'Lille', testo: 'Caza del checkpoint por las calles de Lille, luego París y un vuelo desde Beauvais hasta Viena. Seguimos terceros, pero los puntos suben.' },
      { giorno: 'Día 6 · 26 de mayo', tratta: 'Viena → Praga → tren nocturno', checkpoint: 'Praga', testo: 'El checkpoint de Praga es una carpa de Red Bull en un parque. Al atardecer el Puente de Carlos y luego el tren de la noche hacia Hamburgo.' },
      { giorno: 'Día 7 · 27 de mayo', tratta: 'Hamburgo → Münster → Hannover', checkpoint: 'Hamburgo y Münster', testo: 'En Hamburgo la prueba es trepar al mástil de un velero. Luego Münster, segundo checkpoint del día, y Hannover: la prueba en el agua cerraba a las 17 y llegamos a las 18. Pasamos la noche con los bomberos en su cuartel.' },
      { giorno: 'Día 8 · 28 de mayo', tratta: 'Hannover → Leipzig → Berlín', testo: 'Flixbus a las tres de la madrugada, Leipzig al amanecer con la estación llena de latas y Berlín por la tarde. «You made it!»: segundos absolutos.' },
    ],
    fotoTitolo: 'Las fotos',
    foto: foto([
      'El Sloth’s Team y los otros equipos italianos bajo el arco de salida en Barcelona',
      'Selfi de salida en Barcelona, gorros de pescador y gafas de sol',
      'El cartel del checkpoint de Marsella',
      'El cartel del checkpoint de Venecia entre las casas y la ropa tendida',
      'Spritz en grupo en Venecia la noche del tercer día',
      'Gritos de alegría por las calles de Lille durante la caza del checkpoint',
      'El Sloth’s Team en el checkpoint de Lille',
      'La carpa de Red Bull del checkpoint de Praga',
      'Al atardecer en el Puente de Carlos de Praga',
      'Selfi delante de la estación de Leipzig, la última mañana',
    ]),
    lezioni: {
      titolo: 'Lo que me cambió',
      voci: [
        'Te cambia la forma de ver las cosas y de viajar: ya no ves solo lugares, ves a las personas que pueden ayudarte a llegar.',
        'Te quita el miedo y la vergüenza de pedir: un viaje, un billete, un sitio donde dormir.',
        'Recibir un no no es un problema: das las gracias y preguntas al siguiente.',
        'La gente, a veces, es mucho más amable de lo que se piensa.',
      ],
    },
    nonSponsor: 'Esta página no está patrocinada: Red Bull no me ha pedido ni pagado nada por escribirla. (Ojalá. Red Bull, si algún día queréis patrocinar, ningún problema.)',
    chiusura: { titolo: 'Después de una semana así, un viaje normal parece fácil', testo: 'Todos los itinerarios de la web, día a día, con precios y errores que no repetir.', cta: 'Explora los viajes' },
    home: {
      occhiello: 'Red Bull Can You Make It? 2024',
      titolo: 'Barcelona–Berlín sin dinero, pagando con latas',
      testo: 'Ocho días, 16 ciudades, 7 checkpoints y un segundo puesto absoluto con el Sloth’s Team. La prueba de que estoy un poco loco.',
      cta: 'Mira cómo fue',
    },
  },
}
