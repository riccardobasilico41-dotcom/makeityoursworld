import Link from '@/components/ui/Link'
import Image from 'next/image'
import type { Paese } from '@/lib/types'
import { CTA, CtaScheda } from '@/components/ui/CtaScheda'
import { SIZES } from '@/lib/schede'
import type { Lingua } from '@/lib/i18n/config'

/**
 * Scheda di un Paese (indice Destinazioni, pagine area): foto 16/10, nome, descrizione, invito.
 * `occhiello` è la riga rossa facoltativa sopra il nome (es. «12 destinazioni»).
 */
export function PaeseCard({
  paese,
  lingua,
  occhiello,
  sizes = SIZES.griglia3,
}: {
  paese: Pick<Paese, 'slug' | 'nome' | 'descrizione' | 'heroImage' | 'heroImageAlt'>
  lingua: Lingua
  occhiello?: string
  sizes?: string
}) {
  return (
    <Link href={`/destinazioni/${paese.slug}`} className="scheda-lista group flex h-full w-full flex-col overflow-hidden">
      <div className="scheda-foto aspect-[16/10] shrink-0">
        {paese.heroImage && <Image src={paese.heroImage} alt={paese.heroImageAlt ?? ''} fill sizes={sizes} className="object-cover" />}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        {occhiello && <p className="occhiello">{occhiello}</p>}
        <h3 className="titolo-scheda text-alpine">{paese.nome}</h3>
        <p className="line-clamp-3 text-sm leading-relaxed text-stone">{paese.descrizione}</p>
        <CtaScheda className="mt-auto">{CTA.esplora[lingua]}</CtaScheda>
      </div>
    </Link>
  )
}
