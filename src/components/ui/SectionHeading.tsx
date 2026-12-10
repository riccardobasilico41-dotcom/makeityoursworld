import type { ReactNode } from 'react'

/**
 * Titolo di sezione, l'unico del sito: occhiello rosso facoltativo (`occhiello`), H2 `titolo-sezione`,
 * descrizione facoltativa. `laterale` mette un testo o un link a destra del titolo da sm in su.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  id,
  laterale,
  className = '',
  scuro = false,
}: {
  eyebrow?: ReactNode
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  id?: string
  laterale?: ReactNode
  className?: string
  /** Su fondo scuro: titolo crema, occhiello sabbia, descrizione crema attenuata. */
  scuro?: boolean
}) {
  const h2 = (
    <h2 id={id} className={`titolo-sezione text-balance ${scuro ? 'text-cream' : 'text-alpine'}`}>
      {title}
    </h2>
  )
  return (
    <div className={`${align === 'center' ? 'mx-auto max-w-2xl text-center' : ''} ${className}`}>
      {eyebrow && <p className={`occhiello mb-3 ${scuro ? '!text-sabbia' : ''}`}>{eyebrow}</p>}
      {laterale ? (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          {h2}
          {laterale}
        </div>
      ) : (
        h2
      )}
      {description && <div className={`mt-4 max-w-2xl text-base leading-relaxed ${scuro ? 'text-cream/75' : 'text-stone'} ${align === 'center' ? 'mx-auto' : ''}`}>{description}</div>}
    </div>
  )
}
