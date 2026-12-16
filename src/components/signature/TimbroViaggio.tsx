import type { Lingua } from '@/lib/i18n/config'

const T = {
  it: { partenza: 'Partenza' },
  en: { partenza: 'Departure' },
  es: { partenza: 'Salida' },
} satisfies Record<Lingua, Record<string, string>>

/** 41.9028 → «41°54′N» */
function gradi(v: number, pos: string, neg: string) {
  const a = Math.abs(v)
  const g = Math.floor(a)
  const m = Math.round((a - g) * 60)
  return `${m === 60 ? g + 1 : g}°${String(m === 60 ? 0 : m).padStart(2, '0')}′${v >= 0 ? pos : neg}`
}

/**
 * Il timbro del quaderno di viaggio, sull'angolo della foto in apertura: il Paese, il luogo e le
 * coordinate da cui parte il viaggio e, se c'è, quando l'ho fatto. Leggermente storto, come un
 * timbro vero; senza animazioni. Decorativo per chi usa un lettore di schermo (gli stessi dati
 * sono nell'«In breve»), quindi `aria-hidden`.
 */
export function TimbroViaggio({
  paese,
  partenza,
  lat,
  lng,
  quando,
  lingua,
}: {
  paese: string
  partenza?: string
  lat?: number
  lng?: number
  quando?: string
  lingua: Lingua
}) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute bottom-4 left-4 z-10 -rotate-[4deg] select-none border-[3px] border-double border-rosso bg-cream/90 px-3 py-2 text-rosso shadow-[3px_3px_0_rgb(0_0_0/0.25)] backdrop-blur-[2px] sm:bottom-6 sm:left-6"
    >
      {partenza && (
        <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-rosso/80">
          {T[lingua].partenza} · {partenza}
        </p>
      )}
      <p className="font-display text-lg font-extrabold uppercase leading-tight tracking-wide">{paese}</p>
      {typeof lat === 'number' && typeof lng === 'number' && (
        <p className="font-mono text-[10px] tabular-nums tracking-wide">
          {gradi(lat, 'N', 'S')} {gradi(lng, 'E', 'W')}
        </p>
      )}
      {quando && <p className="mt-0.5 border-t border-rosso/40 pt-0.5 text-[10px] font-semibold uppercase tracking-[0.15em]">{quando}</p>}
    </div>
  )
}
