import Link from '@/components/ui/Link'
import { ArrowRight } from 'lucide-react'

export type RelatedItem = {
  href: string
  eyebrow: string
  titolo: string
  sottotitolo?: string
}

export function RelatedContent({
  titolo,
  items,
  className = '',
}: {
  titolo: string
  items: RelatedItem[]
  className?: string
}) {
  if (items.length === 0) return null

  return (
    <div className={className}>
      <h2 className="titolo-scheda text-alpine">{titolo}</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-[repeat(auto-fit,minmax(14rem,1fr))]">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="scheda-lista group flex items-start justify-between gap-3 p-5"
          >
            <div className="flex flex-col gap-1.5">
              <p className="occhiello">{item.eyebrow}</p>
              <p className="titolo-scheda text-alpine">{item.titolo}</p>
              {item.sottotitolo && <p className="line-clamp-3 text-sm text-stone">{item.sottotitolo}</p>}
            </div>
            <ArrowRight size={15} aria-hidden className="mt-1 shrink-0 text-rosso transition-transform group-hover:translate-x-0.5" />
          </Link>
        ))}
      </div>
    </div>
  )
}
