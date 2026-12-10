import type { Metadata } from 'next'
import Image from 'next/image'
import Link from '@/components/ui/Link'
import { ArrowRight, ArrowUpRight, Flag } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { JsonLd } from '@/components/JsonLd'
import { HOME } from '@/lib/i18n/briciole'
import { pageMetadata } from '@/lib/seo'
import { breadcrumbJsonLd } from '@/lib/structured-data'
import { linguaCorrente } from '@/lib/i18n/server'
import { CYMI, CYMI_FOTO, CYMI_REEL, CYMI_VIDEO } from '@/content/red-bull-cymi'

/*
 * Red Bull Can You Make It? 2024 con il Sloth's Team: apertura con la foto della partenza,
 * i numeri, cos'è la gara, il film (un minuto, muto), gli otto giorni, le foto e cosa mi ha
 * cambiato. Testi in src/content/red-bull-cymi.ts. Indirizzo uguale in tutte le lingue.
 */

const PERCORSO = '/red-bull-can-you-make-it'

export async function generateMetadata(): Promise<Metadata> {
  const lingua = await linguaCorrente()
  const t = CYMI[lingua]
  return pageMetadata({
    title: t.seoTitle,
    description: t.seoDescription,
    path: PERCORSO,
    type: 'article',
    lingua,
  })
}

export default async function RedBullCymiPage() {
  const lingua = await linguaCorrente()
  const t = CYMI[lingua]

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ nome: HOME[lingua], percorso: '/' }, { nome: 'Red Bull Can You Make It', percorso: PERCORSO }], lingua)} />
      <PageHeader
        pieno
        grande
        crumbs={[{ label: HOME[lingua], href: '/' }, { label: 'Red Bull Can You Make It' }]}
        eyebrow={t.eyebrow}
        title={t.titolo}
        lead={<p>{t.lead}</p>}
        media={{ tipo: 'foto', src: `${CYMI_FOTO}/partenza-barcellona-arco.webp`, alt: t.heroAlt }}
      />

      {/* i numeri della gara */}
      <section aria-label={t.eyebrow} className="border-b-2 border-ink bg-cream">
        <Container largo>
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {t.numeri.map((n, i) => (
              <div key={n.etichetta} className={`flex flex-col-reverse gap-1.5 py-6 sm:py-8 ${i % 2 ? 'border-l border-ink/20 pl-4 sm:pl-8' : 'pr-4 sm:pr-8'} ${i > 1 ? 'border-t border-ink/20 lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l lg:pl-8' : ''}`}>
                <dt className="text-sm leading-snug text-stone">{n.etichetta}</dt>
                <dd className="numero-editoriale text-ink">{n.valore}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="sezione">
        <Container>
          <div className="max-w-3xl">
            <SectionHeading title={t.cosaE.titolo} />
            {t.cosaE.paragrafi.map((p) => (
              <p key={p} className="mt-4 text-lg leading-relaxed text-stone">
                {p}
              </p>
            ))}
          </div>
        </Container>
      </section>

      {/* il film: un minuto, senza audio (la colonna sonora originale non è nostra) */}
      <section aria-labelledby="cymi-video" className="bg-ink text-cream sezione">
        <Container largo>
          <SectionHeading id="cymi-video" title={t.video.titolo} description={t.video.testo} scuro />
          <div className="scheda mt-10 overflow-hidden border-cream bg-black">
            <video
              className="aspect-video w-full"
              src={CYMI_VIDEO.src}
              poster={CYMI_VIDEO.poster}
              controls
              muted
              playsInline
              preload="none"
              aria-label={t.video.etichetta}
            />
          </div>
          <a
            href={CYMI_REEL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-sabbia hover:underline"
          >
            {t.video.reel}
            <ArrowUpRight size={15} aria-hidden />
          </a>
        </Container>
      </section>

      {/* gli otto giorni */}
      <section aria-labelledby="cymi-giorni" className="sezione">
        <Container>
          <SectionHeading id="cymi-giorni" title={t.giorniTitolo} />
          <ol className="mt-10 border-l-2 border-ink">
            {t.giorni.map((g, i) => (
              <li key={g.giorno} className="relative pb-10 pl-7 last:pb-0 sm:pl-10">
                <span aria-hidden className={`absolute -left-[9px] top-1.5 size-4 border-2 border-ink ${i === t.giorni.length - 1 ? 'bg-rosso' : 'bg-cream'}`} />
                <p className="occhiello">{g.giorno}</p>
                <h3 className="titolo-scheda mt-2 text-alpine">{g.tratta}</h3>
                {g.checkpoint && (
                  <p className="mt-2 inline-flex items-center gap-1.5 border border-ink/20 bg-white px-2 py-0.5 text-xs font-semibold text-ink">
                    <Flag size={13} aria-hidden className="text-rosso" />
                    {t.checkpointLabel}: {g.checkpoint}
                  </p>
                )}
                <p className="mt-3 max-w-[65ch] leading-relaxed text-stone">{g.testo}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* le foto */}
      <section aria-labelledby="cymi-foto" className="border-t border-alpine/10 bg-cream-dark/40 sezione">
        <Container largo>
          <SectionHeading id="cymi-foto" title={t.fotoTitolo} />
          <ul className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-5">
            {t.foto.map((f) => (
              <li key={f.file}>
                <figure className="scheda-foto aspect-[3/4] border-2 border-ink">
                  <Image src={f.file} alt={f.alt} fill sizes="(min-width: 1024px) 18vw, 45vw" className="object-cover" />
                </figure>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* cosa mi ha cambiato, e la nota sugli sponsor */}
      <section aria-labelledby="cymi-lezioni" className="sezione">
        <Container>
          <SectionHeading id="cymi-lezioni" title={t.lezioni.titolo} />
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {t.lezioni.voci.map((v, i) => (
              <li key={v} className="scheda flex gap-4 bg-white p-5 sm:p-6">
                <span aria-hidden className="numero-editoriale !text-3xl text-rosso">
                  {i + 1}
                </span>
                <p className="text-lg leading-relaxed text-ink">{v}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-[70ch] border-t border-ink/20 pt-5 text-sm leading-relaxed text-stone">{t.nonSponsor}</p>
        </Container>
      </section>

      <section className="bg-ink text-cream sezione">
        <Container>
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="max-w-xl font-display text-3xl font-extrabold leading-[1.02] tracking-[-0.03em] text-balance sm:text-4xl">{t.chiusura.titolo}</p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-cream/75">{t.chiusura.testo}</p>
            </div>
            <Link href="/viaggi" className="btn btn-primario shrink-0">
              {t.chiusura.cta}
              <ArrowRight size={15} aria-hidden />
            </Link>
          </div>
        </Container>
      </section>
    </>
  )
}
