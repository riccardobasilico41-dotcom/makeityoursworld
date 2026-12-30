import { HeroVideo } from './HeroVideo'
import { HeroFinder } from './HeroFinder'
import { linguaCorrente } from '@/lib/i18n/server'
import type { Lingua } from '@/lib/i18n/config'

const T = {
  it: {
    label: 'Runaway: montaggio video dei nostri viaggi in giro per il mondo',
    titolo: ['Il mondo ti aspetta.', 'Vivilo a modo tuo.'],
  },
  en: {
    label: 'Runaway: a video montage of our trips around the world',
    titolo: ['The world awaits.', 'Go make it yours.'],
  },
  es: {
    label: 'Runaway: montaje de vídeo de nuestros viajes por el mundo',
    titolo: ['El mundo te espera.', 'Vívelo a tu manera.'],
  },
} satisfies Record<Lingua, { label: string; titolo: [string, string] }>

/**
 * Apertura della Home: il montaggio «Runaway» dei nostri viaggi a tutto schermo (90 % della
 * finestra su schermi orizzontali), con la testata trasparente sopra (Testata.tsx). Il
 * fotogramma d'apertura (poster) è l'elemento LCP; il video parte dopo il caricamento e con
 * «riduci movimento» resta fermo sul poster. Nessuna etichetta di luogo: il montaggio passa da
 * un viaggio all'altro, non c'è un posto solo da nominare.
 *
 * Titolo in serif editoriale (seconda riga in corsivo), una riga di testo, una sola ricerca e due
 * link sobri. I filtri per durata, mese e interessi sono nella sezione subito sotto
 * (ScopertaHome). Sul telefono in verticale il video resta 16:9 a tutta larghezza (niente
 * ritaglio) sotto la testata, e il testo prosegue sul fondo scuro.
 *
 * Nel DOM il testo viene prima del video: H1, ricerca e link sono i primi elementi raggiunti col
 * Tab, il pulsante di pausa subito dopo.
 */
export const HERO_VIDEO = {
  src: '/videos/runaway-hero-75s.mp4',
  srcMobile: '/videos/runaway-hero-mobile-40s.mp4',
  poster: '/videos/runaway-hero-poster.jpg',
  /** Secondi dell'apertura del video con il titolo «WORLD. make it yours»: solo un velo più scuro, il testo resta visibile. */
  introFino: 17,
}

export async function CinematicHero({ subtext, nViaggi }: { subtext: string; nViaggi: number }) {
  const t = T[await linguaCorrente()]
  const [prima, seconda] = t.titolo

  return (
    <section className="entra-pagina group/hero relative isolate flex flex-col overflow-hidden bg-ink pt-[4.75rem] text-cream landscape:md:h-[90svh] landscape:md:min-h-[36rem] landscape:md:pt-0">
      {/* Testo: in basso a sinistra sopra il video su schermi orizzontali, sotto il video sul telefono. */}
      <div className="relative z-20 px-5 pt-6 pb-10 sm:px-8 sm:pt-8 landscape:md:mt-auto landscape:md:px-12 landscape:md:pt-0 landscape:md:pb-14 landscape:md:pr-28 landscape:xl:px-16 landscape:xl:pb-16">
        <h1 className="entra-guida titolo-hero max-w-[16ch] text-cream">
          <span className="block">{prima}</span>
          <span className="titolo-hero-seconda block">{seconda}</span>
        </h1>
        <p className="entra-segue mt-5 max-w-[44ch] text-base leading-relaxed text-cream sm:text-lg">{subtext}</p>
        <div className="entra-coda mt-7 sm:mt-8">
          <HeroFinder nViaggi={nViaggi} />
        </div>
      </div>

      <div className="relative order-first aspect-video w-full landscape:md:absolute landscape:md:inset-0 landscape:md:aspect-auto landscape:md:h-full">
        <HeroVideo
          src={HERO_VIDEO.src}
          srcMobile={HERO_VIDEO.srcMobile}
          poster={HERO_VIDEO.poster}
          label={t.label}
          introFino={HERO_VIDEO.introFino}
        />
        {/* Leggibilità senza spegnere il video: in alto un velo leggero per la testata, in basso a
            sinistra (dove sta il testo) uno più deciso; a destra il fotogramma resta pieno. */}
        <div aria-hidden="true" className="velo-hero pointer-events-none absolute inset-0 z-10" />
        {/* Durante l'apertura del video («WORLD. make it yours») il fotogramma si abbassa:
            il titolo del video resta un effetto di sfondo e non compete con H1 e ricerca. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-ink/0 transition-colors duration-700 motion-reduce:transition-none landscape:md:group-data-[intro=true]/hero:bg-ink/45"
        />
      </div>
    </section>
  )
}
