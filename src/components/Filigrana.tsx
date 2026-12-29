import { filigrane } from '@/content/filigrane'
import { DopoIlCaricamento } from './DopoIlCaricamento'

/**
 * Filigrana del Paese: uno o due motivi enormi e tenui, fermi ai bordi dello schermo dietro
 * il contenuto mentre si scorre (come i ciliegi e il samurai dei vecchi programmi di viaggio).
 * Decorativa: aria-hidden, nessun clic, nascosta a chi stampa. Arriva a pagina caricata e solo
 * dopo il primo gesto (scorrere, toccare, un tasto), su ogni schermo: ferma sullo schermo diventava
 * l'elemento LCP (telefono 4,1 s; desktop 1,35 s nel viaggio Messico). Dopo il gesto l'LCP non si misura più.
 *
 * Usa le versioni leggere già compresse (tools/filigrane-leggere.mjs: 720 px ≤ 80 KB, 360 px
 * ≤ 25 KB, leggera sfocatura che all'opacità del 26-30% non si vede). Sono servite così come sono,
 * senza l'ottimizzatore di next/image: ricodificarle a q50 le faceva tornare a 100-170 KB.
 */
const leggera = (src: string, larghezza: 360 | 720) =>
  src.replace('/images/filigrane/', '/images/filigrane-leggere/').replace(/\.webp$/, `-${larghezza}.webp`)

function Motivo({ src, sizes, className }: { src: string; sizes: string; className: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- file già compressi, srcset scritto a mano (vedi sopra)
    <img
      src={leggera(src, 720)}
      srcSet={`${leggera(src, 360)} 360w, ${leggera(src, 720)} 720w`}
      sizes={sizes}
      alt=""
      loading="lazy"
      decoding="async"
      fetchPriority="low"
      className={`absolute inset-0 h-full w-full object-contain ${className}`}
    />
  )
}

export function Filigrana({ paese }: { paese?: string }) {
  const f = paese ? filigrane[paese] : undefined
  if (!f || (!f.a && !f.b)) return null
  return (
    <DopoIlCaricamento alPrimoGesto>
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden print:hidden">
      {f.a && (
        <div className="absolute -left-[2vw] top-[6vh] h-[40vh] w-[36vw] max-w-[820px] sm:h-[62vh] sm:w-[48vw] opacity-[0.26] sm:opacity-30">
          <Motivo src={f.a.src} sizes="(max-width: 640px) 36vw, 40vw" className="object-left-top" />
        </div>
      )}
      {f.b && (
        <div className="absolute -bottom-[2vh] -right-[2vw] h-[44vh] w-[34vw] max-w-[820px] sm:h-[68vh] sm:w-[46vw] opacity-[0.24] sm:opacity-[0.28]">
          <Motivo src={f.b.src} sizes="(max-width: 640px) 34vw, 40vw" className="object-right-bottom" />
        </div>
      )}
    </div>
    </DopoIlCaricamento>
  )
}
