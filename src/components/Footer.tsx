import Link from '@/components/ui/Link'
import { Container } from './ui/Container'
import { siteConfig, socialPubblici } from '@/lib/site-config'
import { Marchio } from './Marchio'
import { linguaCorrente } from '@/lib/i18n/server'
import { SITO } from '@/lib/i18n/sito'
import type { Lingua } from '@/lib/i18n/config'

const T = {
  it: {
    dopoTagline: 'con tappe giorno per giorno, consigli pratici e ricordi da rileggere.',
    viaggi: 'Tutti i viaggi',
    destinazioni: 'Tutte le destinazioni',
    attrezzatura: 'Cosa portare',
    consigli: 'Consigli di viaggio',
    guide: 'Guide PDF',
    lavoriamo: 'Lavoriamo insieme',
    chiSono: 'Chi sono',
    comeLavoro: 'Come lavoro',
    appunti: 'Appunti di viaggio personali.',
    trasparenza: 'Trasparenza',
    privacy: 'Privacy',
    cookie: 'Cookie',
    crediti: 'Crediti fotografici',
  },
  en: {
    dopoTagline: 'with day-by-day stops, practical tips and memories to reread.',
    viaggi: 'All trips',
    destinazioni: 'All destinations',
    attrezzatura: 'What to pack',
    consigli: 'Travel tips',
    guide: 'PDF guides',
    lavoriamo: 'Work with me',
    chiSono: 'About',
    comeLavoro: 'How I work',
    appunti: 'Personal travel notes.',
    trasparenza: 'Transparency',
    privacy: 'Privacy',
    cookie: 'Cookies',
    crediti: 'Photo credits',
  },
  es: {
    dopoTagline: 'con etapas día a día, consejos prácticos y recuerdos para releer.',
    viaggi: 'Todos los viajes',
    destinazioni: 'Todos los destinos',
    attrezzatura: 'Qué llevar',
    consigli: 'Consejos de viaje',
    guide: 'Guías en PDF',
    lavoriamo: 'Trabajemos juntos',
    chiSono: 'Sobre mí',
    comeLavoro: 'Cómo trabajo',
    appunti: 'Apuntes de viaje personales.',
    trasparenza: 'Transparencia',
    privacy: 'Privacidad',
    cookie: 'Cookies',
    crediti: 'Créditos fotográficos',
  },
} satisfies Record<Lingua, Record<string, string>>

/* Hallmark · footer: Ft1 Mast-headed — wordmark + tagline anchor a single
 * quiet band, a couple of real links beside, colophon below. Replaces the
 * previous Ft3 (3 columns of links + copyright, the other most-recognised
 * AI footer fingerprint) — which also had a real bug: its "Destinazioni /
 * Esperienze / Continenti" links were all hardcoded to /destinazioni/messico
 * regardless of which continent was listed. Ft1 doesn't pretend to a
 * sitemap the site doesn't have yet, so the bug has nowhere to hide. See
 * design.md. */
export async function Footer() {
  const lingua = await linguaCorrente()
  const t = T[lingua]
  return (
    <footer className="mt-24 border-t border-alpine/10 bg-alpine text-cream/90">
      <Container className="flex flex-col items-center gap-3 py-16 text-center">
        <p className="text-[min(1.5rem,7vw)] text-cream">
          <Marchio battuta={false} />
        </p>
        <p className="max-w-md text-sm leading-relaxed text-cream/70">
          {SITO[lingua].tagline} — {t.dopoTagline}
        </p>
        {/* link in fila con il punto in mezzo; ognuno alto 44 px (prima ~20 px, difficili da centrare col dito) */}
        <ul className="mt-2 flex flex-wrap items-center justify-center gap-x-3 text-sm text-cream/70">
          <li className="flex items-center gap-x-3">
            <Link href="/viaggi" className="inline-flex min-h-11 items-center underline decoration-cream/30 underline-offset-4 hover:text-cream hover:decoration-cream">
              {t.viaggi}
            </Link>
          </li>
          <li className="flex items-center gap-x-3">
            <span aria-hidden="true" className="text-cream/30">·</span>
            <Link href="/destinazioni" className="inline-flex min-h-11 items-center underline decoration-cream/30 underline-offset-4 hover:text-cream hover:decoration-cream">
              {t.destinazioni}
            </Link>
          </li>
          <li className="flex items-center gap-x-3">
            <span aria-hidden="true" className="text-cream/30">·</span>
            <Link href="/attrezzatura" className="inline-flex min-h-11 items-center underline decoration-cream/30 underline-offset-4 hover:text-cream hover:decoration-cream">
              {t.attrezzatura}
            </Link>
          </li>
          <li className="flex items-center gap-x-3">
            <span aria-hidden="true" className="text-cream/30">·</span>
            <Link href="/consigli" className="inline-flex min-h-11 items-center underline decoration-cream/30 underline-offset-4 hover:text-cream hover:decoration-cream">
              {t.consigli}
            </Link>
          </li>
          <li className="flex items-center gap-x-3">
            <span aria-hidden="true" className="text-cream/30">·</span>
            <Link href="/guide-pdf" className="inline-flex min-h-11 items-center underline decoration-cream/30 underline-offset-4 hover:text-cream hover:decoration-cream">
              {t.guide}
            </Link>
          </li>
          <li className="flex items-center gap-x-3">
            <span aria-hidden="true" className="text-cream/30">·</span>
            <Link href="/lavoriamo-insieme" className="inline-flex min-h-11 items-center underline decoration-cream/30 underline-offset-4 hover:text-cream hover:decoration-cream">
              {t.lavoriamo}
            </Link>
          </li>
          <li className="flex items-center gap-x-3">
            <span aria-hidden="true" className="text-cream/30">·</span>
            <Link href="/chi-sono" className="inline-flex min-h-11 items-center underline decoration-cream/30 underline-offset-4 hover:text-cream hover:decoration-cream">
              {t.chiSono}
            </Link>
          </li>
          <li className="flex items-center gap-x-3">
            <span aria-hidden="true" className="text-cream/30">·</span>
            <Link href="/come-lavoro" className="inline-flex min-h-11 items-center underline decoration-cream/30 underline-offset-4 hover:text-cream hover:decoration-cream">
              {t.comeLavoro}
            </Link>
          </li>
        </ul>
        {/* social: solo con contatti accesi e URL completi in site-config (nessun link vuoto) */}
        {socialPubblici.length > 0 && (
          <p className="text-sm text-cream/70">
            {socialPubblici.map((r, i) => (
              <span key={r.rete}>
                {i > 0 && <span aria-hidden="true" className="mx-3 text-cream/30">·</span>}
                <a href={r.url} rel="me noopener noreferrer" className="inline-flex min-h-11 items-center capitalize underline decoration-cream/30 underline-offset-4 hover:text-cream">
                  {r.rete}
                </a>
              </span>
            ))}
          </p>
        )}
      </Container>

      <Container className="border-t border-cream/10 py-4 text-center text-xs text-cream/70">
        <p className="flex flex-wrap items-center justify-center gap-x-2">
          <span className="py-3">
            © {new Date().getFullYear()} {siteConfig.shortName}. {t.appunti}
          </span>
          <span aria-hidden="true" className="text-cream/30">·</span>
          <Link href="/trasparenza" className="inline-flex min-h-11 items-center underline decoration-cream/30 underline-offset-4 hover:text-cream">
            {t.trasparenza}
          </Link>
          <span aria-hidden="true" className="text-cream/30">·</span>
          <Link href="/privacy" className="inline-flex min-h-11 items-center underline decoration-cream/30 underline-offset-4 hover:text-cream">
            {t.privacy}
          </Link>
          <span aria-hidden="true" className="text-cream/30">·</span>
          <Link href="/cookie" className="inline-flex min-h-11 items-center underline decoration-cream/30 underline-offset-4 hover:text-cream">
            {t.cookie}
          </Link>
        </p>
      </Container>
    </footer>
  )
}
