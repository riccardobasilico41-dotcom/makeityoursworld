import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import Link from '@/components/ui/Link'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/Reveal'
import { CYMI, CYMI_FOTO } from '@/content/red-bull-cymi'
import type { Lingua } from '@/lib/i18n/config'

/** Fascia scura della Home che porta alla pagina del Red Bull Can You Make It 2024. */
export function CymiHome({ lingua }: { lingua: Lingua }) {
  const t = CYMI[lingua].home
  return (
    <section aria-labelledby="cymi-home" className="bg-ink text-cream sezione">
      <Container largo>
        <Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div>
              <p className="occhiello !text-sabbia">{t.occhiello}</p>
              <h2 id="cymi-home" className="mt-3 font-display text-[clamp(2rem,1.3rem+2.8vw,3.75rem)] font-extrabold leading-[0.97] tracking-[-0.04em] text-balance">
                {t.titolo}
              </h2>
              <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-cream/85">{t.testo}</p>
              <Link href="/red-bull-can-you-make-it" className="btn btn-primario mt-8">
                {t.cta}
                <ArrowRight size={15} aria-hidden />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {['checkpoint-venezia', 'lille-caccia'].map((f, i) => (
                <div key={f} className={`scheda-foto aspect-[3/4] border-2 border-cream ${i === 1 ? 'mt-10' : ''}`}>
                  <Image src={`${CYMI_FOTO}/${f}.webp`} alt="" fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
