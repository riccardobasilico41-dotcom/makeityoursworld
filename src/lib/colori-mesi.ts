/**
 * Scala dei mesi, la stessa nel calendario del Paese (MesiPaese: ideale 5, buono 3, sconsigliato 1)
 * e in quello delle meraviglie (GuidaMeraviglia, cinque gradini). I colori sono token di globals.css
 * (--color-mese-*).
 */
export const COLORE_MESE: Record<1 | 2 | 3 | 4 | 5, string> = {
  5: 'bg-mese-5 text-cream border-mese-5',
  4: 'bg-mese-4 text-ink border-mese-4-bordo',
  3: 'bg-mese-3 text-ink border-mese-3-bordo',
  2: 'bg-mese-2 text-stone border-mese-2-bordo',
  1: 'bg-white text-stone border-ink/20',
}
