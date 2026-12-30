import Link from '@/components/ui/Link'
import { getAllPaesi } from '@/lib/geo'
import { getAllMeraviglie } from '@/lib/meraviglie'
import { Marchio } from './Marchio'
import { AREE } from '@/lib/aree'
import { NavPrincipale, type GruppoMenu, type Menu } from './NavPrincipale'
import { Ricerca } from './Ricerca'
import { SalvatiContatore } from './SalvatiContatore'
import { SelettoreLingua } from './SelettoreLingua'
import { Testata } from './Testata'
import { linguaCorrente } from '@/lib/i18n/server'
import { LOCALE, type Lingua } from '@/lib/i18n/config'

const T = {
  it: {
    aree: {
      Asia: 'Asia',
      Europa: 'Europa',
      'Africa e Medio Oriente': 'Africa e Medio Oriente',
      'Nord e Centro America': 'Nord e Centro America',
      'Sud America': 'Sud America',
    },
    viaggi: 'Viaggi',
    destinazioni: 'Destinazioni',
    chiSono: 'Chi sono',
    quando: 'Quando andare',
    guide: 'Guide PDF',
    quiz: 'Dove vado?',
    consigli: 'Consigli',
    meraviglie: 'Meraviglie',
    tuttiPaesi: 'Tutti i Paesi',
    tuttaArea: (a: string) => `Tutto su ${a}: Paesi e destinazioni`,
    sette: 'Le sette meraviglie',
    salta: 'Vai al contenuto',
  },
  en: {
    aree: {
      Asia: 'Asia',
      Europa: 'Europe',
      'Africa e Medio Oriente': 'Africa & Middle East',
      'Nord e Centro America': 'North & Central America',
      'Sud America': 'South America',
    },
    viaggi: 'Trips',
    destinazioni: 'Destinations',
    chiSono: 'About',
    quando: 'When to go',
    guide: 'PDF guides',
    quiz: 'Where should I go?',
    consigli: 'Tips',
    meraviglie: 'Wonders',
    tuttiPaesi: 'All countries',
    tuttaArea: (a: string) => `All of ${a}: countries and destinations`,
    sette: 'The seven wonders',
    salta: 'Skip to content',
  },
  es: {
    aree: {
      Asia: 'Asia',
      Europa: 'Europa',
      'Africa e Medio Oriente': 'África y Oriente Medio',
      'Nord e Centro America': 'Norte y Centroamérica',
      'Sud America': 'Sudamérica',
    },
    viaggi: 'Viajes',
    destinazioni: 'Destinos',
    chiSono: 'Sobre mí',
    quando: 'Cuándo ir',
    guide: 'Guías PDF',
    quiz: '¿A dónde voy?',
    consigli: 'Consejos',
    meraviglie: 'Maravillas',
    tuttiPaesi: 'Todos los países',
    tuttaArea: (a: string) => `Todo ${a}: países y destinos`,
    sette: 'Las siete maravillas',
    salta: 'Ir al contenido',
  },
} satisfies Record<Lingua, { aree: Record<string, string>; viaggi: string; destinazioni: string; chiSono: string; quando: string; guide: string; quiz: string; consigli: string; meraviglie: string; tuttiPaesi: string; tuttaArea: (a: string) => string; sette: string; salta: string }>


/* Testata: marchio a macchina da scrivere a sinistra, a destra il menu
 * (Viaggi, Destinazioni con aree e Paesi, Quando andare, Guide PDF, Dove vado?, Chi sono), la bandierina della lingua,
 * «Cerca» e il cuore dei salvati, filo sotto. Non sticky nelle pagine interne:
 * StickyTableOfContents porta l'orientamento nelle pagine lunghe. Nella Home è fissa e
 * trasparente sopra il video finché non si scorre (Testata.tsx). */
export async function Header() {
  const lingua = await linguaCorrente()
  const t = T[lingua]
  const paesi = getAllPaesi(lingua)
  const gruppi: GruppoMenu[] = AREE.map((a) => ({
    nome: a.nome[lingua],
    // il nome dell'area porta alla sua pagina con tutte le card; il passaggio del mouse apre l'elenco dei Paesi
    href: `/aree/${a.slug}`,
    voci: paesi
      .filter((p) => a.continenti.includes(p.continente))
      .sort((x, y) => x.nome.localeCompare(y.nome, LOCALE[lingua].html))
      .map((p) => ({ nome: p.nome, href: `/destinazioni/${p.slug}` })),
    tutti: { nome: t.tuttaArea(a.nome[lingua]), href: `/aree/${a.slug}` },
  })).filter((g) => g.voci.length > 0)

  // l'Amazzonia attraversa più Paesi: ha la sua pagina, in cima al Sud America
  const sud = gruppi[AREE.findIndex((a) => a.slug === 'sud-america')]
  sud?.voci.unshift({ nome: { it: 'Amazzonia', en: 'Amazon', es: 'Amazonía' }[lingua], href: '/amazzonia' })

  const menu: Menu = {
    viaggi: { nome: t.viaggi, href: '/viaggi' },
    destinazioni: { nome: t.destinazioni, href: '/destinazioni', aree: gruppi },
    meraviglie: {
      nome: t.meraviglie,
      href: '/meraviglie',
      voci: getAllMeraviglie(lingua).map((m) => ({ nome: m.nome, href: `/meraviglie/${m.slug}` })),
      tutti: { nome: t.sette, href: '/meraviglie' },
    },
    // gli articoli «Quando andare» sono una sezione dell'indice dei Consigli (ancora del tema)
    quando: { nome: t.quando, href: '/consigli#tema-quando' },
    guide: { nome: t.guide, href: '/guide-pdf' },
    quiz: { nome: t.quiz, href: '/dove-vado' },
    chiSono: { nome: t.chiSono, href: '/chi-sono' },
    consigli: { nome: t.consigli, href: '/consigli' },
  }

  return (
    <Testata>
      {/* primo elemento della pagina: compare solo col Tab e porta a <main id="contenuto"> */}
      <a href="#contenuto" className="salta-al-contenuto">
        {t.salta}
      </a>
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-2 px-3 py-4 min-[360px]:gap-x-3 min-[360px]:px-4 sm:px-8 lg:px-12 xl:gap-x-6 2xl:gap-x-10">
        <Link href="/" className="relative shrink-0 after:absolute after:inset-x-0 after:-inset-y-3 after:content-[''] text-[min(1.2rem,4.6vw)] text-ink max-[359px]:text-[min(0.9rem,4.4vw)] min-[420px]:text-[min(1.35rem,4.8vw)] sm:text-[min(1.6rem,4.4vw)] xl:text-[1.35rem] min-[1680px]:text-[1.6rem]">
          <Marchio />
        </Link>
        <div className="flex shrink-0 items-center gap-x-1 min-[420px]:gap-x-3 sm:gap-x-5 xl:gap-x-4 2xl:gap-x-5">
          <NavPrincipale menu={menu} />
          <SelettoreLingua className="hidden min-[540px]:flex" />
          <Ricerca />
          <SalvatiContatore />
        </div>
      </div>
    </Testata>
  )
}
